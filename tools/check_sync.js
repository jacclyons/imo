#!/usr/bin/env node
/* Checks the sync merge rules in www/src/sync.js: nothing studied is lost,
 * nothing is counted twice, merging is order-independent and repeatable.
 * Usage: node tools/check_sync.js */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert/strict");

const src = fs.readFileSync(path.join(__dirname, "..", "www", "src", "sync.js"), "utf8");
const keys = src.match(/const SYNC_DEVICE_KEYS = [^;]+;/)[0];
const block = src.match(/const imoSyncMerge = \(\(\) => \{[\s\S]*?\n\}\)\(\);/)[0];
const ctx = {};
vm.runInNewContext(`${keys}\n${block}\nthis.M = imoSyncMerge;`, ctx);
const M = ctx.M;
const j = (x) => JSON.parse(JSON.stringify(x));

const A = {
  items: { "kana:あ": { c: 3, w: 0, t: 10 }, "kanji:日": { c: 1, w: 2, t: 5 } },
  writing: { "あ": { best: 2, n: 3, t: 10 } },
  grammar: { "n5-desu": true },
  days: ["2026-11-01", "2026-11-03"],
  daily: { "2026-11-03": { n: 4, c: 3, w: 1 } },
};
const B = {
  items: { "kana:あ": { c: 5, w: 1, t: 20 }, "kana:い": { c: 2, w: 0, t: 7 } },
  writing: { "あ": { best: 0, n: 1, t: 30 }, "い": { best: 1, n: 1, t: 30 } },
  grammar: { "n5-wa": true },
  days: ["2026-11-02", "2026-11-03"],
  daily: { "2026-11-03": { n: 2, c: 5, w: 0 } },
};

const AB = j(M.mergeProgress(A, B));
const BA = j(M.mergeProgress(B, A));
assert.deepEqual(AB.items["kana:あ"], { c: 5, w: 1, t: 20 }, "counts take the higher number");
assert.deepEqual(AB.items["kanji:日"], A.items["kanji:日"], "items only on one side are kept");
assert.deepEqual(AB.items["kana:い"], B.items["kana:い"]);
assert.deepEqual(AB.writing["あ"], { best: 0, n: 3, t: 30 }, "writing keeps the best (fewest misses) run");
assert.deepEqual(Object.keys(AB.grammar).sort(), ["n5-desu", "n5-wa"], "grammar lessons are unioned");
assert.deepEqual(AB.days, ["2026-11-01", "2026-11-02", "2026-11-03"], "study days are unioned and sorted");
assert.deepEqual(AB.daily["2026-11-03"], { n: 4, c: 5, w: 1 });
assert.deepEqual(AB, BA, "merge order doesn't matter");
assert.deepEqual(j(M.mergeProgress(AB, B)), AB, "merging again changes nothing (no double counting)");
assert.deepEqual(j(M.mergeProgress(AB, AB)), AB);
assert.deepEqual(j(M.mergeProgress({}, null)), { items: {}, writing: {}, grammar: {}, days: [], daily: {} }, "empty/garbage input");

const sLocal = { theme: "dark", navStyle: "dock", quizLength: 10, learnedByLevel: { N5: ["a", "b"] }, profile: { name: "" } };
const sRemote = { quizLength: 20, learnedByLevel: { N5: ["b", "c"], N4: ["x"] }, profile: { name: "Jack" }, navStyle: "sidebar" };
assert.equal(M.pickState(sLocal, sRemote, 100, 50), sLocal, "older remote settings lose");
const before = JSON.stringify(sLocal);
const picked = M.pickState(sLocal, sRemote, 50, 100);
assert.equal(picked.quizLength, 20, "newer remote settings win");
assert.equal(picked.navStyle, "dock", "per-device keys stay on the device");
assert.equal(picked.theme, "dark");
const combined = j(M.combineState(sLocal, sRemote, 100, 50));
assert.equal(JSON.stringify(sLocal), before, "combining never changes its inputs");
assert.deepEqual(combined.learnedByLevel.N5.sort(), ["a", "b", "c"], "first combine unions learned words");
assert.deepEqual(combined.learnedByLevel.N4, ["x"]);
assert.equal(combined.quizLength, 10, "first combine keeps the newest settings");
assert.equal(combined.profile.name, "Jack", "an empty name is filled from the other side");
assert.equal(j(M.syncedPart({ navStyle: "dock", quizLength: 10 })).navStyle, undefined, "per-device keys are never sent");

assert.equal(M.hasData({}, {}), false);
assert.equal(M.hasData({ learnedByLevel: { N5: [] } }, { days: [] }), false);
assert.equal(M.hasData({ learnedByLevel: { N5: ["a"] } }, {}), true);
assert.equal(M.hasData({}, { items: { x: {} } }), true);
assert.notEqual(M.hashOf({ a: 1 }), M.hashOf({ a: 2 }));

console.log("Sync merge rules: OK");
