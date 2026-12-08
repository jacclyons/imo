/* Quiz hub (#/quiz) and quiz rounds (#/quiz/<kind>?g=<kanji group>).
 * Items you miss (or haven't seen) come up more often; see itemWeight().
 *
 * Writing quizzes (write-*) are drawn on the writing pad instead of picked
 * from options. ?listen=1 makes the prompt a sound only: the kana itself, or
 * for kanji an example word with the kanji left blank. */

const QUIZ_KINDS = {
  hiragana: { title: "Hiragana", jp: "ひらがな", glyph: "あ", desc: "Kana ⇄ romaji" },
  katakana: { title: "Katakana", jp: "カタカナ", glyph: "ア", desc: "Kana ⇄ romaji" },
  "kana-listen": { title: "Listening", jp: "ききとり", glyph: "♪", desc: "Hear a kana, pick it", needsTTS: true },
  "kanji-meaning": { title: "Kanji meanings", jp: "いみ", glyph: "字", desc: "Kanji ⇄ English" },
  "kanji-reading": { title: "Kanji readings", jp: "よみ", glyph: "読", desc: "How do you read the word?" },
  vocab: { title: "Vocabulary", jp: "ことば", glyph: "語", desc: "Words ⇄ English" },
  grammar: { title: "Grammar", jp: "ぶんぽう", glyph: "文", desc: "Fill in the blank" },
  mixed: { title: "Daily mix", jp: "ミックス", glyph: "✦", desc: "A bit of everything, weighted to your misses" },
  /* Writing quizzes: listed in their own section of the hub. */
  "write-hiragana": { title: "Hiragana writing", jp: "かく", glyph: "あ", write: true, desc: "See the romaji, write the kana", descListen: "Hear it, write the kana" },
  "write-katakana": { title: "Katakana writing", jp: "かく", glyph: "ア", write: true, desc: "See the romaji, write the kana", descListen: "Hear it, write the kana" },
  "write-kanji": { title: "Kanji writing", jp: "かく", glyph: "字", write: true, desc: "See the meaning, write the kanji", descListen: "Hear a word, write its kanji" },
  /* Started from the home "Needs review" widget; not listed in the hub. */
  review: { title: "Review", jp: "ふくしゅう", glyph: "↺", desc: "Only the things you keep missing", hidden: true },
};

/** Turn a progress item key ("kana:あ", "kanji:日", "vocab:ねこ", "gram:id:n") into a question. */
function questionForKey(key) {
  const [kind, ...rest] = key.split(":");
  const id = rest.join(":");
  if (kind === "kana") {
    const item = kanaItemFor(id);
    if (!item || item.group === "yoon") return null;
    return kanaQuestion(item, kanaItems(item.script, ["basic", "dakuten"]), Math.random() < 0.6 ? "k2r" : "r2k");
  }
  if (kind === "kanji") {
    const k = kanjiByChar(id);
    if (!k) return null;
    return Math.random() < 0.5 || !k.ex.length ? kanjiMeaningQuestion(k, levelKanji(k.level)) : kanjiReadingQuestion(k);
  }
  if (kind === "vocab") {
    const all = allVocabWords();
    const w = all.find((x) => x.key === id);
    return w ? vocabQuestion(w, all) : null;
  }
  if (kind === "gram") {
    const [lessonId, qi] = [rest[0], Number(rest[1])];
    const lesson = grammarById(lessonId);
    return lesson && lesson.practice[qi] ? grammarQuestion({ lesson, qi }) : null;
  }
  return null;
}

/* state.quizLength is 10, 20 or "all" (every item in the chosen category, once each). */
function parseQuizLength(value) {
  return value === "20" || value === 20 ? 20 : value === "all" ? "all" : 10;
}

/** Questions per round as a number: Infinity for "all". */
function quizRoundSize() {
  return state.quizLength === "all" ? Infinity : state.quizLength;
}

/** Short label for buttons: "10 questions", "every question". */
function quizLengthLabel(allLabel) {
  return state.quizLength === "all" ? allLabel || "every question" : `${state.quizLength} questions`;
}

/* The daily mix samples a bit of everything, so "All" doesn't apply to it. */
const MIXED_ALL_SIZE = 20;

let quizAdvanceTimer = null;

/* A correct answer moves on to the next question by itself. The session keeps
 * when (autoAt) and how long (autoMs), so the Next button can show the wait as
 * a filling bar, and a re-render part-way through picks up where it was. */
const QUIZ_AUTO_MIN_LEFT = 60;

function scheduleQuizAdvance(s) {
  clearTimeout(quizAdvanceTimer);
  if (!s?.autoAt || !s.results[s.i]?.ok) return;
  const left = s.autoAt - Date.now();
  /* Back on the question after the wait ran out: leave it to the Next button. */
  if (left <= QUIZ_AUTO_MIN_LEFT) {
    s.autoAt = 0;
    return;
  }
  quizAdvanceTimer = setTimeout(nextQuizQuestion, left);
}

function pickDistractors(pool, correct, labelOf, n) {
  const seen = new Set([labelOf(correct)]);
  const out = [];
  for (const it of shuffled(pool)) {
    const l = labelOf(it);
    if (!l || seen.has(l)) continue;
    seen.add(l);
    out.push(it);
    if (out.length >= n) break;
  }
  return out;
}

function withOptions(q, correctLabel, distractorLabels) {
  const opts = shuffled([correctLabel, ...distractorLabels]);
  q.options = opts;
  q.answer = opts.indexOf(correctLabel);
  return q;
}

/* ---------- question builders ---------- */

