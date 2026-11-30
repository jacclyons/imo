/* Accounts and sync (Supabase). Off until src/supabase-config.js has a url and
 * anon key; then Settings gets an Account section.
 *
 * Sign in: email code or Google. The first device to sign in uploads
 * what it has. A device signing in to an account that already has data, while
 * holding progress of its own, asks once: combine the two, or replace this
 * device's progress with the account's. After that, devices stay in step:
 *
 *   progress (quiz counts, writing, grammar, streak days) is MERGED: counts
 *     take the higher number, sets are unioned, so nothing studied is lost
 *     and nothing is counted twice.
 *   state (settings + learned words) goes to whichever device changed it
 *     LAST. The first combine unions learned words instead.
 *   A few things stay per device (navigation style, dock size, today's count,
 *     whether the welcome tour has been seen).
 *
 * It's all automatic. Changes push a few seconds after they happen and when
 * the app goes to the background; the account is pulled on launch and when
 * the app comes back to the front. A pull that changes this device's data
 * reloads the page so every view picks it up, but only on a list screen: in
 * the middle of a quiz, lesson or study set it waits until you leave.
 *
 * Depends on state.js (storage, STORAGE_KEY, saveState, escapeHtml) and
 * progress.js (progress, PROGRESS_KEY, saveProgress). Loads vendor/supabase.js.
 */

const SYNC_META_KEY = "imo_sync_v1";
/* Per-device: never sent, never overwritten by another device. */
const SYNC_DEVICE_KEYS = ["currentCategory", "searchQuery", "navStyle", "navStyleChosen", "dockSize", "theme", "todayDate", "todayCount", "welcomeDone"];
const SYNC_PUSH_DELAY = 2500;
/* Back in front after at least this long (ms): pull what other devices did. */
const SYNC_RESUME_GAP = 30000;

/* ---------- pure merge rules (also exercised by tools/check_sync.js) ---------- */

const imoSyncMerge = (() => {
  const obj = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
  const num = (x) => (Number.isFinite(x) ? x : 0);

  function mergeProgress(a, b) {
    const A = obj(a);
    const B = obj(b);
    const items = { ...obj(A.items) };
    Object.entries(obj(B.items)).forEach(([k, v]) => {
      const u = obj(items[k]);
      const w = obj(v);
      items[k] = { c: Math.max(num(u.c), num(w.c)), w: Math.max(num(u.w), num(w.w)), t: Math.max(num(u.t), num(w.t)) };
    });
    const writing = { ...obj(A.writing) };
    Object.entries(obj(B.writing)).forEach(([ch, v]) => {
      const u = writing[ch];
      const w = obj(v);
      if (!u) {
        writing[ch] = { ...w };
        return;
      }
      const bests = [u.best, w.best].filter(Number.isFinite);
      writing[ch] = { best: bests.length ? Math.min(...bests) : u.best, n: Math.max(num(u.n), num(w.n)), t: Math.max(num(u.t), num(w.t)) };
    });
    const grammar = { ...obj(A.grammar), ...obj(B.grammar) };
    const days = [...new Set([...(A.days || []), ...(B.days || [])].filter((d) => typeof d === "string"))].sort();
    const daily = { ...obj(A.daily) };
    Object.entries(obj(B.daily)).forEach(([d, v]) => {
      const u = obj(daily[d]);
      const w = obj(v);
      daily[d] = { n: Math.max(num(u.n), num(w.n)), c: Math.max(num(u.c), num(w.c)), w: Math.max(num(u.w), num(w.w)) };
    });
    return { items, writing, grammar, days, daily };
  }

  function syncedPart(s) {
    const out = { ...obj(s) };
    SYNC_DEVICE_KEYS.forEach((k) => delete out[k]);
    return out;
  }

  /** Newest device's settings; this device keeps its own per-device keys. */
  function pickState(local, remote, localAt, remoteAt) {
    const L = obj(local);
    if (num(remoteAt) <= num(localAt) || !remote || !Object.keys(obj(remote)).length) return L;
    const out = { ...syncedPart(remote) };
    SYNC_DEVICE_KEYS.forEach((k) => {
      if (k in L) out[k] = L[k];
    });
    return out;
  }

  /** First combine: newest settings, learned words from both. */
  function combineState(local, remote, localAt, remoteAt) {
    const L = obj(local);
    const R = obj(remote);
    const localWins = pickState(L, R, localAt, remoteAt) === L;
    const out = { ...pickState(L, R, localAt, remoteAt) };
    const lbl = {};
    [obj(L.learnedByLevel), obj(R.learnedByLevel)].forEach((m) =>
      Object.entries(m).forEach(([lv, keys]) => {
        if (Array.isArray(keys)) lbl[lv] = [...new Set([...(lbl[lv] || []), ...keys])];
      })
    );
    out.learnedByLevel = lbl;
    const other = localWins ? R : L;
    if (!obj(out.profile).name && obj(other.profile).name) out.profile = other.profile;
    return out;
  }

  function hasData(st, pr) {
    const P = obj(pr);
    const learned = Object.values(obj(obj(st).learnedByLevel)).some((k) => Array.isArray(k) && k.length);
    return learned || Object.keys(obj(P.items)).length > 0 || Object.keys(obj(P.writing)).length > 0 || (P.days || []).length > 0;
  }

  /** Small stable hash, to notice when the synced part of the state really changed. */
  function hashOf(value) {
    const s = JSON.stringify(value) || "";
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return `${s.length}:${h >>> 0}`;
  }

  return { mergeProgress, pickState, combineState, syncedPart, hasData, hashOf };
})();

