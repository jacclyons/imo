/* Application state, localStorage persistence, derived selectors,
 * and small utility helpers (TTS, today counters, escape).
 * Depends on globals from data.js: DATA, ORDER. */

const STORAGE_KEY = "jvocab_state_v1";
let ttsBlocked = false;
let ttsWarningLogged = false;

const IMO_APP_TTS_BASE = "https://www.imojapanese.com/api";

/** Neural TTS (`…/tts` → MP3) via edge-tts. Explicit `window.__IMO_EDGE_TTS_BASE` overrides; http(s) pages use same-origin `/api` + `/tts` when unset (the `tts` service in vercel.json, also under `vercel dev`). Set base to empty string only to disable. */
function edgeTtsBase() {
  if (typeof window.__IMO_EDGE_TTS_BASE !== "undefined") {
    const t = window.__IMO_EDGE_TTS_BASE;
    if (t === null || t === false) return "";
    return String(t).trim().replace(/\/$/, "");
  }
  if (typeof isNativeCapacitorPlatform === "function" && isNativeCapacitorPlatform()) {
    /* The iOS app has no `/api` of its own (it loads from capacitor://localhost), so it
     * uses the live site's service, which allows that origin. Offline, speak() falls
     * back to the device's Japanese voice. www. because the bare domain redirects. */
    return IMO_APP_TTS_BASE;
  }
  try {
    if (typeof location === "undefined" || !(location.protocol === "http:" || location.protocol === "https:")) return "";
    /* Same-origin neural API routed to the `tts` service (e.g. `/api/tts` on imojapanese.com,
     * or localhost under `vercel dev`). Plain static servers 404 here and fall back to Web Speech. */
    const o = location.origin;
    if (!o || o === "null") return "";
    return `${o.replace(/\/$/, "")}/api`;
  } catch (_) {
    return "";
  }
}


/** In-memory LRU of neural TTS Blobs (key = normalized text). Reduces repeat & prefetched latency. */
const TTS_CACHE_MAX = 48;
const ttsBlobCache = new Map();
const ttsCacheOrder = [];
const ttsInflight = new Map();

function normalizeTtsKey(text) {
  const s = String(text ?? "").trim();
  if (!s) return "";
  return s.length > 500 ? s.slice(0, 500) : s;
}

function ttsCacheTouch(key) {
  const i = ttsCacheOrder.indexOf(key);
  if (i >= 0) ttsCacheOrder.splice(i, 1);
  ttsCacheOrder.push(key);
}

function ttsCacheSet(key, blob) {
  ttsBlobCache.set(key, blob);
  ttsCacheTouch(key);
  while (ttsCacheOrder.length > TTS_CACHE_MAX) {
    const old = ttsCacheOrder.shift();
    if (old) ttsBlobCache.delete(old);
  }
}

/**
 * Fetches MP3 for neural TTS; dedupes concurrent requests and fills `ttsBlobCache`.
 * @param {string} text
 * @returns {Promise<Blob>}
 */