function kanaQuestion(item, pool, mode) {
  const dis = pickDistractors(pool.filter((p) => p.script === item.script), item, (p) => p.roma, 3);
  if (mode === "listen") {
    return withOptions(
      { key: `kana:${item.jp}`, label: "Which kana do you hear?", audio: item.jp, optLang: "ja", speakAfter: null, review: `${item.jp} (${item.roma})` },
      item.jp,
      dis.map((d) => d.jp)
    );
  }
  if (mode === "r2k") {
    return withOptions(
      { key: `kana:${item.jp}`, label: `Which ${item.script === "kata" ? "katakana" : "hiragana"} is “${item.roma}”?`, main: item.roma, optLang: "ja", speakAfter: item.jp, review: `${item.roma} → ${item.jp}` },
      item.jp,
      dis.map((d) => d.jp)
    );
  }
  return withOptions(
    { key: `kana:${item.jp}`, label: "How do you read this?", main: item.jp, mainLang: "ja", speakAfter: item.jp, review: `${item.jp} → ${item.roma}` },
    item.roma,
    dis.map((d) => d.roma)
  );
}

/** "ニチ · ひ": a kanji's first on'yomi (in katakana) and first kun'yomi. */
function kanjiReadingsLine(k) {
  return [toKatakana(k.on.split(" ")[0] || ""), (k.kun.split(" ")[0] || "").replace(".", "")].filter(Boolean).join(" · ");
}

function kanjiMeaningQuestion(k, pool) {
  const label = (x) => x.m.join(", ");
  const dis = pickDistractors(pool.length >= 4 ? pool : levelKanji(k.level), k, label, 3);
  const readings = kanjiReadingsLine(k);
  const eg = k.ex[0] ? ` · e.g. ${k.ex[0][0]} (${k.ex[0][1]}) ${k.ex[0][2]}` : "";
  const explain = `${k.k}: ${label(k)}${readings ? ` · ${readings}` : ""}${eg}`;
  if (Math.random() < 0.3) {
    return withOptions(
      { key: `kanji:${k.k}`, label: "Which kanji means…", main: label(k), optLang: "ja", optBig: true, explain, review: `${label(k)} → ${k.k}` },
      k.k,
      dis.map((d) => d.k)
    );
  }
  return withOptions(
    { key: `kanji:${k.k}`, label: "What does this kanji mean?", main: k.k, mainLang: "ja", mainHuge: true, explain, review: `${k.k} → ${label(k)}` },
    label(k),
    dis.map(label)
  );
}

function kanjiReadingQuestion(k) {
  const ex = k.ex[Math.floor(Math.random() * k.ex.length)];
  const others = levelKanji(k.level).flatMap((o) => o.ex.filter((e) => e[0] !== ex[0]).map((e) => ({ r: e[1], len: e[1].length })));
  const close = others.filter((o) => Math.abs(o.len - ex[1].length) <= 1);
  const dis = pickDistractors(close.length >= 6 ? close : others, { r: ex[1] }, (o) => o.r, 3);
  return withOptions(
    { key: `kanji:${k.k}`, label: "How do you read this word?", main: ex[0], mainLang: "ja", optLang: "ja", speakAfter: ex[0], explain: `${ex[0]} (${ex[1]}, ${kanaToRomaji(ex[1])}) means “${ex[2]}”.`, review: `${ex[0]} → ${ex[1]}` },
    ex[1],
    dis.map((d) => d.r)
  );
}

function allVocabWords() {
  const out = [];
  ORDER.forEach((catKey) => DATA[catKey].words.forEach((w, origIdx) => out.push({ ...w, catKey, origIdx })));
  return out;
}

function vocabQuestion(w, all) {
  const sameCat = all.filter((x) => x.catKey === w.catKey);
  const pool = new Set(sameCat.map((x) => x.en)).size >= 4 ? sameCat : all;
  const onCorrect = () => setWordLearned(w, true);
  const shown = wordDisplay(w);
  const reading = w.k ? `${w.jp}, ${w.r}` : w.r;
  if (Math.random() < 0.35) {
    const dis = pickDistractors(pool, w, wordDisplay, 3);
    return withOptions(
      { key: `vocab:${w.key}`, label: "How do you say this in Japanese?", main: w.en, optLang: "ja", speakAfter: w.jp, explain: `${shown} (${reading}) = ${w.en}`, review: `${w.en} → ${shown}`, onCorrect },
      shown,
      dis.map(wordDisplay)
    );
  }
  const dis = pickDistractors(pool, w, (x) => x.en, 3);
  const sub = [w.k && state.showFurigana ? w.jp : "", state.showRomaji ? w.r : ""].filter(Boolean).join(" · ");
  return withOptions(
    { key: `vocab:${w.key}`, label: "What does this mean?", main: shown, mainLang: "ja", sub, speakAfter: w.jp, explain: `${shown} (${reading}) = ${w.en}`, review: `${shown} → ${w.en}`, onCorrect },
    w.en,
    dis.map((d) => d.en)
  );
}

function grammarQuestion({ lesson, qi }) {
  const p = lesson.practice[qi];
  const q = withOptions(
    {
      key: `gram:${lesson.id}:${qi}`,
      label: "Fill in the blank",
      sentence: p.q,
      sub: p.en,
      optLang: "ja",
      speakAfter: jpPlain(p.q, p.opts[p.a]),
      explain: `${p.why ? `${p.why} ` : ""}Lesson: ${lesson.title} (${lesson.meaning}).`,
      explainHtml: `${p.why ? `${escapeHtml(p.why)} ` : ""}Lesson: <span lang="ja">${gramTitleHtml(lesson)}</span> (${gramMeaningHtml(lesson)}).`,
      review: `${jpPlain(p.q)} → ${p.opts[p.a]}`,
      fillAnswer: p.opts[p.a],
    },
    p.opts[p.a],
    p.opts.filter((_, i) => i !== p.a)
  );
  return q;
}

/* ---------- writing questions (q.write is the character to draw) ---------- */

/* ぢ and づ have the same romaji as じ and ず, and を sounds like お. */
const WRITE_KANA_SKIP = new Set(["ぢ", "づ", "ヂ", "ヅ"]);
const WRITE_KANA_SKIP_LISTEN = new Set(["を", "ヲ"]);

function writeKanaPool(script, listen) {
  return kanaItems(script, ["basic", "dakuten"]).filter(
    (it) => !WRITE_KANA_SKIP.has(it.jp) && !(listen && WRITE_KANA_SKIP_LISTEN.has(it.jp))
  );
}

