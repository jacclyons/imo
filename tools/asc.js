#!/usr/bin/env node
/*
 * Small App Store Connect API client for imo. No dependencies (Node 18+).
 *
 *   node tools/asc.js check                  confirm the key works, find the app, list recent builds
 *   node tools/asc.js feedback [options]     TestFlight feedback, newest first
 *       --limit N        how many of each kind (default 20, max 200)
 *       --screenshots    screenshot feedback only
 *       --crashes        crash feedback only
 *       --download       save screenshots and crash logs to feedback/
 *       --json           print the raw API data instead
 *
 * Reads ASC_KEY_ID, ASC_ISSUER_ID and (optionally) ASC_KEY_PATH from .asc.env
 * or the environment. ASC_BUNDLE_ID defaults to com.jacklyons.imo.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const API = "https://api.appstoreconnect.apple.com";

function loadEnv() {
  const file = path.join(ROOT, ".asc.env");
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && !line.trim().startsWith("#") && !(m[1] in process.env)) {
      process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
    }
  }
}

function die(msg) {
  console.error(msg);
  process.exit(1);
}

loadEnv();
const KEY_ID = process.env.ASC_KEY_ID;
const ISSUER_ID = process.env.ASC_ISSUER_ID;
const BUNDLE_ID = process.env.ASC_BUNDLE_ID || "com.jacklyons.imo";
if (!KEY_ID || !ISSUER_ID) die("Set ASC_KEY_ID and ASC_ISSUER_ID in .asc.env (see .asc.env.example).");
const KEY_PATH =
  process.env.ASC_KEY_PATH ||
  path.join(os.homedir(), ".appstoreconnect", "private_keys", `AuthKey_${KEY_ID}.p8`);
if (!fs.existsSync(KEY_PATH)) die(`No API key at ${KEY_PATH}`);

let token = null;
let tokenExp = 0;
function jwt() {
  const now = Math.floor(Date.now() / 1000);
  if (token && now < tokenExp - 60) return token;
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const head = b64({ alg: "ES256", kid: KEY_ID, typ: "JWT" });
  tokenExp = now + 15 * 60;
  const body = b64({ iss: ISSUER_ID, iat: now, exp: tokenExp, aud: "appstoreconnect-v1" });
  const sig = crypto.sign("sha256", Buffer.from(`${head}.${body}`), {
    key: fs.readFileSync(KEY_PATH, "utf8"),
    dsaEncoding: "ieee-p1363",
  });
  token = `${head}.${body}.${sig.toString("base64url")}`;
  return token;
}

async function get(urlPath, params = {}) {
  const url = new URL(urlPath, API);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  const res = await fetch(url, { headers: { Authorization: `Bearer ${jwt()}` } });
  const text = await res.text();
  const json = text ? JSON.parse(text) : {};
  if (!res.ok) {
    const err = new Error(
      (json.errors || []).map((e) => `${e.status} ${e.title}: ${e.detail}`).join("\n") ||
        `${res.status} ${res.statusText}`
    );
    err.status = res.status;
    throw err;
  }
  return json;
}

// Try richer queries first; fall back if Apple rejects a parameter.
async function getFirstWorking(urlPath, paramSets) {
  let lastErr;
  for (const params of paramSets) {
    try {
      return await get(urlPath, params);
    } catch (e) {
      lastErr = e;
      if (e.status !== 400) throw e;
    }
  }
  throw lastErr;
}

async function findApp() {
  const res = await get("/v1/apps", { "filter[bundleId]": BUNDLE_ID, "fields[apps]": "name,bundleId" });
  const app = (res.data || [])[0];
  if (!app) {
    die(
      `The key works, but there's no app with bundle ID ${BUNDLE_ID} in App Store Connect.\n` +
        `Create it under Apps → + → New App, then run this again.`
    );
  }
  return app;
}

async function check() {
  const app = await findApp();
  console.log(`Key OK. Found "${app.attributes.name}" (${app.attributes.bundleId}), app ID ${app.id}.`);
  const builds = await get("/v1/builds", {
    "filter[app]": app.id,
    sort: "-uploadedDate",
    limit: 5,
    "fields[builds]": "version,uploadedDate,processingState",
  });
  if (!builds.data.length) return console.log("No builds uploaded yet. Run `npm run release` to send the first one.");
  console.log("Recent builds:");
  for (const b of builds.data) {
    const a = b.attributes;
    console.log(`  build ${a.version}  ${fmtDate(a.uploadedDate)}  ${a.processingState}`);
  }
}

function fmtDate(iso) {
  return iso ? new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }) : "?";
}

function buildVersions(res) {
  const map = {};
  for (const inc of res.included || []) if (inc.type === "builds") map[inc.id] = inc.attributes.version;
  return map;
}

async function listFeedback(appId, kind, limit) {
  const p = `/v1/apps/${appId}/${kind}`;
  const res = await getFirstWorking(p, [
    { limit, sort: "-createdDate", include: "build", "fields[builds]": "version" },
    { limit, sort: "-createdDate" },
    { limit },
  ]);
  const versions = buildVersions(res);
  const items = (res.data || []).map((d) => ({
    ...d,
    buildVersion: versions[d.relationships?.build?.data?.id],
  }));
  items.sort((x, y) => (y.attributes.createdDate || "").localeCompare(x.attributes.createdDate || ""));
  return { raw: res, items };
}

async function download(url, file) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} downloading ${url}`);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
}

function describe(kindLabel, d) {
  const a = d.attributes;
  const who = a.email || "unknown tester";
  const device = [a.deviceModel, a.osVersion && `iOS ${a.osVersion}`].filter(Boolean).join(", ");
  const build = d.buildVersion ? `build ${d.buildVersion}` : "";
  console.log(`\n[${kindLabel}] ${fmtDate(a.createdDate)}  ${who}`);
  console.log(`  ${[device, build].filter(Boolean).join("  ·  ")}`);
  console.log(`  ${a.comment ? `"${a.comment}"` : "(no comment)"}`);
}

async function feedback(args) {
  const limit = Math.min(200, Number(args[args.indexOf("--limit") + 1]) || 20);
  const onlyShots = args.includes("--screenshots");
  const onlyCrashes = args.includes("--crashes");
  const wantShots = !onlyCrashes || onlyShots;
  const wantCrashes = !onlyShots || onlyCrashes;
  const save = args.includes("--download");
  const asJson = args.includes("--json");

  const app = await findApp();
  const outDir = path.join(ROOT, "feedback");
  const out = {};

  if (wantShots) out.screenshots = await listFeedback(app.id, "betaFeedbackScreenshotSubmissions", limit);
  if (wantCrashes) out.crashes = await listFeedback(app.id, "betaFeedbackCrashSubmissions", limit);

  if (asJson) {
    console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.raw])), null, 2));
    return;
  }

  const total = (out.screenshots?.items.length || 0) + (out.crashes?.items.length || 0);
  if (!total) return console.log(`No TestFlight feedback for ${app.attributes.name} yet.`);

  for (const d of out.screenshots?.items || []) {
    describe("screenshot", d);
    const shots = d.attributes.screenshots || [];
    if (save && shots.length) {
      const dir = path.join(outDir, `${d.attributes.createdDate.slice(0, 10)}-${d.id}`);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "feedback.json"), JSON.stringify(d, null, 2));
      for (const [i, s] of shots.entries()) {
        const file = path.join(dir, `screenshot-${i + 1}.png`);
        await download(s.url, file);
        console.log(`  saved ${path.relative(ROOT, file)}`);
      }
    } else if (shots.length) {
      console.log(`  ${shots.length} screenshot(s); add --download to save them`);
    }
  }

  for (const d of out.crashes?.items || []) {
    describe("crash", d);
    if (save) {
      const dir = path.join(outDir, `${d.attributes.createdDate.slice(0, 10)}-${d.id}`);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "feedback.json"), JSON.stringify(d, null, 2));
      const log = await get(`/v1/betaFeedbackCrashSubmissions/${d.id}/crashLog`);
      const file = path.join(dir, "crash.log");
      fs.writeFileSync(file, log.data?.attributes?.logText || "");
      console.log(`  saved ${path.relative(ROOT, file)}`);
    }
  }
}

const [cmd, ...rest] = process.argv.slice(2);
const run = { check, feedback: () => feedback(rest) }[cmd];
if (!run) die("Usage: node tools/asc.js check | feedback [--limit N] [--screenshots|--crashes] [--download] [--json]");
run().catch((e) => die(e.message));