/* ---------- client ---------- */

const imoSync = {
  client: null,
  session: null,
  busy: false, /* a sync is running */
  authBusy: false, /* a sign-in / sign-out step is running */
  lastError: "",
  pushTimer: null,
  hiddenAt: 0, /* when the app last went to the background */
  pullPending: false, /* a resume pull couldn't reload yet */
  emailSentTo: "",
};

function syncConfig() {
  const c = window.IMO_SUPABASE || {};
  return c.url && c.anonKey ? c : null;
}

function syncEnabled() {
  return !!(syncConfig() && window.supabase && typeof window.supabase.createClient === "function");
}

function syncIsNative() {
  return typeof isNativeCapacitorPlatform === "function" && isNativeCapacitorPlatform();
}

function syncMeta() {
  try {
    return JSON.parse(storage.getItem(SYNC_META_KEY) || "{}") || {};
  } catch (_) {
    return {};
  }
}

function setSyncMeta(patch) {
  const m = { ...syncMeta(), ...patch };
  try {
    storage.setItem(SYNC_META_KEY, JSON.stringify(m));
  } catch (_) {
    /* storage unavailable */
  }
  return m;
}

function readLocalBlobs() {
  const parse = (k) => {
    try {
      return JSON.parse(storage.getItem(k) || "{}") || {};
    } catch (_) {
      return {};
    }
  };
  return { state: parse(STORAGE_KEY), progress: parse(PROGRESS_KEY) };
}

function writeLocalBlobs(st, pr) {
  try {
    if (st) storage.setItem(STORAGE_KEY, JSON.stringify(st));
    if (pr) storage.setItem(PROGRESS_KEY, JSON.stringify(pr));
  } catch (_) {
    /* storage unavailable */
  }
}

/** Note when the synced part of the state changes, so "newest device wins" is honest. */
function noteLocalStateChange() {
  const { state: st } = readLocalBlobs();
  const h = imoSyncMerge.hashOf(imoSyncMerge.syncedPart(st));
  const m = syncMeta();
  if (m.stateHash !== h) setSyncMeta({ stateHash: h, stateAt: Date.now() });
}

function syncUser() {
  return imoSync.session?.user || null;
}

function syncUserLabel() {
  const u = syncUser();
  if (!u) return "";
  return u.email || u.user_metadata?.email || u.user_metadata?.full_name || "Signed in";
}

/* ---------- server ---------- */

async function fetchRemoteRow(userId) {
  const { data, error } = await imoSync.client.from("user_data").select("state, progress, state_at").eq("user_id", userId).maybeSingle();
  if (error) throw error;
  return data;
}

async function pushRemoteRow(userId, st, pr, stateAt) {
  const { error } = await imoSync.client
    .from("user_data")
    .upsert({ user_id: userId, state: imoSyncMerge.syncedPart(st), progress: pr, state_at: Math.round(stateAt || 0) }, { onConflict: "user_id" });
  if (error) throw error;
  setSyncMeta({ lastSync: Date.now() });
}