/** Misses a drawing can have and still count as right: one per four strokes, at least one. */
function writeMissAllowance(strokeCount) {
  return Math.max(1, Math.floor((strokeCount || 0) / 4));
}

/** Audio-only writing prompts, when picked and there's a voice to play them. */
function writeListenOn() {
  return state.writePrompt === "listen" && supportsTTS();
}

/** Link to a writing quiz, with the prompt picked on the quiz page. */
function writeQuizHref(kind, groupId) {
  const params = new URLSearchParams();
  if (groupId) params.set("g", groupId);
  if (writeListenOn()) params.set("listen", "1");
  const qs = params.toString();
  return `#/quiz/${kind}${qs ? `?${qs}` : ""}`;
}

function kanaWriteQuestion(item, listen) {
  const script = item.script === "kata" ? "katakana" : "hiragana";
  const q = { key: `kana:${item.jp}`, write: item.jp, answerText: `${item.jp} (${item.roma})`, review: `${item.roma} → ${item.jp}` };
  if (listen) return { ...q, label: `Write the ${script} you hear`, audio: item.jp };
  return { ...q, label: `Write this in ${script}`, main: item.roma, mainRoma: true, speakAfter: item.jp };
}

/* An example word with the kanji left blank ("学□") sounds the same as words
 * for other kanji now and then (県 and 券 are both けん). Per level: how many
 * kanji each blanked word + reading could be. */
const kanjiFrameCounts = new Map();

function kanjiFrameKey(word, ch, reading) {
  return `${word.split(ch).join("□")}|${reading}`;
}

function kanjiFrameCount(k, ex) {
  if (!kanjiFrameCounts.has(k.level)) {
    const counts = new Map();
    levelKanji(k.level).forEach((o) =>
      o.ex.forEach(([w, r]) => {
        if (!w.includes(o.k)) return;
        const f = kanjiFrameKey(w, o.k, r);
        if (!counts.has(f)) counts.set(f, new Set());
        counts.get(f).add(o.k);
      })
    );
    kanjiFrameCounts.set(k.level, counts);
  }
  return kanjiFrameCounts.get(k.level).get(kanjiFrameKey(ex[0], k.k, ex[1]))?.size || 1;
}

/** Example words a listening prompt can use: ones that contain the kanji. */
function kanjiListenExamples(k) {
  return k.ex.filter((e) => e[0].includes(k.k));
}

function kanjiWriteQuestion(k, listen) {
  const meaning = k.m.join(", ");
  const readings = kanjiReadingsLine(k);
  const about = `${k.k}: ${meaning}${readings ? ` · ${readings}` : ""}`;
  const q = { key: `kanji:${k.k}`, write: k.k, answerText: k.k };
  const exs = listen ? kanjiListenExamples(k) : [];
  if (exs.length) {
    /* Hear the word and see the rest of it; its meaning tells same-sounding words apart. */
    const clear = exs.filter((e) => kanjiFrameCount(k, e) === 1);
    const from = clear.length ? clear : exs;
    const [word, reading, en] = from[Math.floor(Math.random() * from.length)];
    return {
      ...q,
      label: "Write the missing kanji",
      audio: reading,
      frame: word,
      sub: en,
      explain: `${word} (${reading}) means “${en}”. ${about}.`,
      review: `${reading} (${en}) → ${word}`,
    };
  }
  const eg = k.ex[0] ? ` · e.g. ${k.ex[0][0]} (${k.ex[0][1]}) ${k.ex[0][2]}` : "";
  return { ...q, label: "Write the kanji for", main: meaning, sub: readings, subLang: "ja", explain: `${about}${eg}`, review: `${meaning} → ${k.k}` };
}

/** A kanji set's kanji, or the level's, that pass `keep`. */
function kanjiQuizPool(groupId, keep) {
  const group = kanjiGroupById(groupId);
  return (group ? [...group.chars].map(kanjiByChar).filter(Boolean) : levelKanji()).filter(keep);
}

/** n kanji from the pool, weighted to misses; a small set fills a 10/20 round by repeating. */
function takeKanji(pool, n) {
  const picked = weightedSample(pool, Math.min(n, pool.length), (k) => itemWeight(`kanji:${k.k}`));
  while (Number.isFinite(n) && picked.length < n && pool.length) picked.push(pool[Math.floor(Math.random() * pool.length)]);
  return picked;
}

