/* JLPT levels: a registry of each level's kanji and grammar, plus loading on demand.
 *
 * A level ships as plain scripts that register themselves:
 *   src/kanji-n4.js    registerLevel("N4", { kanji: [...], groups: [...] })
 *   src/grammar-n4.js  registerLevel("N4", { grammar: [...] })
 * plus src/N4-Vocab.csv (vocab-csv.js) and src/data/strokes-n4.json (strokes.js).
 * N5's scripts are <script> tags in index.html; other levels load when first needed.
 * Which levels the app offers is src/jlpt-manifest.json.
 *
 * src/data/levels-index.json (tools/build_level_index.js) lists every level's
 * kanji, grammar ids and word count, so an item's level is known (and progress
 * for a level can be shown) without loading that level.
 *
 * Ids are unique across levels: grammar ids and kanji set ids of N4 and up start
 * with the level ("n4-temo-ii", "n4-body"); N5's have no prefix.
 *
 * Exposes globals: JLPT_ORDER, LEVEL_META, registerLevel, loadLevel, isLevelLoaded,
 *   levelKanji, levelKanjiGroups, levelGrammar, kanjiByChar, kanjiGroupOf,
 *   kanjiGroupById, grammarById, kanjiLevelOf, grammarLevelOf, kanjiGroupLevelOf,
 *   loadLevelIndex, levelIndexOf, splitKunReading
 */

const JLPT_ORDER = ["N5", "N4", "N3", "N2", "N1"];

const LEVEL_META = {
  N5: { name: "Beginner", jp: "にゅうもん", blurb: "Kana, first kanji, everyday words and polite sentences" },
  N4: { name: "Elementary", jp: "しょきゅう", blurb: "Everyday conversation, verb forms, plain speech" },
  N3: { name: "Intermediate", jp: "ちゅうきゅう", blurb: "Everyday topics in natural Japanese" },
  N2: { name: "Upper intermediate", jp: "ちゅうじょうきゅう", blurb: "News, articles and work Japanese" },
  N1: { name: "Advanced", jp: "じょうきゅう", blurb: "Complex texts on almost any topic" },
};

const LEVELS = {};
const KANJI_BY_CHAR = {};
const KANJI_GROUP_BY_ID = {};
const GRAMMAR_BY_ID = {};

function registerLevel(level, part) {
  const L = LEVELS[level] || (LEVELS[level] = { level, kanji: [], groups: [], grammar: [], has: {} });
  if (part.kanji) {
    L.kanji = part.kanji;
    L.has.kanji = true;
    part.kanji.forEach((k) => {
      k.level = level;
      KANJI_BY_CHAR[k.k] = k;
    });
  }
  if (part.groups) {
    L.groups = part.groups;
    part.groups.forEach((g) => {
      g.level = level;
      KANJI_GROUP_BY_ID[g.id] = g;
    });
  }
  if (part.grammar) {
    L.grammar = part.grammar;
    L.has.grammar = true;
    part.grammar.forEach((g) => {
      g.level = level;
      GRAMMAR_BY_ID[g.id] = g;
    });
  }
}

function currentLevel() {
  return (typeof state !== "undefined" && state.jlptLevel) || "N5";
}

function levelKanji(level) {
  return LEVELS[level || currentLevel()]?.kanji || [];
}

function levelKanjiGroups(level) {
  return LEVELS[level || currentLevel()]?.groups || [];
}

function levelGrammar(level) {
  return LEVELS[level || currentLevel()]?.grammar || [];
}

function kanjiByChar(ch) {
  return KANJI_BY_CHAR[ch] || null;
}

function kanjiGroupOf(ch) {
  const k = KANJI_BY_CHAR[ch];
  return k ? levelKanjiGroups(k.level).find((g) => g.chars.includes(ch)) || null : null;
}

function kanjiGroupById(id) {
  return (id && KANJI_GROUP_BY_ID[id]) || null;
}

function grammarById(id) {
  return GRAMMAR_BY_ID[id] || null;
}

/** "た.べる" → { stem: "た", okuri: "べる" } */
function splitKunReading(r) {
  const [stem, okuri = ""] = String(r).split(".");
  return { stem, okuri };
}

/* ---------- loading ---------- */

const scriptLoads = {};

function loadScriptOnce(src) {
  if (!scriptLoads[src]) {
    scriptLoads[src] = new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.onload = () => resolve();
      el.onerror = () => {
        el.remove();
        delete scriptLoads[src];
        reject(new Error(`Couldn't load ${src}`));
      };
      document.head.appendChild(el);
    });
  }
  return scriptLoads[src];
}

function isLevelLoaded(level) {
  const L = LEVELS[level];
  return !!(L && L.has.kanji && L.has.grammar);
}

/** Load a level's kanji and grammar scripts (its vocab CSV is loadJlptDataset's job). */
function loadLevel(level) {
  if (isLevelLoaded(level)) return Promise.resolve();
  const l = String(level).toLowerCase();
  return Promise.all([loadScriptOnce(`src/kanji-${l}.js`), loadScriptOnce(`src/grammar-${l}.js`)]).then(() => {
    if (!isLevelLoaded(level)) throw new Error(`${level} data didn't register`);
  });
}

/* ---------- index of every level ---------- */

/** { N5: { kanji: "一二…", grammar: ["wa-desu", …], words: 692 }, … } */
let LEVEL_INDEX = {};
const KANJI_LEVEL = {};

function loadLevelIndex() {
  return fetch("src/data/levels-index.json", { cache: "no-store" })
    .then((r) => {
      if (!r.ok) throw new Error(`levels-index.json ${r.status}`);
      return r.json();
    })
    .then((json) => {
      LEVEL_INDEX = json && typeof json.levels === "object" ? json.levels : {};
      Object.entries(LEVEL_INDEX).forEach(([level, info]) => {
        [...String(info.kanji || "")].forEach((ch) => {
          KANJI_LEVEL[ch] = level;
        });
      });
    })
    .catch((err) => {
      console.warn(err);
    });
}

/** What the index knows about a level, filled in from loaded data where it can be. */
function levelIndexOf(level) {
  const info = LEVEL_INDEX[level] || {};
  const L = LEVELS[level];
  return {
    kanji: L?.has.kanji ? L.kanji.map((k) => k.k).join("") : String(info.kanji || ""),
    grammar: L?.has.grammar ? L.grammar.map((g) => g.id) : Array.isArray(info.grammar) ? info.grammar : [],
    words: Number(info.words) || 0,
  };
}

function kanjiLevelOf(ch) {
  return KANJI_BY_CHAR[ch]?.level || KANJI_LEVEL[ch] || null;
}

function idLevel(id) {
  const m = /^n([1-4])-/.exec(String(id || ""));
  return m ? `N${m[1]}` : null;
}

function grammarLevelOf(id) {
  if (GRAMMAR_BY_ID[id]) return GRAMMAR_BY_ID[id].level;
  return idLevel(id) || (levelIndexOf("N5").grammar.includes(id) ? "N5" : null);
}

function kanjiGroupLevelOf(id) {
  if (KANJI_GROUP_BY_ID[id]) return KANJI_GROUP_BY_ID[id].level;
  return idLevel(id);
}
