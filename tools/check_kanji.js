#!/usr/bin/env node
/* Validate the kanji files (www/src/kanji-n5.js, kanji-n4.js, …) against KANJIDIC
 * data, the stroke files and, optionally, JMdict.
 *
 * Usage: node tools/check_kanji.js <kanji.json> [level] [--jmdict <jmdict-eng.json>]
 *   <kanji.json>  from github.com/davidluzgouveia/kanji-data
 *   level         N5…N1; default: every level that has a kanji file
 *   --jmdict      jmdict-eng-*.json from github.com/scriptin/jmdict-simplified:
 *                 also check every example word + reading is a real entry
 *
 * Checks, per level: the kanji set matches the dataset's jlpt_new set; every set
 * lists each kanji exactly once and set ids are unique (and start with "n4-" etc.
 * above N5); every on/kun reading exists in KANJIDIC; every example word contains
 * its kanji, has a kana-only reading and uses only kanji from this level or easier
 * ones, and (with --jmdict) is a JMdict entry with that reading (both warnings
 * at N5, whose examples predate these checks); the level's stroke file has every kanji with KANJIDIC's
 * stroke count. */
const fs = require("fs");
const app = require("./app-data");

const args = process.argv.slice(2);
const jmIdx = args.indexOf("--jmdict");
const jmdict = jmIdx >= 0 ? app.loadJmdict(args.splice(jmIdx, 2)[1]) : null;
const [dictFile, onlyLevel] = args;
if (!dictFile) {
  console.error("Usage: node tools/check_kanji.js <kanji.json> [level] [--jmdict <jmdict-eng.json>]");
  process.exit(2);
}
const dict = JSON.parse(fs.readFileSync(dictFile, "utf8"));
const ctx = app.loadLevels(app.sandbox());
const LEVELS = app.levels(ctx);

const errors = [];
const warnings = [];
const clean = (r) => r.replace(/^-|-$/g, "");
const isKana = (s) => /^[ぁ-ゟ゠-ヿー]+$/.test(s);
const KANJI_RE = /[㐀-鿿]/g;
const levelNum = (lv) => Number(lv.slice(1));
const groupIds = new Map();
/* Example "words" that are phrases, so not dictionary entries. */
const PHRASES = new Set(["三時半"]);
/* N1 kanji used almost only in given names: no dictionary word uses them with
 * JLPT kanji alone, so they have no examples. */
const NO_EXAMPLES_OK = new Set([..."玲赳嵯舜彪怜侃侑奎崚滉晟"]);
/* Best-known words for an N1 kanji whose other kanji is on no JLPT list at all. */
const OUTSIDE_LISTS_OK = new Set(["麒麟", "珊瑚"]);
/* KanjiVG draws these with the standard (jōyō) stroke count; KANJIDIC's differs. */
const STROKES_OK = { 衷: 9 };

const toCheck = onlyLevel ? [onlyLevel.toUpperCase()] : app.presentLevels();
toCheck.forEach((level) => {
  const L = LEVELS[level];
  if (!L || !L.kanji.length) {
    errors.push(`${level}: no kanji registered (is ${app.files(level).kanji} there?)`);
    return;
  }
  const n = levelNum(level);
  const err = (m) => errors.push(`${level} ${m}`);
  const chars = L.kanji.map((k) => k.k);
  const expected = Object.keys(dict).filter((k) => dict[k].jlpt_new === n);
  const missing = expected.filter((k) => !chars.includes(k));
  const extra = chars.filter((k) => !expected.includes(k));
  if (missing.length) err(`missing kanji: ${missing.join("")}`);
  if (extra.length) err(`not ${level} in dataset: ${extra.join("")}`);
  if (new Set(chars).size !== chars.length) err("duplicate kanji entries");

  /* Kanji a learner at this level knows: this level's and every easier one's. */
  const known = new Set(Object.keys(dict).filter((k) => dict[k].jlpt_new >= n));

  const grouped = L.groups.flatMap((g) => [...g.chars]);
  chars.forEach((c) => {
    const count = grouped.filter((x) => x === c).length;
    if (count !== 1) err(`${c} appears in ${count} sets`);
  });
  grouped.filter((c) => !chars.includes(c)).forEach((c) => err(`a set lists unknown kanji ${c}`));
  L.groups.forEach((g) => {
    if (groupIds.has(g.id)) err(`set id ${g.id} also used in ${groupIds.get(g.id)}`);
    groupIds.set(g.id, level);
    if (level !== "N5" && !g.id.startsWith(`${level.toLowerCase()}-`)) err(`set id ${g.id} should start with ${level.toLowerCase()}-`);
    if (!g.title || !g.jp) err(`set ${g.id} needs a title and jp`);
  });

  const strokes = app.strokes(level) || {};
  L.kanji.forEach((k) => {
    const d = dict[k.k];
    if (!d) return;
    const on = (d.readings_on || []).map(clean);
    const kun = (d.readings_kun || []).map(clean);
    k.on.split(/\s+/).filter(Boolean).forEach((r) => {
      if (!on.includes(r)) err(`${k.k}: on reading ${r} not in KANJIDIC (${on.join("、")})`);
    });
    k.kun.split(/\s+/).filter(Boolean).forEach((r) => {
      if (!kun.includes(r)) err(`${k.k}: kun reading ${r} not in KANJIDIC (${kun.join("、")})`);
    });
    if (!k.m.length) err(`${k.k}: no meanings`);
    if (!k.ex.length && !NO_EXAMPLES_OK.has(k.k)) err(`${k.k}: no examples`);
    k.ex.forEach(([w, r, en]) => {
      if (!w.includes(k.k)) err(`${k.k}: example ${w} does not contain the kanji`);
      if (!isKana(r)) err(`${k.k}: example reading ${r} is not kana`);
      if (!en) err(`${k.k}: example ${w} has no meaning`);
      const above = (w.match(KANJI_RE) || []).filter((c) => !known.has(c));
      if (above.length && !OUTSIDE_LISTS_OK.has(w)) (level === "N5" ? warnings : errors).push(`${level} ${k.k}: example ${w} uses ${above.join("")}, above ${level}`);
      if (jmdict && !jmdict.has(w, r) && !PHRASES.has(w)) {
        const alt = jmdict.readingsOf(w);
        (level === "N5" ? warnings : errors).push(`${level} ${k.k}: ${w}（${r}）not in JMdict${alt.length ? ` (JMdict reads it ${alt.join("、")})` : ""}`);
      }
    });
    if (!strokes[k.k]) err(`${k.k}: no stroke data in ${app.files(level).strokes}`);
    else if (strokes[k.k].length !== (STROKES_OK[k.k] || d.strokes)) err(`${k.k}: ${strokes[k.k].length} strokes vs KANJIDIC ${d.strokes}`);
  });
  if (!errors.some((e) => e.startsWith(`${level} `))) {
    console.log(`OK ${level}: ${chars.length} kanji in ${L.groups.length} sets${jmdict ? ", examples found in JMdict" : ""}.`);
  }
});

if (warnings.length) console.warn(`${warnings.length} warning(s):\n${warnings.join("\n")}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