function buildQuizQuestions(kind, n, groupId, listen) {
  const kanaPool = (script) => kanaItems(script, ["basic", "dakuten"]);
  /* Weighted toward misses; an "all" round still asks each item once, weakest first more often. */
  const take = (items, count, keyOf) => weightedSample(items, count, (it) => itemWeight(keyOf(it)));
  switch (kind) {
    case "hiragana":
    case "katakana": {
      const pool = kanaPool(kind === "katakana" ? "kata" : "hira");
      return take(pool, n, (it) => `kana:${it.jp}`).map((it) => kanaQuestion(it, pool, Math.random() < 0.6 ? "k2r" : "r2k"));
    }
    case "kana-listen": {
      const pool = [...kanaItems("hira", ["basic"]), ...kanaItems("kata", ["basic"])];
      return take(pool, n, (it) => `kana:${it.jp}`).map((it) => kanaQuestion(it, pool, "listen"));
    }
    case "kanji-meaning":
    case "kanji-reading": {
      /* Reading questions need an example word; a few N1 name kanji have none. */
      const pool = kanjiQuizPool(groupId, (k) => kind !== "kanji-reading" || k.ex.length);
      return takeKanji(pool, n).map((k) => (kind === "kanji-reading" ? kanjiReadingQuestion(k) : kanjiMeaningQuestion(k, pool)));
    }
    case "write-hiragana":
    case "write-katakana": {
      const pool = writeKanaPool(kind === "write-katakana" ? "kata" : "hira", listen);
      return take(pool, n, (it) => `kana:${it.jp}`).map((it) => kanaWriteQuestion(it, listen));
    }
    case "write-kanji": {
      /* Listening needs an example word to play. */
      const pool = kanjiQuizPool(groupId, (k) => !listen || kanjiListenExamples(k).length);
      return takeKanji(pool, n).map((k) => kanjiWriteQuestion(k, listen));
    }
    case "vocab": {
      const all = allVocabWords();
      return take(all, n, (w) => `vocab:${w.key}`).map((w) => vocabQuestion(w, all));
    }
    case "grammar": {
      const all = levelGrammar().flatMap((lesson) => lesson.practice.map((_, qi) => ({ lesson, qi })));
      return take(all, n, (x) => `gram:${x.lesson.id}:${x.qi}`).map(grammarQuestion);
    }
    case "review":
      /* groupId, if any, narrows it to one section (REVIEW_SCOPES). */
      return shuffled(weakestItems(n, reviewKeep(groupId)).map((it) => questionForKey(it.key)).filter(Boolean));
    case "mixed": {
      if (!Number.isFinite(n)) n = MIXED_ALL_SIZE;
      /* Kana are part of N5; from N4 on the mix is kanji, words and grammar. */
      const n5 = state.jlptLevel === "N5";
      const nKana = n5 ? Math.round(n * 0.3) : 0;
      const nKanji = Math.round(n * (n5 ? 0.3 : 0.4));
      const nVocab = Math.round(n * (n5 ? 0.2 : 0.35));
      const nGram = Math.max(0, n - nKana - nKanji - nVocab);
      const half = Math.ceil(nKana / 2);
      return shuffled([
        ...buildQuizQuestions("hiragana", half),
        ...buildQuizQuestions("katakana", nKana - half),
        ...buildQuizQuestions("kanji-meaning", Math.ceil(nKanji / 2)),
        ...buildQuizQuestions("kanji-reading", Math.floor(nKanji / 2)),
        ...buildQuizQuestions("vocab", nVocab),
        ...buildQuizQuestions("grammar", nGram),
      ]);
    }
    default:
      return [];
  }
}

function quizRouteKey(kind, groupId, listen) {
  return `${kind}|${groupId || ""}|${listen ? "listen" : ""}`;
}

function startQuizSession(kind, groupId, questions, listen) {
  preloadYakiPoses();
  clearTimeout(quizAdvanceTimer);
  const meta = QUIZ_KINDS[kind];
  const group = kanjiGroupById(groupId);
  const scope = kind === "review" ? REVIEW_SCOPES[groupId] : null;
  const subset = group?.title || scope?.title;
  const byEar = !!(listen && meta.write);
  state.quizSession = {
    kind,
    groupId: groupId || "",
    listen: byEar,
    routeKey: quizRouteKey(kind, groupId, byEar),
    title: `${subset ? `${meta.title}: ${subset}` : meta.title}${byEar ? " (audio only)" : ""}`,
    questions: questions || buildQuizQuestions(kind, quizRoundSize(), groupId, byEar),
    i: 0,
    results: [],
  };
}

/* ---------- needs review ---------- */

/* The Kana, Kanji and Quiz pages each show what you keep missing (weakestItems),
 * with a round of just those: #/quiz/review?g=<scope>. The Quiz page's covers
 * everything in the current level. */
const REVIEW_SCOPES = {
  hira: { title: "Hiragana", keep: (k) => k.startsWith("kana:") && kanaScriptOf(k.slice(5)) === "hira" },
  kata: { title: "Katakana", keep: (k) => k.startsWith("kana:") && kanaScriptOf(k.slice(5)) === "kata" },
  kanji: { title: "Kanji", keep: (k) => k.startsWith("kanji:") },
};

function reviewKeep(scope) {
  const only = REVIEW_SCOPES[scope]?.keep;
  return only ? (k) => only(k) && inCurrentLevel(k) : inCurrentLevel;
}

/* Chips shown before "+N more". */
const REVIEW_STRIP_MAX = 10;

/** "Needs review" for a section: the missed items as chips (each opens its
 *  page) and a button for a review round. Empty when nothing needs it. */
function reviewStripHtml(scope) {
  const weak = weakestItems(Infinity, reviewKeep(scope));
  if (!weak.length) return "";
  const n = Math.min(weak.length, quizRoundSize());
  const chips = weak
    .slice(0, REVIEW_STRIP_MAX)
    .map((it) => {
      const l = itemLabel(it.key);
      return `<li><a class="rv-chip" href="${escapeHtml(l.href)}" title="Missed ${it.w}×">
          <span class="rv-chip-glyph${l.wide ? " is-wide" : ""}" lang="ja">${escapeHtml(l.glyph)}</span>
          <span class="rv-chip-text">${l.textHtml || escapeHtml(l.text)}</span>
        </a></li>`;
    })
    .join("");
  const more = weak.length > REVIEW_STRIP_MAX ? `<li class="rv-chip-more">+${weak.length - REVIEW_STRIP_MAX} more</li>` : "";
  const id = `rv-strip-${scope || "all"}`;
  return `<section class="rv-strip" aria-labelledby="${id}">
      <div class="rv-strip-head">
        <div>
          <h2 class="rv-strip-title" id="${id}">Needs review <span class="rv-strip-count">${weak.length}</span></h2>
          <p class="rv-strip-sub">What you keep missing. Each one stays until you've got it right twice for every miss.</p>
        </div>
        <a class="btn primary" href="#/quiz/review${scope ? `?g=${scope}` : ""}">${icon("replay", 16)} Review ${n}</a>
      </div>
      <ul class="rv-chips">${chips}${more}</ul>
    </section>`;
}

/* ---------- hub ---------- */

function quizKindStats(prefixTest) {
  let c = 0;
  let w = 0;
  Object.entries(progress.items).forEach(([k, v]) => {
    if (prefixTest(k)) {
      c += v.c;
      w += v.w;
    }
  });
  return { c, w, n: c + w };
}

