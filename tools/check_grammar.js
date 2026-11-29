#!/usr/bin/env node
/* Validate the grammar files (www/src/grammar-n5.js, grammar-n4.js, …).
 * Usage: node tools/check_grammar.js [level]   (default: every level with a grammar file)
 * Checks: ids unique across all levels, and starting with "n4-" etc. above N5;
 * every kanji sits inside {kanji|reading}; readings are kana; romaji has no
 * leftover kana; each practice item has exactly one ___, a valid answer index,
 * distinct options and options without kanji (they show without furigana). */
const app = require("./app-data");
const vm = require("vm");

const ctx = app.loadLevels(app.sandbox());
const LEVELS = app.levels(ctx);
const jpRomaji = vm.runInContext("jpRomaji", ctx);
const jpPlain = vm.runInContext("jpPlain", ctx);

const KANJI = /[㐀-鿿々]/;
const OPTION_KANJI_OK = /^[上手下好]+[いな]?$/;
const errors = [];
const check = (where, markup, fill) => {
  const outside = markup.replace(/\{[^|{}]+\|[^|{}]+\}/g, "");
  if (KANJI.test(outside)) errors.push(`${where}: kanji without furigana in "${markup}"`);
  for (const m of markup.matchAll(/\{([^|{}]+)\|([^|{}]+)\}/g)) {
    if (!/^[ぁ-ゟ゠-ヿー]+$/.test(m[2])) errors.push(`${where}: reading "${m[2]}" is not kana`);
  }
  if (/[{}|]/.test(outside)) errors.push(`${where}: malformed markup "${markup}"`);
  const roma = jpRomaji(markup, fill);
  if (/[぀-ヿ]/.test(roma)) errors.push(`${where}: romaji still has kana: ${roma}`);
};

/* Ids are checked across every level, whichever level is being validated. */
const ids = new Map();
app.ORDER.forEach((level) => {
  (LEVELS[level]?.grammar || []).forEach((g) => {
    if (ids.has(g.id)) errors.push(`duplicate id ${g.id} (${ids.get(g.id)} and ${level})`);
    ids.set(g.id, level);
    if (level !== "N5" && !g.id.startsWith(`${level.toLowerCase()}-`)) errors.push(`${g.id}: ids above N5 start with ${level.toLowerCase()}-`);
  });
});

const only = process.argv[2] ? process.argv[2].toUpperCase() : null;
const toCheck = app.ORDER.filter((lv) => (only ? lv === only : app.exists(app.files(lv).grammar)));
toCheck.forEach((level) => {
  const G = LEVELS[level]?.grammar || [];
  if (!G.length) {
    errors.push(`${level}: no grammar registered (is ${app.files(level).grammar} there?)`);
    return;
  }
  G.forEach((g) => {
    if (!g.title || !g.meaning || !g.pattern?.length || !g.notes?.length || !g.examples?.length || !g.practice?.length) {
      errors.push(`${g.id}: missing title/meaning/pattern/notes/examples/practice`);
      return;
    }
    if (g.unit !== undefined && (typeof g.unit !== "string" || !g.unit)) errors.push(`${g.id}: unit must be a name`);
    g.examples.forEach((ex, i) => {
      check(`${g.id} example ${i + 1}`, ex.jp);
      if (!ex.en) errors.push(`${g.id} example ${i + 1}: no English`);
    });
    g.practice.forEach((p, i) => {
      const where = `${g.id} practice ${i + 1}`;
      if ((p.q.match(/___/g) || []).length !== 1) errors.push(`${where}: needs exactly one ___`);
      if (!(p.a >= 0 && p.a < p.opts.length)) errors.push(`${where}: answer index out of range`);
      if (new Set(p.opts).size !== p.opts.length) errors.push(`${where}: duplicate options`);
      p.opts.forEach((o) => {
        if (KANJI.test(o) && !OPTION_KANJI_OK.test(o)) errors.push(`${where}: option "${o}" has kanji`);
      });
      check(where, p.q, "");
      if (!p.en) errors.push(`${where}: no English`);
    });
  });
  const nEx = G.reduce((n, g) => n + g.examples.length, 0);
  const nPr = G.reduce((n, g) => n + g.practice.length, 0);
  console.log(`${level}: ${G.length} lessons, ${nEx} examples, ${nPr} practice questions.`);
  const ex = G[Math.min(1, G.length - 1)].examples[0];
  console.log("  sample:", jpPlain(ex.jp), "→", jpRomaji(ex.jp));
});

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("OK");