/** Write merged data locally; reload once if it changed what this device holds. */
function applyLocal(st, pr, reloadIfChanged) {
  const before = readLocalBlobs();
  const changed = JSON.stringify(before.state) !== JSON.stringify(st) || JSON.stringify(before.progress) !== JSON.stringify(pr);
  if (!changed) {
    sessionStorage.removeItem("imo_sync_reloads");
    return false;
  }
  writeLocalBlobs(st, pr);
  setSyncMeta({ stateHash: imoSyncMerge.hashOf(imoSyncMerge.syncedPart(st)) });
  if (reloadIfChanged) {
    const n = Number(sessionStorage.getItem("imo_sync_reloads") || 0);
    if (n < 2) {
      sessionStorage.setItem("imo_sync_reloads", String(n + 1));
      window.location.reload();
    }
  }
  return true;
}

/**
 * Bring this device and the account in step.
 * mode "pull": may reload the page with the merged data (launch, sign-in, Try again).
 * mode "resume": like pull, but reloads only when syncCanReload() says so;
 *   otherwise it acts as a push and tries again when you leave the screen.
 * mode "push": quiet, in the background; local progress is updated in memory.
 */
async function syncNow(mode) {
  const user = syncUser();
  if (!user || imoSync.busy) return;
  imoSync.busy = true;
  imoSync.lastError = "";
  try {
    const meta = syncMeta();
    const local = readLocalBlobs();
    const localAt = meta.stateAt || 0;
    const row = await fetchRemoteRow(user.id);
    const remoteAt = row?.state_at || 0;
    const linked = meta.userId === user.id;

    if (!row) {
      /* First device on this account: upload what it has. */
      await pushRemoteRow(user.id, local.state, local.progress, localAt || Date.now());
      setSyncMeta({ userId: user.id });
      return;
    }

    let st;
    let pr;
    if (!linked) {
      const localHas = imoSyncMerge.hasData(local.state, local.progress);
      const remoteHas = imoSyncMerge.hasData(row.state, row.progress);
      let choice = "combine";
      if (localHas && remoteHas) choice = await askMergeChoice();
      if (choice === "fresh" || !localHas) {
        st = imoSyncMerge.pickState(local.state, row.state, 0, Math.max(1, remoteAt));
        pr = imoSyncMerge.mergeProgress({}, row.progress);
      } else {
        st = imoSyncMerge.combineState(local.state, row.state, localAt, remoteAt);
        pr = imoSyncMerge.mergeProgress(local.progress, row.progress);
      }
      setSyncMeta({ userId: user.id, stateAt: Math.max(localAt, remoteAt) });
      await pushRemoteRow(user.id, st, pr, Math.max(localAt, remoteAt, Date.now()));
      applyLocal(st, pr, true);
      return;
    }

    pr = imoSyncMerge.mergeProgress(local.progress, row.progress);
    st = imoSyncMerge.pickState(local.state, row.state, localAt, remoteAt);
    const newestAt = Math.max(localAt, remoteAt);
    const remoteStale =
      localAt > remoteAt || JSON.stringify(imoSyncMerge.mergeProgress(row.progress, {})) !== JSON.stringify(pr);
    if (remoteStale) await pushRemoteRow(user.id, st, pr, newestAt);
    else setSyncMeta({ lastSync: Date.now() });

    const reload = mode === "pull" || (mode === "resume" && syncCanReload());
    if (mode === "resume") imoSync.pullPending = !reload;
    if (reload) {
      setSyncMeta({ stateAt: newestAt });
      applyLocal(st, pr, true);
    } else {
      /* Background push: take in other devices' progress without a reload.
       * Newer settings from another device wait for the next pull. */
      Object.assign(progress, pr);
      writeLocalBlobs(null, pr);
    }
  } catch (err) {
    console.warn("imo sync:", err);
    imoSync.lastError = err?.message || "Couldn't reach the sync server.";
  } finally {
    imoSync.busy = false;
    refreshAccountUi();
  }
}

/** True on a list screen with nothing open, where a reload loses nothing. */
function syncCanReload() {
  if (typeof parseRoute !== "function") return false;
  const [a, b] = parseRoute().parts;
  if (b || (a && !["home", "kana", "kanji", "vocab", "grammar", "quiz"].includes(a))) return false;
  if (document.querySelector("dialog[open]") || state.profileEditing) return false;
  return !document.activeElement?.matches?.("input, textarea, select");
}