function quizTileHtml(href, m, desc, statLine, primary) {
  return `<a class="quiz-tile${primary ? " is-primary" : ""}" href="${escapeHtml(href)}">
    <span class="quiz-tile-glyph" lang="ja" aria-hidden="true">${escapeHtml(m.glyph)}</span>
    <span class="quiz-tile-body">
      <span class="quiz-tile-title">${escapeHtml(m.title)} <span lang="ja">${escapeHtml(m.jp)}</span></span>
      <span class="quiz-tile-desc">${escapeHtml(desc)}</span>
      <span class="quiz-tile-stat">${escapeHtml(statLine)}</span>
    </span>
  </a>`;
}

function viewQuizHub() {
  const statFor = {
    hiragana: (k) => k.startsWith("kana:") && kanaScriptOf(k.slice(5)) === "hira",
    katakana: (k) => k.startsWith("kana:") && kanaScriptOf(k.slice(5)) === "kata",
    "kana-listen": () => false,
    "kanji-meaning": (k) => k.startsWith("kanji:"),
    "kanji-reading": () => false,
    vocab: (k) => k.startsWith("vocab:"),
    grammar: (k) => k.startsWith("gram:"),
    mixed: () => false,
  };
  const tiles = Object.entries(QUIZ_KINDS)
    .filter(([, m]) => !m.hidden && !m.write && (!m.needsTTS || supportsTTS()))
    .map(([kind, m]) => {
      const s = quizKindStats(statFor[kind]);
      const statLine = s.n ? `${Math.round((s.c / s.n) * 100)}% right over ${s.n} answers` : "Not tried yet";
      return quizTileHtml(`#/quiz/${kind}`, m, m.desc, statLine, kind === "mixed");
    })
    .join("");
  const listen = writeListenOn();
  const writeTiles = Object.entries(QUIZ_KINDS)
    .filter(([, m]) => m.write)
    .map(([kind, m]) => {
      const chars = kind === "write-kanji" ? levelKanji().map((k) => k.k) : writeKanaPool(kind === "write-katakana" ? "kata" : "hira").map((it) => it.jp);
      const written = chars.filter((c) => writingStats(c)).length;
      const statLine = written ? `${written} of ${chars.length} written` : "Not written yet";
      return quizTileHtml(writeQuizHref(kind), m, listen ? m.descListen : m.desc, statLine);
    })
    .join("");
  const promptSeg = supportsTTS()
    ? segmentedHtml(
        "write-prompt",
        [
          { value: "read", label: "See it", icon: "eye" },
          { value: "listen", label: "Audio only", icon: "headphones" },
        ],
        state.writePrompt,
        "Writing prompt"
      )
    : "";
  const groupChips = levelKanjiGroups().map(
    (g) => `<a class="chip" href="#/quiz/kanji-meaning?g=${encodeURIComponent(g.id)}"><span>${escapeHtml(g.title)}</span></a>`
  ).join("");
  const lenSeg = segmentedHtml(
    "quiz-length",
    [
      { value: "10", label: "10 questions" },
      { value: "20", label: "20" },
      { value: "all", label: "All" },
    ],
    String(state.quizLength),
    "Questions per round"
  );
  return {
    section: "quiz",
    title: "Quiz",
    html: `<div class="page quiz-hub">
      ${pageHeadHtml({ title: "Quiz", jp: "クイズ", sub: "Rounds lean toward things you've missed or haven't seen yet.", actions: lenSeg })}
      ${reviewStripHtml()}
      <div class="quiz-grid">${tiles}</div>
      <section class="quiz-write" aria-labelledby="quiz-write-h">
        <div class="quiz-sec-head">
          <div>
            <h2 class="info-h" id="quiz-write-h">Writing</h2>
            <p class="quiz-sec-sub">${listen ? "Hear it, then draw it from memory" : "Draw each answer from memory"} with Apple Pencil, a finger or a mouse.</p>
          </div>
          ${promptSeg}
        </div>
        <div class="quiz-grid">${writeTiles}</div>
      </section>
      <section class="quiz-groups">
        <h2 class="info-h">Kanji by set</h2>
        <div class="toggle-row toggle-row-start">${groupChips}</div>
      </section>
    </div>`,
  };
}

/* ---------- round ---------- */

