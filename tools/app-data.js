/* Load imo's data files into a sandbox, the way index.html loads them, for the
 * tools in this folder. Not used by the app.
 *
 *   const app = require("./app-data");
 *   const ctx = app.sandbox();          // data.js, romaji.js, vocab-csv.js, jp-text.js, levels.js
 *   app.loadLevels(ctx);                // every level's kanji-*.js / grammar-*.js that exists
 *   app.levels(ctx).N4.kanji            // registered data, as in the app
 *   app.vocabWords(ctx, "N4")           // parsed <level>-Vocab.csv rows, with keys
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "www/src");
const ORDER = ["N5", "N4", "N3", "N2", "N1"];

const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8");
const exists = (f) => fs.existsSync(path.join(SRC, f));

function files(level) {
  const l = level.toLowerCase();
  return {
    kanji: `kanji-${l}.js`,
    grammar: `grammar-${l}.js`,
    vocab: `${level}-Vocab.csv`,
    strokes: level === "N5" ? "data/strokes.json" : `data/strokes-${l}.json`,
  };
}

function sandbox() {
  const ctx = { console, escapeHtml: (s) => String(s) };
  vm.createContext(ctx);
  ["data.js", "romaji.js", "vocab-csv.js", "jp-text.js", "levels.js"].forEach((f) =>
    vm.runInContext(read(f), ctx, { filename: f })
  );
  return ctx;
}

/** Run every level's kanji and grammar files that exist (all of them, so ids can be compared). */
function loadLevels(ctx) {
  ORDER.forEach((level) => {
    const f = files(level);
    [f.kanji, f.grammar].forEach((file) => {
      if (exists(file)) vm.runInContext(read(file), ctx, { filename: file });
    });
  });
  return ctx;
}

const levels = (ctx) => vm.runInContext("LEVELS", ctx);

function vocabWords(ctx, level) {
  const f = files(level).vocab;
  if (!exists(f)) return null;
  ctx.__csv = read(f);
  vm.runInContext("buildDatasetFromCsvText(__csv)", ctx);
  const data = vm.runInContext("DATA", ctx);
  const order = vm.runInContext("ORDER", ctx);
  return order.flatMap((cat) => data[cat].words.map((w) => ({ ...w, cat })));
}

function strokes(level) {
  const f = files(level).strokes;
  return exists(f) ? JSON.parse(read(f)).strokes : null;
}

/** Levels that have at least a kanji file, easiest first. */
function presentLevels() {
  return ORDER.filter((level) => exists(files(level).kanji));
}

/** Map of written form → Set of readings, and reading → true, from jmdict-simplified JSON. */
function loadJmdict(file) {
  const j = JSON.parse(fs.readFileSync(file, "utf8"));
  const pairs = new Map();
  const kanaOnly = new Set();
  j.words.forEach((w) => {
    const kanas = w.kana.map((k) => k.text);
    kanas.forEach((r) => kanaOnly.add(r));
    w.kanji.forEach((k) => {
      if (!pairs.has(k.text)) pairs.set(k.text, new Set());
      w.kana.forEach((r) => {
        if (!r.appliesToKanji || r.appliesToKanji.includes("*") || r.appliesToKanji.includes(k.text)) pairs.get(k.text).add(r.text);
      });
    });
  });
  return {
    has(written, reading) {
      if (!written || written === reading) return kanaOnly.has(reading);
      return !!pairs.get(written)?.has(reading);
    },
    readingsOf(written) {
      return [...(pairs.get(written) || [])];
    },
  };
}

module.exports = { ROOT, SRC, ORDER, files, sandbox, loadLevels, levels, vocabWords, strokes, presentLevels, loadJmdict, exists, read };