function syncLinked() {
  return !!syncUser() && syncMeta().userId === syncUser().id;
}

function schedulePush() {
  if (!syncLinked()) return;
  clearTimeout(imoSync.pushTimer);
  imoSync.pushTimer = setTimeout(() => syncNow("push"), SYNC_PUSH_DELAY);
}

/* Hook the app's saves: note real state changes, then push soon. */
function hookSaves() {
  const origState = window.saveState;
  const origProgress = window.saveProgress;
  if (typeof origState === "function") {
    window.saveState = function saveStateSynced(...args) {
      const r = origState.apply(this, args);
      noteLocalStateChange();
      schedulePush();
      return r;
    };
  }
  if (typeof origProgress === "function") {
    window.saveProgress = function saveProgressSynced(...args) {
      const r = origProgress.apply(this, args);
      schedulePush();
      return r;
    };
  }
  const flush = () => {
    if (imoSync.pushTimer) {
      clearTimeout(imoSync.pushTimer);
      imoSync.pushTimer = null;
      syncNow("push");
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      imoSync.hiddenAt = Date.now();
      flush();
    } else if (syncLinked() && Date.now() - (imoSync.hiddenAt || 0) >= SYNC_RESUME_GAP) {
      syncNow("resume");
    }
  });
  window.addEventListener("pagehide", flush);
  /* A resume pull that had to wait (mid-quiz, say) runs once you're back on a list. */
  window.addEventListener("hashchange", () => {
    if (imoSync.pullPending && syncLinked()) setTimeout(() => syncCanReload() && syncNow("resume"), 0);
  });
}

/* ---------- sign in / out ---------- */

function oauthRedirect() {
  if (syncIsNative()) return syncConfig().nativeRedirect;
  return `${window.location.origin}${window.location.pathname}`;
}

async function signInWithProvider(provider) {
  imoSync.lastError = "";
  const native = syncIsNative();
  const { data, error } = await imoSync.client.auth.signInWithOAuth({
    provider,
    options: { redirectTo: oauthRedirect(), skipBrowserRedirect: native },
  });
  if (error) throw error;
  if (native) {
    const Browser = window.Capacitor?.Plugins?.Browser;
    if (!Browser) throw new Error("Browser plugin missing: run npx cap sync.");
    await Browser.open({ url: data.url, presentationStyle: "popover" });
  }
}

async function sendEmailCode(email) {
  const { error } = await imoSync.client.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
  if (error) throw error;
  imoSync.emailSentTo = email;
}

async function verifyEmailCode(code) {
  const { error } = await imoSync.client.auth.verifyOtp({ email: imoSync.emailSentTo, token: code, type: "email" });
  if (error) throw error;
  imoSync.emailSentTo = "";
}

async function signOutSync() {
  await syncNow("push");
  await imoSync.client.auth.signOut();
}

async function deleteAccountSync() {
  const { error } = await imoSync.client.rpc("delete_my_account");
  if (error) throw error;
  setSyncMeta({ userId: null, lastSync: null });
  /* The user is gone server-side; clear the session on this device. */
  await imoSync.client.auth.signOut({ scope: "local" }).catch(() => {});
}