function renderQuizQuestion(s) {
  const q = s.questions[s.i];
  const res = s.results[s.i];
  const answered = !!res;
  const letters = ["A", "B", "C", "D"];
  let prompt = "";
  if (q.audio) {
    prompt = `<button type="button" class="qz-audio" data-action="speak" data-text="${escapeHtml(q.audio)}" aria-label="Play the sound again">${icon("speaker", 40, 2)}</button>`;
  }
  if (q.frame) {
    /* A word with the kanji to write left blank; filled in once answered. */
    const blank = answered
      ? `<span class="qz-blank is-filled">${escapeHtml(q.write)}</span>`
      : `<span class="qz-blank"><span class="sr-only">blank</span></span>`;
    prompt += `<p class="qz-frame" lang="ja">${q.frame.split(q.write).map(escapeHtml).join(blank)}</p>`;
  } else if (q.audio) {
    /* the sound is the whole prompt */
  } else if (q.sentence) {
    prompt = `<p class="jp-sentence qz-sentence" lang="ja">${jpHtml(q.sentence, { furigana: state.showFurigana, fill: answered ? q.fillAnswer : null })}</p>`;
  } else {
    const kind = q.mainRoma ? " is-roma" : q.mainLang ? "" : " is-latin";
    prompt = `<div class="qz-main${q.mainHuge ? " is-huge" : ""}${kind}"${q.mainLang ? ` lang="${q.mainLang}"` : ""}>${escapeHtml(q.main)}</div>`;
  }
  const opts = (q.options || [])
    .map((o, i) => {
      let cls = "";
      if (answered) {
        if (i === q.answer) cls = " correct";
        else if (i === res.chosen) cls = " wrong";
      }
      return `<button type="button" class="answer-btn qz-opt${q.optBig ? " is-big" : ""}${cls}" data-action="quiz-answer" data-o="${i}" data-letter="${letters[i]}"${q.optLang ? ` lang="${q.optLang}"` : ""}${answered ? " disabled" : ""}>${escapeHtml(o)}</button>`;
    })
    .join("");
  /* Moving on by itself: the Next button fills up over the remaining wait. */
  const autoLeft = answered && res.ok && s.autoAt ? s.autoAt - Date.now() : 0;
  const auto = autoLeft > QUIZ_AUTO_MIN_LEFT;
  const autoStyle = auto ? ` style="--auto-total:${s.autoMs}ms;--auto-delay:${Math.min(0, autoLeft - s.autoMs)}ms"` : "";
  /* Yaki reacts beside the answer; Next sits under the text, in the same box. */
  const answerText = q.write ? q.answerText : q.options[q.answer];
  const notes = [];
  if (answered && q.write) notes.push(escapeHtml(writeResultNote(res)));
  if (answered && !res.ok && q.explain) notes.push(q.explainHtml || escapeHtml(q.explain));
  const feedback = answered
    ? `<div class="qz-feedback ${res.ok ? "is-ok" : "is-bad"}">
        ${yakiHtml({ pose: yakiAnswerPose(res.ok, quizResultStreak(s, s.i)), height: 136, className: "qz-yaki" })}
        <div class="qz-feedback-text" role="status">
          <strong>${res.ok ? "Correct!" : `Answer: <span lang="ja">${escapeHtml(answerText)}</span>`}</strong>
          ${notes.filter(Boolean).map((n) => `<span>${n}</span>`).join("")}
          ${auto ? `<span class="sr-only">Next question coming up.</span>` : ""}
        </div>
        <div class="qz-next-row"><button type="button" class="btn primary${auto ? " is-auto" : ""}" data-action="quiz-next" id="quiz-next"${autoStyle}>${s.i + 1 >= s.questions.length ? "See results" : "Next"} ${icon("arrowRight", 16)}</button></div>
      </div>`
    : "";
  const { right, wrong } = quizTally(s);
  const card = `<div class="qz-card${q.write ? " is-write" : ""}">
      <p class="qz-label">${escapeHtml(q.label)}</p>
      ${prompt}
      ${q.sub ? `<p class="qz-sub"${q.subLang ? ` lang="${q.subLang}"` : ""}>${escapeHtml(q.sub)}</p>` : ""}
    </div>`;
  const body = q.write
    ? `<div class="qz-write">${card}${quizPadHtml(answered)}${feedback}</div>`
    : `${card}<div class="qz-opts">${opts}</div>${feedback}`;
  return `<div class="qz-top">
      <a class="back-link" href="#/quiz">${icon("x", 18)}<span>End</span></a>
      <div class="qz-progress">
        <span class="qz-count">${s.i + 1} / ${s.questions.length}</span>
        ${quizTrackHtml(s)}
      </div>
      <span class="qz-score">
        <span class="qz-score-ok">${icon("check", 14, 3)} ${right}<span class="sr-only"> right</span></span>
        ${wrong ? `<span class="qz-score-bad">${icon("x", 14, 3)} ${wrong}<span class="sr-only"> wrong</span></span>` : ""}
      </span>
    </div>
    ${body}`;
}

/* ---------- answer track ---------- */

/* Up to this many questions the track has a segment for each; longer rounds
 * ("All") get one bar split into right and wrong. */
const QUIZ_TRACK_MAX = 24;

function quizTally(s) {
  let right = 0;
  let wrong = 0;
  s.results.forEach((r) => {
    if (r) r.ok ? right++ : wrong++;
  });
  return { right, wrong };
}

/** The round so far: green for right, red (and striped, so it isn't color
 *  alone) for wrong. With jump (the results screen) each segment is a button
 *  that scrolls to that question in the answer list. */
function quizTrackHtml(s, jump) {
  const total = s.questions.length;
  const { right, wrong } = quizTally(s);
  const summary = `${right} right, ${wrong} wrong${right + wrong < total ? `, ${total - right - wrong} to go` : ""}`;
  if (total > QUIZ_TRACK_MAX) {
    const pct = (n) => (total ? (n / total) * 100 : 0);
    return `<div class="qz-track is-bar${jump ? " is-big" : ""}" role="img" aria-label="${summary}">
        <span class="qz-bar-ok" style="width:${pct(right)}%"></span><span class="qz-bar-bad" style="width:${pct(wrong)}%"></span>
      </div>`;
  }
  const segs = s.questions
    .map((_, i) => {
      const r = s.results[i];
      const cls = r ? (r.ok ? " is-ok" : " is-bad") : i === s.i ? " is-current" : "";
      if (!jump) return `<span class="qz-seg${cls}"></span>`;
      const what = r ? (r.ok ? "right" : "wrong") : "not answered";
      return `<button type="button" class="qz-seg${cls}" data-action="quiz-jump" data-i="${i}" aria-label="Question ${i + 1}, ${what}"></button>`;
    })
    .join("");
  return jump
    ? `<div class="qz-track is-big" role="group" aria-label="Your answers: ${summary}">${segs}</div>`
    : `<div class="qz-track" role="img" aria-label="${summary}">${segs}</div>`;
}

/** Results screen: scroll to question i's row in the answer list and flash it. */
function quizJumpTo(i) {
  const row = document.getElementById(`qz-ans-${i}`);
  if (!row) return;
  row.scrollIntoView({ block: "center", behavior: prefersReducedMotion() ? "auto" : "smooth" });
  row.classList.remove("is-flash");
  void row.offsetWidth;
  row.classList.add("is-flash");
}

/* ---------- writing pad in a round ---------- */

/** The round's writing pad (one at a time), and the question it's for. */
let quizPad = null;
let quizPadAt = -1;

function quizPadHtml(answered) {
  const tools = answered
    ? `<button type="button" class="btn" data-action="quiz-pad-replay" title="Stroke order (R)">${icon("play", 16)} Stroke order</button>`
    : `<button type="button" class="btn" data-action="quiz-pad-hint" title="Shows the next stroke (H). The answer then counts as missed.">${icon("bulb", 16)} Hint</button>
       <button type="button" class="btn" data-action="quiz-pad-clear" title="Start over (C)">${icon("replay", 16)} Start over</button>
       <button type="button" class="btn" data-action="quiz-give-up">${icon("eye", 16)} Show me</button>`;
  return `<section class="qz-pad-card" aria-label="Writing pad">
      <div class="qz-pad-tools">${tools}</div>
      <div class="pad-host" id="qz-pad"><div class="pad-loading">Loading strokes…</div></div>
      ${answered ? "" : `<div class="pad-status" id="qz-pad-status" role="status" aria-live="polite"></div>`}
    </section>`;
}

