#!/usr/bin/env node
/* Validate www/src/grammar-n5.js sentence markup.
 * Usage: node tools/check_grammar.js
 * Checks: unique ids; every kanji sits inside {kanji|reading}; readings are
 * kana; romaji has no leftover kana; each practice item has exactly one ___
 * and a valid answer index with distinct options. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const src = (f) => fs.readFileSync(path.join(__dirname, "..", "www/src", f), "utf8");
const ctx = { escapeHtml: (s) => String(s) };
vm.createContext(ctx);
vm.runInContext(
  [src("romaji.js"), src("jp-text.js"), src("grammar-n5.js")].join("\n") +
    "\nthis.G = GRAMMAR_N5; this.jpRomaji = jpRomaji; this.jpPlain = jpPlain;",
  ctx
);

const KANJI = /[㐀-鿿々]/;
const errors = [];
const check = (where, markup, fill) => {
  const outside = markup.replace(/\{[^|{}]+\|[^|{}]+\}/g, "");
  if (KANJI.test(outside)) errors.push(`${where}: kanji without furigana in "${markup}"`);
  for (const m of markup.matchAll(/\{([^|{}]+)\|([^|{}]+)\}/g)) {
    if (!/^[ぁ-ゟ゠-ヿー]+$/.test(m[2])) errors.push(`${where}: reading "${m[2]}" is not kana`);
  }
  if (/[{}|]/.test(outside)) errors.push(`${where}: malformed markup "${markup}"`);
  const roma = ctx.jpRomaji(markup, fill);
  if (/[぀-ヿ]/.test(roma)) errors.push(`${where}: romaji still has kana: ${roma}`);
};

const ids = new Set();
ctx.G.forEach((g) => {
  if (ids.has(g.id)) errors.push(`duplicate id ${g.id}`);
  ids.add(g.id);
  if (!g.title || !g.meaning || !g.notes.length || !g.examples.length || !g.practice.length) {
    errors.push(`${g.id}: missing title/meaning/notes/examples/practice`);
  }
  g.examples.forEach((ex, i) => {
    check(`${g.id} example ${i + 1}`, ex.jp);
    if (!ex.en) errors.push(`${g.id} example ${i + 1}: no English`);
  });
  g.practice.forEach((p, i) => {
    const where = `${g.id} practice ${i + 1}`;
    if ((p.q.match(/___/g) || []).length !== 1) errors.push(`${where}: needs exactly one ___`);
    if (!(p.a >= 0 && p.a < p.opts.length)) errors.push(`${where}: answer index out of range`);
    if (new Set(p.opts).size !== p.opts.length) errors.push(`${where}: duplicate options`);
    p.opts.forEach((o) => { if (KANJI.test(o) && !/^[上手下好]+[いな]?$/.test(o)) errors.push(`${where}: option "${o}" has kanji`); });
    check(where, p.q, "");
    if (!p.en) errors.push(`${where}: no English`);
  });
});

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
const nEx = ctx.G.reduce((n, g) => n + g.examples.length, 0);
const nPr = ctx.G.reduce((n, g) => n + g.practice.length, 0);
console.log(`OK: ${ctx.G.length} lessons, ${nEx} examples, ${nPr} practice questions.`);
console.log("sample:", ctx.jpPlain(ctx.G[0].examples[0].jp), "→", ctx.jpRomaji(ctx.G[0].examples[0].jp));
console.log("sample:", ctx.jpPlain(ctx.G[1].examples[1].jp), "→", ctx.jpRomaji(ctx.G[1].examples[1].jp));
console.log("sample:", ctx.jpPlain(ctx.G[19].examples[2].jp), "→", ctx.jpRomaji(ctx.G[19].examples[2].jp));