/** iOS and Android: Google comes back through the app's URL scheme with a ?code=. */
function listenForNativeRedirect() {
  const App = window.Capacitor?.Plugins?.App;
  if (!syncIsNative() || !App?.addListener) return;
  App.addListener("appUrlOpen", async ({ url }) => {
    const base = syncConfig().nativeRedirect;
    if (!url || !url.startsWith(base)) return;
    const params = new URL(url.replace(/#/, "?")).searchParams;
    const code = params.get("code");
    try {
      if (code) {
        const { error } = await imoSync.client.auth.exchangeCodeForSession(code);
        if (error) throw error;
      } else if (params.get("error_description")) {
        throw new Error(params.get("error_description"));
      }
    } catch (err) {
      imoSync.lastError = err.message;
      refreshAccountUi();
    } finally {
      window.Capacitor?.Plugins?.Browser?.close?.().catch(() => {});
    }
  });
}

/* ---------- UI ---------- */

function relTime(ms) {
  if (!ms) return "not yet";
  const s = Math.round((Date.now() - ms) / 1000);
  if (s < 45) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hr ago`;
  return new Date(ms).toLocaleDateString();
}

/** The Account section of Settings ("" when sync isn't configured). */
function accountSettingsHtml() {
  if (!syncEnabled()) return "";
  const user = syncUser();
  const err = imoSync.lastError ? `<p class="acct-error" role="alert">${escapeHtml(imoSync.lastError)}</p>` : "";
  if (!user) {
    return `<section class="set-group" aria-label="Account">
      <h3 class="info-h">Account</h3>
      <button type="button" class="set-row set-link" data-action="account-open">
        <span class="set-row-text"><span class="set-row-label">Sign in</span><span class="set-row-desc">Keep your progress in sync across your devices</span></span>
        ${icon("right", 18)}
      </button>
      ${err}
    </section>`;
  }
  const meta = syncMeta();
  return `<section class="set-group" aria-label="Account">
    <h3 class="info-h">Account</h3>
    <div class="set-row"><span class="set-row-text"><span class="set-row-label">${escapeHtml(syncUserLabel())}</span><span class="set-row-desc">${imoSync.busy ? "Syncing…" : `Syncs automatically${meta.lastSync ? ` · last ${relTime(meta.lastSync)}` : ""}`}</span></span>
      ${imoSync.lastError ? `<button type="button" class="btn" data-action="account-sync"${imoSync.busy ? " disabled" : ""}>${icon("replay", 16)} Try again</button>` : ""}
    </div>
    ${err}
    <div class="acct-actions">
      <button type="button" class="btn" data-action="account-signout">Sign out</button>
      <button type="button" class="btn acct-danger" data-action="account-delete">Delete account</button>
    </div>
  </section>`;
}

function refreshAccountUi() {
  const dlg = document.getElementById("settings");
  if (dlg?.open && typeof refreshSettings === "function") refreshSettings();
  const acct = document.getElementById("account");
  if (acct?.open) renderAccountDialog();
}

/* Google's official "G" (img/brand/, see the README there). */
const BRAND_LOGOS = { google: "img/brand/google-g.svg" };

function brandLogoHtml(provider) {
  const src = BRAND_LOGOS[provider];
  return src ? `<img class="acct-logo acct-logo-${provider}" src="${src}" alt="" aria-hidden="true" onerror="this.remove()">` : "";
}

function accountDialogHtml() {
  const err = imoSync.lastError ? `<p class="acct-error" role="alert">${escapeHtml(imoSync.lastError)}</p>` : "";
  const head = `<header class="set-head">
      <h2 id="account-title">Sign in <span lang="ja">ログイン</span></h2>
      <button type="button" class="icon-btn" data-action="account-close" aria-label="Close">${icon("x", 18)}</button>
    </header>`;
  if (imoSync.emailSentTo) {
    return `<div class="set-sheet acct-sheet">${head}
      <p class="set-intro">We emailed a 6-digit code to <strong>${escapeHtml(imoSync.emailSentTo)}</strong>.</p>
      <form class="acct-form" id="account-code-form">
        <input class="acct-input acct-code" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,8}" maxlength="8" placeholder="123456" aria-label="Code from the email" required>
        <button class="btn primary" type="submit"${imoSync.authBusy ? " disabled" : ""}>Sign in</button>
      </form>
      ${err}
      <button type="button" class="acct-link" data-action="account-email-reset">Use a different email</button>
    </div>`;
  }
  return `<div class="set-sheet acct-sheet">${head}
    <p class="set-intro">Your progress, learned words and settings follow you to every device you sign in on.</p>
    <div class="acct-providers">
      <button type="button" class="btn acct-provider" data-action="account-oauth" data-provider="google">${brandLogoHtml("google")}Continue with Google</button>
    </div>
    <div class="acct-or"><span>or</span></div>
    <form class="acct-form" id="account-email-form">
      <input class="acct-input" name="email" type="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="you@example.com" aria-label="Email" required>
      <button class="btn primary" type="submit"${imoSync.authBusy ? " disabled" : ""}>Email me a code</button>
    </form>
    ${err}
  </div>`;
}

function renderAccountDialog() {
  const dlg = document.getElementById("account");
  if (dlg) dlg.innerHTML = accountDialogHtml();
}

function openAccountDialog() {
  const dlg = document.getElementById("account");
  if (!dlg || dlg.open) return;
  document.getElementById("settings")?.open && document.getElementById("settings").close();
  imoSync.lastError = "";
  renderAccountDialog();
  if (typeof dlg.showModal === "function") dlg.showModal();
  else dlg.setAttribute("open", "");
}

async function runAccountTask(task) {
  imoSync.authBusy = true;
  imoSync.lastError = "";
  refreshAccountUi();
  try {
    await task();
  } catch (err) {
    imoSync.lastError = err?.message || "Something went wrong.";
  } finally {
    imoSync.authBusy = false;
    refreshAccountUi();
  }
}

function setupAccountDialog() {
  const dlg = document.getElementById("account");
  if (!dlg) return;
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    if (form.id === "account-email-form") {
      const email = String(new FormData(form).get("email") || "").trim();
      if (email) runAccountTask(() => sendEmailCode(email));
    } else if (form.id === "account-code-form") {
      const code = String(new FormData(form).get("code") || "").replace(/\D/g, "");
      if (code) runAccountTask(() => verifyEmailCode(code));
    }
  });
}

/** Asked once, when a device with its own progress joins an account that has some. */
function askMergeChoice() {
  return new Promise((resolve) => {
    let dlg = document.getElementById("sync-merge");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "sync-merge";
      dlg.className = "settings sync-merge";
      dlg.setAttribute("aria-labelledby", "sync-merge-title");
      document.body.appendChild(dlg);
    }
    dlg.innerHTML = `<div class="set-sheet">
      <header class="set-head"><h2 id="sync-merge-title">Combine progress?</h2></header>
      <p class="set-intro">This device already has progress, and so does <strong>${escapeHtml(syncUserLabel())}</strong>. Combining keeps everything from both: every word learned, the higher quiz counts and all your study days.</p>
      <div class="acct-actions acct-actions-stack">
        <button type="button" class="btn primary" data-choice="combine">Combine with my account</button>
        <button type="button" class="btn" data-choice="fresh">Use my account only</button>
      </div>
      <p class="set-row-desc">“Use my account only” replaces this device's progress with the account's.</p>
    </div>`;
    const done = (choice) => {
      dlg.close();
      resolve(choice);
    };
    dlg.onclick = (e) => {
      const b = e.target.closest("[data-choice]");
      if (b) done(b.dataset.choice);
    };
    /* No way out without choosing: Esc means combine, which loses nothing. */
    dlg.oncancel = (e) => {
      e.preventDefault();
      done("combine");
    };
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  });
}

const SYNC_ACTIONS = {
  "account-open": () => openAccountDialog(),
  "account-close": () => document.getElementById("account")?.close(),
  "account-oauth": (el) => runAccountTask(() => signInWithProvider(el.dataset.provider)),
  "account-email-reset": () => {
    imoSync.emailSentTo = "";
    imoSync.lastError = "";
    renderAccountDialog();
  },
  "account-sync": () => syncNow("pull"),
  "account-signout": () => runAccountTask(signOutSync),
  "account-delete": () => {
    if (!confirm("Delete your imo account? Your synced data is erased from the server. Progress on this device stays.")) return;
    runAccountTask(deleteAccountSync);
  },
};

/* ---------- start ---------- */

function startSync() {
  if (!syncEnabled()) return;
  const cfg = syncConfig();
  imoSync.client = window.supabase.createClient(cfg.url, cfg.anonKey, {
    auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: !syncIsNative() },
  });
  hookSaves();
  setupAccountDialog();
  listenForNativeRedirect();
  imoSync.client.auth.onAuthStateChange((event, session) => {
    imoSync.session = session;
    if (event === "SIGNED_IN" || event === "INITIAL_SESSION") {
      if (session) {
        /* Back from Google on the web: drop ?code= from the address. */
        if (window.location.search.includes("code=")) {
          window.history.replaceState(null, "", `${window.location.pathname}${window.location.hash}`);
        }
        document.getElementById("account")?.open && document.getElementById("account").close();
        setTimeout(() => syncNow("pull"), 0);
      }
    }
    refreshAccountUi();
  });
}

startSync();