/** What happened on a writing question, in a few words ("" for a clean right answer). */
function writeResultNote(res) {
  const misses = (n) => `${n} miss${n === 1 ? "" : "es"}`;
  if (res.ok) return res.misses ? `${misses(res.misses)} along the way.` : "";
  if (res.gaveUp) return "Here's how it's written.";
  if (res.hints) return "You needed a hint, so it'll come up again soon.";
  return `${misses(res.misses)} (up to ${res.allowed} is fine), so it'll come up again soon.`;
}

/** Misses and hints on the current question so far, kept across Start over. */
function quizDraft(s) {
  if (!s.draft || s.draft.i !== s.i) s.draft = { i: s.i, misses: 0, hints: 0 };
  return s.draft;
}

/** Fold the pad's misses and hints into the question's tally before it resets or goes. */
function carryQuizPad(s) {
  if (!quizPad || !s || quizPadAt !== s.i || s.results[s.i]) return;
  const d = quizDraft(s);
  d.misses += quizPad.mistakes;
  d.hints += quizPad.hints;
}

function closeQuizPad(s) {
  if (!quizPad) return;
  carryQuizPad(s);
  quizPad.destroy();
  quizPad = null;
  quizPadAt = -1;
}

function mountQuizPad(root, s) {
  const i = s.i;
  const q = s.questions[i];
  const res = s.results[i];
  const host = root.querySelector("#qz-pad");
  const statusEl = root.querySelector("#qz-pad-status");
  if (!host) return;
  loadStrokesForChars([q.write])
    .then(() => {
      if (!host.isConnected || state.quizSession !== s || s.i !== i) return;
      const strokes = strokesFor(q.write);
      if (!strokes) {
        host.innerHTML = `<div class="pad-loading">No stroke data for ${escapeHtml(q.write)}.</div>`;
        return;
      }
      quizPad = new WritingPad(host, {
        mode: res ? "watch" : "write",
        /* Numbers would show where every stroke goes: only once it's answered. */
        showNumbers: !!res && state.showStrokeNumbers,
        snapStrokes: state.snapStrokes,
        onStatus({ tone, message }) {
          if (!statusEl) return;
          statusEl.textContent = message;
          statusEl.dataset.tone = tone;
        },
        onComplete: ({ mistakes, hints, total }) => answerWriteQuiz({ mistakes, hints, total }),
      });
      quizPadAt = i;
      quizPad.setCharacter(q.write, strokes);
      if (res?.ok) quizPad.showDone();
      else if (res) quizPad.play();
    })
    .catch((err) => {
      console.error(err);
      if (host.isConnected) host.innerHTML = `<div class="pad-loading">Couldn't load stroke data. Check your connection and try again.</div>`;
    });
}

function quizPadHint() {
  const s = state.quizSession;
  if (quizPad && s && quizPadAt === s.i && !s.results[s.i]) quizPad.hint();
}

function quizPadClear() {
  const s = state.quizSession;
  if (!quizPad || !s || quizPadAt !== s.i || s.results[s.i]) return;
  carryQuizPad(s);
  quizPad.reset();
}

function quizPadReplay() {
  const s = state.quizSession;
  if (quizPad && s && quizPadAt === s.i && s.results[s.i]) quizPad.play();
}

/** "Show me": the answer counts as missed and the pad shows how it's written. */
function quizGiveUp() {
  const s = state.quizSession;
  const pad = quizPad && s && quizPadAt === s.i ? quizPad : null;
  answerWriteQuiz({ mistakes: pad?.mistakes || 0, hints: pad?.hints || 0, gaveUp: true });
}

/** How many answers in a row, ending at question i, went the same way as it did. */
function quizResultStreak(s, i) {
  const ok = !!s.results[i]?.ok;
  let n = 0;
  for (let j = i; j >= 0 && s.results[j] && !!s.results[j].ok === ok; j--) n++;
  return n;
}

function quizMissNote(q, r) {
  if (!q.write) return `You picked ${q.options[r.chosen]}`;
  if (r.gaveUp) return "You asked to see it";
  if (r.hints) return "Written with a hint";
  return `Written with ${r.misses} misses`;
}

/** One row of the answer list: what was asked and the answer, plus, when it
 *  was missed, what you picked or how the drawing went. (Not struck through:
 *  a line through a kana can turn it into another one, も into モ.) */
function quizAnswerRowHtml(q, r, i) {
  const ok = !!r?.ok;
  let note = "";
  if (r && !ok) {
    note = q.write
      ? `<small>${escapeHtml(quizMissNote(q, r))}</small>`
      : `<small>You picked <span class="qz-ans-picked"${q.optLang ? ` lang="${q.optLang}"` : ""}>${escapeHtml(q.options[r.chosen])}</span></small>`;
  }
  return `<li class="qz-ans ${ok ? "is-ok" : "is-bad"}" id="qz-ans-${i}">
      <span class="qz-ans-mark">${icon(ok ? "check" : "x", 14, 3)}<span class="sr-only">${ok ? "Right" : "Wrong"}:</span></span>
      <span class="qz-ans-body"><span lang="ja">${escapeHtml(q.review)}</span>${note}</span>
    </li>`;
}

