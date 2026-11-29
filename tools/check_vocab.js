#!/usr/bin/env node
/* Validate the vocabulary CSVs (www/src/N5-Vocab.csv, N4-Vocab.csv, …).
 *
 * Usage: node tools/check_vocab.js [level] [--jmdict <jmdict-eng.json>]
 *   level     N5…N1; default: every level with a CSV
 *   --jmdict  jmdict-eng-*.json from github.com/scriptin/jmdict-simplified:
 *             also check each word's written form + reading is a JMdict entry
 *
 * Checks: readings are kana (～, and / or 、 between alternatives, allowed); a kanji column entry contains kanji;
 * categories are known (data.js CATEGORY_META or a numbered set like noun-3);
 * no word appears twice in a level, or again in an easier level; with
 * --jmdict, each word is a dictionary entry (warnings, for the lists' own
 * spellings like "～区"). */
const vm = require("vm");
const app = require("./app-data");

const args = process.argv.slice(2);
const jmIdx = args.indexOf("--jmdict");
const jmdict = jmIdx >= 0 ? app.loadJmdict(args.splice(jmIdx, 2)[1]) : null;
const only = args[0] ? args[0].toUpperCase() : null;

const ctx = app.sandbox();
const knownCategory = vm.runInContext("(k) => !!(CATEGORY_META[k] || categorySetMeta(k))", ctx);
const errors = [];
const warnings = [];
const seenEasier = new Map(); /* written|reading → level */
const KANJI = /[㐀-鿿々]/;
const READING = /^[～ぁ-ゟ゠-ヿー・、/ ]+$/; /* "/" and "、" separate alternatives (なん/なに) */

app.ORDER.forEach((level) => {
  const words = app.vocabWords(ctx, level);
  if (!words) {
    if (only === level) errors.push(`${level}: no ${app.files(level).vocab}`);
    return;
  }
  const check = !only || only === level;
  const inLevel = new Map();
  words.forEach((w) => {
    const id = `${w.k}|${w.jp}`;
    if (check) {
      const where = `${level} ${w.k || w.jp}`;
      if (!READING.test(w.jp)) errors.push(`${where}: reading "${w.jp}" is not kana`);
      if (w.k && !KANJI.test(w.k)) errors.push(`${where}: kanji column "${w.k}" has no kanji`);
      if (!w.k && KANJI.test(w.jp)) errors.push(`${where}: kanji in the reading column`);
      if (!knownCategory(w.cat)) errors.push(`${where}: unknown category ${w.cat}`);
      if (inLevel.has(`${id}|${w.en}`)) errors.push(`${where}: listed twice`);
      if (seenEasier.has(id) && w.k) errors.push(`${where}: already in ${seenEasier.get(id)}`);
      if (jmdict) {
        const written = (w.k || w.jp).replace(/^～|～$/g, "");
        const reading = w.jp.replace(/^～|～$/g, "");
        if (!jmdict.has(w.k ? written : null, reading)) warnings.push(`${where}（${w.jp}）not in JMdict`);
      }
    }
    inLevel.set(`${id}|${w.en}`, true);
  });
  inLevel.forEach((_, key) => {
    const id = key.split("|").slice(0, 2).join("|");
    if (!seenEasier.has(id)) seenEasier.set(id, level);
  });
  if (check) {
    const cats = new Set(words.map((w) => w.cat));
    console.log(`${level}: ${words.length} words in ${cats.size} categories, ${words.filter((w) => w.k).length} with a kanji form.`);
  }
});

if (warnings.length) console.warn(`${warnings.length} warning(s):\n${warnings.join("\n")}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("OK");
