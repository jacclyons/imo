/* Learning progress beyond vocab flashcards, persisted separately from
 * state.js (key imo_progress_v1) so older saves keep working.
 *
 *   items   { "kana:あ" | "kanji:日" | "vocab:<jp>" | "gram:<id>:<n>": { c, w, t } }
 *           c = times right, w = times wrong, t = last seen (ms)
 *   writing { "日": { best, n, t } }   best = fewest misses in a finished drawing
 *   grammar { "<lessonId>": true }
 *   days    ["2026-11-28", …]         days with any study (streak)
 *   daily   { "2026-11-28": { n, c, w } }  per day: items studied, quiz right / wrong
 *           (home widgets: week strip, heatmap, daily goal)
 *
 * Depends on state.js (todayKey, storage).
 */

const PROGRESS_KEY = "imo_progress_v1";
const progress = { items: {}, writing: {}, grammar: {}, days: [], daily: {} };

function loadProgress() {
  try {
    const raw = storage.getItem(PROGRESS_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (p && typeof p === "object") {
      progress.items = p.items && typeof p.items === "object" ? p.items : {};
      progress.writing = p.writing && typeof p.writing === "object" ? p.writing : {};
      progress.grammar = p.grammar && typeof p.grammar === "object" ? p.grammar : {};
      progress.days = Array.isArray(p.days) ? p.days.filter((d) => typeof d === "string") : [];
      progress.daily = p.daily && typeof p.daily === "object" ? p.daily : {};
    }
  } catch (_) {
    /* corrupt or unavailable storage: start fresh */
  }
}

function saveProgress() {
  try {
    storage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (_) {
    /* storage unavailable */
  }
}

function isoDay(d) {
  const x = d || new Date();
  const m = String(x.getMonth() + 1).padStart(2, "0");
  const day = String(x.getDate()).padStart(2, "0");
  return `${x.getFullYear()}-${m}-${day}`;
}

function dayStats(day) {
  const k = day || isoDay();
  if (!progress.daily[k]) {
    progress.daily[k] = { n: 0, c: 0, w: 0 };
    const keys = Object.keys(progress.daily).sort();
    keys.slice(0, Math.max(0, keys.length - 400)).forEach((old) => delete progress.daily[old]);
  }
  return progress.daily[k];
}

/** Called by bumpToday() (state.js) for every item studied. */
function markActivityToday() {
  const t = isoDay();
  if (!progress.days.includes(t)) {
    progress.days.push(t);
    if (progress.days.length > 400) progress.days = progress.days.slice(-400);
  }
  dayStats(t).n += 1;
  saveProgress();
}

/** Consecutive study days ending today (or yesterday, so a streak survives until tonight). */
function streakDays() {
  const days = new Set(progress.days);
  const d = new Date();
  if (!days.has(isoDay(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(isoDay(d))) {
    n += 1;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

function recordItem(key, correct) {
  const it = progress.items[key] || { c: 0, w: 0, t: 0 };
  if (correct) it.c += 1;
  else it.w += 1;
  it.t = Date.now();
  progress.items[key] = it;
  const today = dayStats();
  if (correct) today.c += 1;
  else today.w += 1;
  saveProgress();
}

/** Items missed more than they were got right, worst first (for "Needs review").
 *  `keep(key)` narrows it, e.g. to the current level (inCurrentLevel). */
function weakestItems(limit, keep) {
  return Object.entries(progress.items)
    .filter(([key, it]) => it.w > 0 && it.w * 2 > it.c && (!keep || keep(key)))
    .sort((a, b) => b[1].w * 2 - b[1].c - (a[1].w * 2 - a[1].c) || b[1].t - a[1].t)
    .slice(0, limit || 5)
    .map(([key, it]) => ({ key, ...it }));
}

let vocabKeyCache = { data: null, keys: null };

/** True for kana, and for kanji, words and grammar of the level being studied. */
function inCurrentLevel(key) {
  const [kind, ...rest] = String(key).split(":");
  const id = rest.join(":");
  if (kind === "kana") return true;
  if (kind === "kanji") return kanjiLevelOf(id) === state.jlptLevel;
  if (kind === "gram") return grammarLevelOf(rest[0]) === state.jlptLevel;
  if (kind === "vocab") {
    if (vocabKeyCache.data !== DATA) {
      const keys = new Set();
      ORDER.forEach((c) => DATA[c].words.forEach((w) => keys.add(w.key)));
      vocabKeyCache = { data: DATA, keys };
    }
    return vocabKeyCache.keys.has(id);
  }
  return false;
}

function itemStats(key) {
  return progress.items[key] || null;
}

/** Selection weight for quizzes: unseen and often-missed items come up more. */
function itemWeight(key) {
  const it = progress.items[key];
  if (!it) return 1.6;
  const w = 1 + it.w * 0.8 - it.c * 0.35;
  return Math.max(0.25, Math.min(4, w));
}

function recordWriting(ch, mistakes) {
  const prev = progress.writing[ch];
  progress.writing[ch] = {
    best: prev ? Math.min(prev.best, mistakes) : mistakes,
    n: (prev?.n || 0) + 1,
    t: Date.now(),
  };
  saveProgress();
  return !prev;
}

function writingStats(ch) {
  return progress.writing[ch] || null;
}

/** A kana or kanji counts as learned once it's written with at most one miss,
 * or answered right in quizzes at least three times more than it was missed. */
function isCharLearned(kind, ch) {
  const w = progress.writing[ch];
  if (w && w.best <= 1) return true;
  const it = progress.items[`${kind}:${ch}`];
  return !!it && it.c - it.w >= 3;
}

function markGrammarDone(id) {
  if (progress.grammar[id]) return false;
  progress.grammar[id] = true;
  saveProgress();
  return true;
}

function isGrammarDone(id) {
  return !!progress.grammar[id];
}