async function fetchTtsBlob(text) {
  const key = normalizeTtsKey(text);
  if (!key) throw new Error("empty TTS text");

  const hit = ttsBlobCache.get(key);
  if (hit) {
    ttsCacheTouch(key);
    return hit;
  }

  const existing = ttsInflight.get(key);
  if (existing) return existing;

  const base = edgeTtsBase();
  if (!base) throw new Error("no TTS base");

  const p = (async () => {
    /* The Android app loads from https://localhost, which the service allows only on
     * app=android URLs (APP_ORIGINS in tts-server/server.py). */
    const params = isAndroidApp() ? { text: key, app: "android" } : { text: key };
    const url = `${base}/tts?${new URLSearchParams(params)}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error(`TTS ${r.status}`);
    const blob = await r.blob();
    ttsCacheSet(key, blob);
    return blob;
  })();

  ttsInflight.set(key, p);
  try {
    return await p;
  } finally {
    ttsInflight.delete(key);
  }
}

/**
 * Prefetch neural TTS audio for upcoming strings (idle-time, staggered). No-op without edge base.
 * @param {string[]} texts
 * @param {{ max?: number }} [opts]
 */
let ttsPrefetchQueue = [];
let ttsPrefetchActive = 0;

function pumpTtsPrefetch() {
  const key = ttsPrefetchQueue.shift();
  if (!key) return;
  if (ttsBlobCache.has(key) || ttsInflight.has(key)) {
    pumpTtsPrefetch();
    return;
  }
  ttsPrefetchActive += 1;
  fetchTtsBlob(key)
    .catch(() => {})
    .finally(() => {
      ttsPrefetchActive -= 1;
      pumpTtsPrefetch();
    });
}

function schedulePrefetchSpeakTexts(texts, opts) {
  const max = opts && Number.isFinite(opts.max) ? Math.max(0, Math.min(24, opts.max)) : 24;
  if (!max || !supportsTTS() || !edgeTtsBase()) return;

  const seen = new Set();
  const keys = [];
  for (const t of texts) {
    const k = normalizeTtsKey(t);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    if (ttsBlobCache.has(k) || ttsInflight.has(k)) continue;
    keys.push(k);
    if (keys.length >= max) break;
  }
  if (!keys.length) return;

  /* A small queue (2 requests at a time) instead of a burst, so the TTS
   * service doesn't throttle us; a newer page's list replaces older work. */
  const run = () => {
    ttsPrefetchQueue = keys;
    for (let i = ttsPrefetchActive; i < 2; i++) pumpTtsPrefetch();
  };

  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(run, { timeout: 2200 });
  } else {
    window.setTimeout(run, 0);
  }
}

const storage = {
  getItem(key) {
    return window.localStorage.getItem(key);
  },
  setItem(key, value) {
    window.localStorage.setItem(key, value);
  },
};

function isNativeCapacitorPlatform() {
  return !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform());
}

function isAndroidApp() {
  return isNativeCapacitorPlatform() && window.Capacitor.getPlatform?.() === "android";
}

/** Navigation until the learner picks one in Settings: the dock on iPad, the
 *  sidebar elsewhere. window.__imoIsIPad is set by the inline <head> script. */
function defaultNavStyle() {
  return window.__imoIsIPad ? "dock" : "sidebar";
}

const state = {
  /* Starts as null on every load so the user has a "blank canvas":
   * cards/quiz are hidden until they explicitly pick a category. */
  currentCategory: null,
  mode: "dictionary",
  searchQuery: "",
  filterUnlearnedOnly: false,
  shuffle: false,
  showRomaji: true,
  theme: "light",
  jlptLevel: "N5",
  availableJlptLevels: ["N5"],
  /** Learned vocab of the loaded level, as word keys (see vocab-csv.js). */
  learnedWords: new Set(),
  /** Which level learnedWords belongs to (null until it's hydrated). */
  learnedLevel: null,
  /** { N5: [word keys], N4: [...] }, persisted. */
  learnedByLevel: {},
  /** The pre-1.1 save format ({ N5: { category: [row indices] } }), kept for
   *  migration and passed through unchanged on save. */
  legacyJlptProgress: null,
  todayCount: 0,
  todayDate: "",
  quiz: {
    currentWordIndex: -1,
    options: [],
    selected: "",
    answered: false,
    correct: 0,
    total: 0,
    lastWordIndex: -1,
  },
  /** Session-only kana romaji typing drill (see views-kana.js). Not persisted. */
  kanaLearn: null,
  /* iPad shell (see app.js / views-*.js). Persisted unless noted. */
  kanaScript: "hira",
  showFurigana: true,
  writeMode: "trace",
  showStrokeNumbers: false,
  /* Writing pad: replace each correct stroke with the clean one (off keeps your own). */
  snapStrokes: true,
  quizLength: 10,
  /** Writing quizzes: "read" shows the romaji or meaning, "listen" only plays a sound. */
  writePrompt: "read",
  /** Session-only: active quiz round (views-quiz.js). */
  quizSession: null,
  /** Session-only: answers in the open grammar lesson's practice block. */
  grammarPractice: null,
  /** About the learner, for the home greeting. nameJa is optional (e.g. ジャック). */
  profile: { name: "", nameJa: "" },
  /** Session-only: the home greeting is showing its name form. */
  profileEditing: false,
  /* UI settings (Settings sheet). `theme` above is the effective light/dark. */
  themeMode: "auto", // "light" | "dark" | "auto" (follow the device)
  navStyle: defaultNavStyle(), // bigger screens: "dock" | "sidebar"
  /** True once the learner picked a navigation style in Settings. */
  navStyleChosen: false,
  dockSize: "m", // "s" | "m" | "l"
  /* Home page widgets (views-home.js): ordered [{ id, on }], normalized there. */
  homeLayout: null,
  /** True once the learner has picked widgets (or kept the default). */
  homeSetupDone: false,
  /** True once this device has seen the welcome tour (welcome.js). Not synced. */
  welcomeDone: false,
  dailyGoal: 20,
  /** Last place studied, for the "Up next" widget: { href, label, t }. */
  lastStudy: null,
};

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/** Point learnedWords at `level` (whose CSV must be loaded into DATA). Saves from
 * before learned words had keys stored row indices per category; those are mapped
 * to word keys once, against the CSV they were saved with. */
function hydrateLearnedWords(level) {
  let keys = state.learnedByLevel[level];
  if (!Array.isArray(keys)) {
    keys = [];
    const legacy = state.legacyJlptProgress?.[level];
    if (legacy && typeof legacy === "object") {
      Object.entries(legacy).forEach(([cat, idxs]) => {
        const words = DATA[cat]?.words || [];
        (Array.isArray(idxs) ? idxs : []).forEach((i) => {
          if (words[i]) keys.push(words[i].key);
        });
      });
    }
    state.learnedByLevel[level] = keys;
  }
  state.learnedWords = new Set(keys.filter((k) => typeof k === "string"));
  state.learnedLevel = level;
}

function migrateLegacyJlptProgress(parsed) {
  const legacy = parsed?.flippedByCategory;
  if (!legacy || typeof legacy !== "object") return {};
  return { N5: legacy };
}

function loadState() {
  let parsed = null;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw) parsed = JSON.parse(raw);
  } catch (_) {
    parsed = null;
  }
  if (parsed) {
    /* currentCategory deliberately NOT restored — every session starts on
     * the welcome state until the user picks a category. Per-category flip
     * progress IS still restored below, so picking the same category later
     * brings their learned cards back. */
    /* `mode` is now only the Vocabulary view (list vs cards); the old Quiz and
     * Kana tabs became their own sections. */
    state.mode = parsed.mode === "cards" ? "cards" : "dictionary";
    state.kanaScript = parsed.kanaScript === "kata" ? "kata" : "hira";
    state.showFurigana = parsed.showFurigana !== false;
    state.writeMode = ["watch", "trace", "write"].includes(parsed.writeMode) ? parsed.writeMode : "trace";
    state.showStrokeNumbers = !!parsed.showStrokeNumbers;
    state.snapStrokes = parsed.snapStrokes !== false;
    state.quizLength = parsed.quizLength === 20 ? 20 : parsed.quizLength === "all" ? "all" : 10;
    state.writePrompt = parsed.writePrompt === "listen" ? "listen" : "read";
    state.themeMode = ["light", "dark", "auto"].includes(parsed.themeMode)
      ? parsed.themeMode
      : parsed.theme === "dark" || parsed.theme === "light"
      ? parsed.theme
      : "auto";
    /* The learner's pick from Settings, else the device default. */
    state.navStyleChosen = !!parsed.navStyleChosen;
    state.navStyle = state.navStyleChosen
      ? parsed.navStyle === "dock" ? "dock" : "sidebar"
      : defaultNavStyle();
    state.dockSize = ["s", "m", "l"].includes(parsed.dockSize) ? parsed.dockSize : "m";
    state.homeLayout = Array.isArray(parsed.homeLayout) ? parsed.homeLayout : null;
    state.homeSetupDone = !!parsed.homeSetupDone;
    state.welcomeDone = !!parsed.welcomeDone;
    state.dailyGoal = [10, 20, 30, 50].includes(parsed.dailyGoal) ? parsed.dailyGoal : 20;
    const ls = parsed.lastStudy;
    state.lastStudy =
      ls && typeof ls.href === "string" && /^#\//.test(ls.href) && typeof ls.label === "string"
        ? { href: ls.href.slice(0, 120), label: ls.label.slice(0, 80), t: Number(ls.t) || 0 }
        : null;
    const prof = parsed.profile && typeof parsed.profile === "object" ? parsed.profile : {};
    state.profile = {
      name: typeof prof.name === "string" ? prof.name.slice(0, 24) : "",
      nameJa: typeof prof.nameJa === "string" ? prof.nameJa.slice(0, 24) : "",
    };
    state.searchQuery = typeof parsed.searchQuery === "string" ? parsed.searchQuery : "";
    state.filterUnlearnedOnly = !!parsed.filterUnlearnedOnly;
    state.shuffle = !!parsed.shuffle;
    state.showRomaji = parsed.showRomaji !== false;
    state.theme = parsed.theme === "dark" ? "dark" : "light";
    state.jlptLevel = /^N\d+$/.test(String(parsed.jlptLevel || "").toUpperCase())
      ? String(parsed.jlptLevel).toUpperCase()
      : "N5";
    state.legacyJlptProgress = parsed.jlptProgress && typeof parsed.jlptProgress === "object"
      ? parsed.jlptProgress
      : migrateLegacyJlptProgress(parsed);
    const lbl = parsed.learnedByLevel && typeof parsed.learnedByLevel === "object" ? parsed.learnedByLevel : {};
    state.learnedByLevel = {};
    Object.entries(lbl).forEach(([lv, keys]) => {
      if (/^N\d$/.test(lv) && Array.isArray(keys)) state.learnedByLevel[lv] = keys;
    });
    state.todayDate = typeof parsed.todayDate === "string" ? parsed.todayDate : "";
    state.todayCount = Number.isFinite(parsed.todayCount) ? parsed.todayCount : 0;
  } else {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    state.theme = prefersDark ? "dark" : "light";
    state.jlptLevel = "N5";
    state.learnedByLevel = {};
    state.legacyJlptProgress = null;
  }

  if (state.todayDate !== todayKey()) {
    state.todayDate = todayKey();
    state.todayCount = 0;
  }
}

function saveState() {
  /* Only once the level's words are hydrated, so an early save can't wipe them. */
  if (state.learnedLevel) state.learnedByLevel[state.learnedLevel] = [...state.learnedWords];
  const payload = {
    currentCategory: state.currentCategory,
    mode: state.mode,
    searchQuery: state.searchQuery,
    filterUnlearnedOnly: state.filterUnlearnedOnly,
    shuffle: state.shuffle,
    showRomaji: state.showRomaji,
    theme: state.theme,
    jlptLevel: state.jlptLevel,
    learnedByLevel: state.learnedByLevel,
    ...(state.legacyJlptProgress ? { jlptProgress: state.legacyJlptProgress } : {}),
    todayDate: state.todayDate,
    todayCount: state.todayCount,
    kanaScript: state.kanaScript,
    showFurigana: state.showFurigana,
    writeMode: state.writeMode,
    showStrokeNumbers: state.showStrokeNumbers,
    snapStrokes: state.snapStrokes,
    quizLength: state.quizLength,
    writePrompt: state.writePrompt,
    profile: state.profile,
    themeMode: state.themeMode,
    navStyle: state.navStyle,
    navStyleChosen: state.navStyleChosen,
    dockSize: state.dockSize,
    homeLayout: state.homeLayout,
    homeSetupDone: state.homeSetupDone,
    welcomeDone: state.welcomeDone,
    dailyGoal: state.dailyGoal,
    lastStudy: state.lastStudy,
  };
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (_) {
    /* storage unavailable; continue silently */
  }
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function supportsTTS() {
  if (edgeTtsBase()) return true;
  if (ttsBlocked) return false;
  return deviceTts() !== null || ("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
}

/* Android's web view has no speechSynthesis, so when the neural clip can't be had
 * (offline) the Android app speaks through the device's own text-to-speech engine
 * (@capacitor-community/text-to-speech). Null wherever Web Speech exists. */
function deviceTts() {
  if ("speechSynthesis" in window || !isNativeCapacitorPlatform()) return null;
  return window.Capacitor.Plugins?.TextToSpeech || null;
}

let deviceTtsJapanese = null; /* Promise<boolean>, asked once */

async function speakWithDevice(text) {
  const tts = deviceTts();
  if (!tts) return;
  if (!deviceTtsJapanese) {
    deviceTtsJapanese = tts.isLanguageSupported({ lang: "ja-JP" }).then((r) => !!r?.supported, () => false);
  }
  if (!(await deviceTtsJapanese)) return;
  /* The default queue strategy (Flush) cuts off whatever is still speaking. */
  tts.speak({ text, lang: "ja-JP", rate: 0.95 }).catch(() => {});
}

/* Web Speech fallback voice. The neural voice is female (Nanami), so prefer a
 * female system voice too, so the fallback sounds as close as possible. */
const TTS_FEMALE_VOICES = ["kyoko", "o-ren", "nanami", "haruka", "ayumi", "sayaka", "mizuki", "google 日本語", "google japanese"];
const TTS_MALE_VOICES = ["otoya", "hattori", "ichiro", "keita", "daichi", "naoki"];

/* iOS fills in the voice list a moment after the page loads (voiceschanged), so an
 * early tap can see an empty list. Wait briefly for it before deciding there's no
 * Japanese voice; otherwise the speaker buttons would be hidden for the session. */
function loadVoices(timeoutMs = 1500) {
  if (!("speechSynthesis" in window)) return Promise.resolve([]);
  const now = window.speechSynthesis.getVoices();
  if (now.length) return Promise.resolve(now);
  return new Promise((resolve) => {
    const ss = window.speechSynthesis;
    const done = () => {
      clearTimeout(timer);
      if (typeof ss.removeEventListener === "function") ss.removeEventListener("voiceschanged", done);
      resolve(ss.getVoices());
    };
    const timer = setTimeout(done, timeoutMs);
    if (typeof ss.addEventListener === "function") ss.addEventListener("voiceschanged", done);
  });
}

function getJapaneseVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis
    .getVoices()
    .filter((v) => String(v.lang || "").toLowerCase().replace("_", "-").startsWith("ja"));
  if (!voices.length) return null;
  const name = (v) => String(v.name || "").toLowerCase();
  const isMale = (v) => TTS_MALE_VOICES.some((m) => name(v).includes(m));
  return (
    voices.find((v) => !isMale(v) && TTS_FEMALE_VOICES.some((f) => name(v).includes(f))) ||
    voices.find((v) => !isMale(v)) ||
    voices[0]
  );
}

/* One shared <audio> element for neural TTS. Safari (and iOS WebKit) only let
 * an element play without a tap once it has played during one, so it is
 * "unlocked" with a moment of silence on the first tap or key press. After
 * that, automatic playback (kana pages, listening quiz, read-backs) keeps the
 * neural voice instead of being blocked. */
const TTS_SILENT_WAV =
  "data:audio/wav;base64,UklGRmQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
let ttsAudioEl = null;
let ttsAudioUnlocked = false;

function ttsAudio() {
  if (!ttsAudioEl) {
    ttsAudioEl = new Audio();
    ttsAudioEl.preload = "auto";
  }
  return ttsAudioEl;
}

function unlockTtsAudio() {
  if (ttsAudioUnlocked) return;
  const a = ttsAudio();
  if (a.src && a.src !== TTS_SILENT_WAV) return;
  a.src = TTS_SILENT_WAV;
  const p = a.play();
  if (p && typeof p.then === "function") {
    p.then(() => {
      ttsAudioUnlocked = true;
      if (a.src === TTS_SILENT_WAV) a.pause();
    }).catch(() => {});
  }
}

if (typeof window !== "undefined") {
  /* Ask for the voice list early so it's usually ready by the first tap. */
  try {
    if ("speechSynthesis" in window) window.speechSynthesis.getVoices();
  } catch (_) {}
  ["pointerdown", "keydown", "touchend"].forEach((t) =>
    window.addEventListener(t, unlockTtsAudio, { capture: true, passive: true })
  );
}

function blockNativeTTS() {
  ttsBlocked = true;
  if (!ttsWarningLogged) {
    console.warn("No Japanese TTS voice available; speech buttons are disabled.");
    ttsWarningLogged = true;
  }
  if (typeof renderSection === "function") renderSection();
}

async function speak(text) {
  if (!supportsTTS()) return;

  const base = edgeTtsBase();
  if (base) {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    const token = (speak.seq = (speak.seq || 0) + 1);
    const key = normalizeTtsKey(text);
    let blob = key ? ttsBlobCache.get(key) : null;
    if (blob) {
      ttsCacheTouch(key);
    } else {
      try {
        blob = await fetchTtsBlob(text);
      } catch (_) {
        /* One retry (the service sometimes throttles bursts) before giving up. */
        await new Promise((r) => setTimeout(r, 350));
        try {
          blob = await fetchTtsBlob(text);
        } catch (__) {
          blob = null;
        }
      }
    }
    if (token !== speak.seq) return; /* a newer speak() started meanwhile */
    if (blob) {
      const a = ttsAudio();
      a.pause();
      if (a.dataset.objectUrl) URL.revokeObjectURL(a.dataset.objectUrl);
      const objUrl = URL.createObjectURL(blob);
      a.dataset.objectUrl = objUrl;
      a.src = objUrl;
      try {
        await a.play();
        ttsAudioUnlocked = true;
      } catch (_) {
        /* Blocked autoplay or interrupted by a newer clip. Stay silent rather
         * than switching to a different (system) voice. */
      }
      return;
    }
    /* The neural clip couldn't be fetched (offline, bridge down): fall through. */
  }

  if (deviceTts()) return speakWithDevice(text);
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) return;
  await loadVoices();
  const japaneseVoice = getJapaneseVoice();
  if (isNativeCapacitorPlatform() && !japaneseVoice && !base) {
    blockNativeTTS();
    return;
  }
  if (isNativeCapacitorPlatform() && !japaneseVoice) return;

  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  if (japaneseVoice) u.voice = japaneseVoice;
  u.rate = 0.95;
  speechSynthesis.speak(u);
}

function bumpToday() {
  if (state.todayDate !== todayKey()) {
    state.todayDate = todayKey();
    state.todayCount = 0;
  }
  state.todayCount += 1;
  if (typeof markActivityToday === "function") markActivityToday();
}

/** Learned words of the loaded level (keys of words no longer in the CSV don't count). */
function totalLearned() {
  let n = 0;
  ORDER.forEach((k) => {
    n += catLearnedCount(k);
  });
  return n;
}

function catLearnedCount(catKey) {
  return (DATA[catKey]?.words || []).filter((w) => state.learnedWords.has(w.key)).length;
}

function setWordLearned(w, on) {
  if (!w || !w.key) return;
  if (on) state.learnedWords.add(w.key);
  else state.learnedWords.delete(w.key);
}

/* The pseudo-category "all" is quiz-only and aggregates every word across
 * every category. Words are tagged with their catKey and origIdx (row in
 * that category); learned state itself goes by word key. */
function currentWordsRaw() {
  if (!state.currentCategory) return [];
  if (state.currentCategory === "all") {
    const out = [];
    ORDER.forEach((catKey) => {
      DATA[catKey].words.forEach((w, origIdx) => {
        out.push({ ...w, catKey, origIdx });
      });
    });
    return out;
  }
  return DATA[state.currentCategory].words.map((w, origIdx) => ({
    ...w,
    catKey: state.currentCategory,
    origIdx,
  }));
}

function isWordLearned(w) {
  return !!w && state.learnedWords.has(w.key);
}

function currentWordsFiltered() {
  if (!state.currentCategory) return [];
  const words = currentWordsRaw().map((w, i) => ({ ...w, index: i }));
  const q =
    state.mode === "quiz" || state.mode === "cards"
      ? ""
      : state.searchQuery.trim().toLowerCase();
  let out = words.filter(
    (w) => !q || [w.jp, w.k, w.r, w.en, w.e].some((v) => String(v || "").toLowerCase().includes(q))
  );
  if (state.filterUnlearnedOnly) {
    out = out.filter((w) => !isWordLearned(w));
  }
  if (state.shuffle) {
    out = [...out].sort(() => Math.random() - 0.5);
  }
  return out;
}