function renderQuizResults(s) {
  const total = s.questions.length;
  const { right } = quizTally(s);
  const pct = total ? Math.round((right / total) * 100) : 0;
  const rows = s.questions.map((q, i) => ({ q, r: s.results[i], i }));
  const missed = rows.filter((x) => !x.r?.ok);
  const headline = pct === 100 ? "Perfect round! 満点！" : pct >= 80 ? "Great work!" : pct >= 50 ? "Nice, keep going!" : "Good practice. Try the misses again.";
  /* A round short enough for a segment per question lists every answer, in
     order, to match the track; a long one lists only the misses. */
  const everyAnswer = total <= QUIZ_TRACK_MAX;
  const listed = everyAnswer ? rows : missed;
  const listHtml = listed.length
    ? `<h2 class="info-h">${everyAnswer ? "Your answers" : "To review"}</h2><ul class="qz-answers">${listed
        .map(({ q, r, i }) => quizAnswerRowHtml(q, r, i))
        .join("")}</ul>`
    : "";
  return `<div class="qz-results">
      <div class="qz-results-hero">
        <div class="qz-ring" style="--pct:${pct}"><div><strong>${right}/${total}</strong><span>${pct}%</span></div></div>
        ${yakiHtml({ pose: yakiScorePose(pct), height: 176 })}
      </div>
      <h1 class="qz-headline">${escapeHtml(headline)}</h1>
      <p class="page-sub">${escapeHtml(s.title)}</p>
      <div class="qz-results-track">${quizTrackHtml(s, true)}</div>
      <div class="qz-result-actions">
        ${missed.length ? `<button type="button" class="btn primary" data-action="quiz-retry-missed">${icon("replay", 16)} Retry ${missed.length} missed</button>` : ""}
        <button type="button" class="btn${missed.length ? "" : " primary"}" data-action="quiz-new">${icon("sparkles", 16)} New round</button>
        <a class="btn" href="#/quiz">All quizzes</a>
      </div>
      ${listHtml}
    </div>`;
}

function viewQuizSession(kind, groupId, listen) {
  const meta = QUIZ_KINDS[kind];
  if (!meta || (meta.needsTTS && !supportsTTS())) return viewNotFound("#/quiz");
  /* Without a voice, an audio-only link falls back to the written prompt. */
  const byEar = !!(listen && meta.write && supportsTTS());
  if (!state.quizSession || state.quizSession.routeKey !== quizRouteKey(kind, groupId, byEar)) startQuizSession(kind, groupId, null, byEar);
  const s = state.quizSession;
  const finished = s.i >= s.questions.length;
  const writing = !finished && !!s.questions[s.i]?.write;
  return {
    section: "quiz",
    title: s.title,
    html: `<div class="page quiz-page${writing ? " is-write" : ""}" id="quiz-root">${finished ? renderQuizResults(s) : renderQuizQuestion(s)}</div>`,
    mount(root) {
      const q = s.questions[s.i];
      if (!finished && q?.audio && !s.results[s.i]) window.setTimeout(() => speak(q.audio), 250);
      if (writing) mountQuizPad(root, s);
      if (!finished) scheduleQuizAdvance(s);
    },
    unmount() {
      clearTimeout(quizAdvanceTimer);
      closeQuizPad(s);
    },
    prefetch() {
      return s.questions.slice(s.i, s.i + 6).map((q) => q.audio || q.speakAfter).filter(Boolean);
    },
  };
}

function answerQuiz(optIndex) {
  const s = state.quizSession;
  if (!s || s.i >= s.questions.length || s.results[s.i]) return;
  const q = s.questions[s.i];
  if (q.write) return;
  settleQuizAnswer(s, q, { chosen: optIndex, ok: optIndex === q.answer });
}

/** A writing question is done: drawn to the end, or given up on ("Show me"). It's
 *  right when drawn without a hint and with few misses (writeMissAllowance). */
function answerWriteQuiz({ mistakes = 0, hints = 0, total = 0, gaveUp = false } = {}) {
  const s = state.quizSession;
  if (!s || s.i >= s.questions.length || s.results[s.i]) return;
  const q = s.questions[s.i];
  if (!q.write) return;
  const d = quizDraft(s);
  const misses = d.misses + mistakes;
  const hinted = d.hints + hints;
  const allowed = writeMissAllowance(total || strokesFor(q.write)?.length);
  const ok = !gaveUp && !hinted && misses <= allowed;
  /* A finished drawing counts as writing practice too (hints count as misses there). */
  if (!gaveUp) recordWriting(q.write, misses + hinted);
  settleQuizAnswer(s, q, { ok, misses, hints: hinted, gaveUp, allowed });
}

function settleQuizAnswer(s, q, result) {
  const ok = result.ok;
  s.results[s.i] = result;
  recordItem(q.key, ok);
  if (ok) {
    q.onCorrect?.();
    bumpToday();
    window.nativeHaptics?.();
  }
  /* Right answers move on by themselves (the view's mount() starts the timer);
     wrong ones wait for Next. A finished drawing stays up a little longer. */
  s.autoMs = ok ? (prefersReducedMotion() ? 700 : q.write ? 1400 : 1100) : 0;
  s.autoAt = ok ? Date.now() + s.autoMs : 0;
  saveState();
  rerenderView();
  if (q.speakAfter && supportsTTS()) speak(q.speakAfter);
  /* A wrong answer waits for Next: bring the answer, Yaki and Next into view. */
  if (!ok) {
    requestAnimationFrame(() => {
      document.getElementById("quiz-next")?.focus({ preventScroll: true });
      document.querySelector(".qz-feedback")?.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });
  }
}

function nextQuizQuestion() {
  clearTimeout(quizAdvanceTimer);
  const s = state.quizSession;
  if (!s || !s.results[s.i]) return;
  s.autoAt = 0;
  s.i += 1;
  /* The view's mount() plays the next listening prompt. */
  rerenderView();
  /* A new question starts at the top (a wrong answer may have scrolled down to Next). */
  scrollToInstant(0);
}

function retryMissedQuiz() {
  const s = state.quizSession;
  if (!s) return;
  const missed = s.questions.filter((_, i) => !s.results[i]?.ok).map((q) => {
    if (q.write) return { ...q };
    const opts = shuffled(q.options);
    return { ...q, options: opts, answer: opts.indexOf(q.options[q.answer]) };
  });
  startQuizSession(s.kind, s.groupId, shuffled(missed), s.listen);
  rerenderView();
}
