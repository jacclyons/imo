#!/usr/bin/env node
/* Validate www/src/kanji-n5.js against KANJIDIC data and the stroke file.
 *
 * Usage: node tools/check_kanji.js <kanji.json from github.com/davidluzgouveia/kanji-data>
 *
 * Checks: the 79-kanji N5 set matches the dataset's jlpt_new === 5 set, every
 * group lists each kanji exactly once, every on/kun reading exists in
 * KANJIDIC, every example word contains its kanji and has a kana-only
 * reading, and www/src/data/strokes.json has stroke data for every kanji. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(
  fs.readFileSync(path.join(root, "www/src/kanji-n5.js"), "utf8") +
    "\nthis.KANJI_N5 = KANJI_N5; this.KANJI_GROUPS = KANJI_GROUPS;",
  ctx
);
const dict = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const strokes = JSON.parse(fs.readFileSync(path.join(root, "www/src/data/strokes.json"), "utf8")).strokes;

const errors = [];
const chars = ctx.KANJI_N5.map((k) => k.k);
const expected = Object.keys(dict).filter((k) => dict[k].jlpt_new === 5);
const missing = expected.filter((k) => !chars.includes(k));
const extra = chars.filter((k) => !expected.includes(k));
if (missing.length) errors.push(`missing N5 kanji: ${missing.join("")}`);
if (extra.length) errors.push(`not N5 in dataset: ${extra.join("")}`);
if (new Set(chars).size !== chars.length) errors.push("duplicate kanji entries");

const grouped = ctx.KANJI_GROUPS.flatMap((g) => [...g.chars]);
chars.forEach((c) => {
  const n = grouped.filter((x) => x === c).length;
  if (n !== 1) errors.push(`${c} appears in ${n} groups`);
});
grouped.filter((c) => !chars.includes(c)).forEach((c) => errors.push(`group lists unknown kanji ${c}`));

const clean = (r) => r.replace(/^-|-$/g, "");
const isKana = (s) => /^[ぁ-ゟ゠-ヿー]+$/.test(s);
ctx.KANJI_N5.forEach((k) => {
  const d = dict[k.k];
  if (!d) return;
  const on = (d.readings_on || []).map(clean);
  const kun = (d.readings_kun || []).map(clean);
  k.on.split(/\s+/).filter(Boolean).forEach((r) => {
    if (!on.includes(r)) errors.push(`${k.k}: on reading ${r} not in KANJIDIC (${on.join("、")})`);
  });
  k.kun.split(/\s+/).filter(Boolean).forEach((r) => {
    if (!kun.includes(r)) errors.push(`${k.k}: kun reading ${r} not in KANJIDIC (${kun.join("、")})`);
  });
  if (!k.m.length) errors.push(`${k.k}: no meanings`);
  if (!k.ex.length) errors.push(`${k.k}: no examples`);
  k.ex.forEach(([w, r, en]) => {
    if (!w.includes(k.k)) errors.push(`${k.k}: example ${w} does not contain the kanji`);
    if (!isKana(r)) errors.push(`${k.k}: example reading ${r} is not kana`);
    if (!en) errors.push(`${k.k}: example ${w} has no meaning`);
  });
  if (!strokes[k.k]) errors.push(`${k.k}: no stroke data`);
  else if (strokes[k.k].length !== d.strokes) errors.push(`${k.k}: ${strokes[k.k].length} strokes vs KANJIDIC ${d.strokes}`);
});

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${chars.length} kanji, ${ctx.KANJI_GROUPS.length} groups, all readings found in KANJIDIC.`);
