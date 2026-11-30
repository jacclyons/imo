/* Quiz hub (#/quiz) and quiz rounds (#/quiz/<kind>?g=<kanji group>).
 * Items you miss (or haven't seen) come up more often; see itemWeight(). */

const QUIZ_KINDS = {
  hiragana: { title: "Hiragana", jp: "ひらがな", glyph: "あ", desc: "Kana ⇄ romaji" },
  katakana: { title: "Katakana", jp: "カタカナ", glyph: "ア", desc: "Kana ⇄ romaji" },
  "kana-listen": { title: "Listening", jp: "ききとり", glyph: "♪", desc: "Hear a kana, pick it", needsTTS: true },
  "kanji-meaning": { title: "Kanji meanings", jp: "いみ", glyph: "字", desc: "Kanji ⇄ English" },
  "kanji-reading": { title: "Kanji readings", jp: "よみ", glyph: "読", desc: "How do you read the word?" },
  vocab: { title: "Vocabulary", jp: "ことば", glyph: "語", desc: "Words ⇄ English" },
  grammar: { title: "Grammar", jp: "ぶんぽう", glyph: "文", desc: "Fill in the blank" },
  mixed: { title: "Daily mix", jp: "ミックス", glyph: "✦", desc: "A bit of everything, weighted to your misses" },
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

function kanjiMeaningQuestion(k, pool) {
  const label = (x) => x.m.join(", ");
  const dis = pickDistractors(pool.length >= 4 ? pool : levelKanji(k.level), k, label, 3);
  const readings = [toKatakana(k.on.split(" ")[0] || ""), (k.kun.split(" ")[0] || "").replace(".", "")].filter(Boolean).join(" · ");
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

function buildQuizQuestions(kind, n, groupId) {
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
      const group = kanjiGroupById(groupId);
      /* Reading questions need an example word; a few N1 name kanji have none. */
      const pool = (group ? [...group.chars].map(kanjiByChar).filter(Boolean) : levelKanji()).filter(
        (k) => kind !== "kanji-reading" || k.ex.length
      );
      const picked = take(pool, Math.min(n, pool.length), (k) => `kanji:${k.k}`);
      /* A small set still fills a 10/20 round by repeating kanji; "all" asks each once. */
      while (Number.isFinite(n) && picked.length < n && pool.length) picked.push(pool[Math.floor(Math.random() * pool.length)]);
      return picked.map((k) => (kind === "kanji-reading" ? kanjiReadingQuestion(k) : kanjiMeaningQuestion(k, pool)));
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
      return shuffled(weakestItems(n, inCurrentLevel).map((it) => questionForKey(it.key)).filter(Boolean));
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

function quizRouteKey(kind, groupId) {
  return `${kind}|${groupId || ""}`;
}

function startQuizSession(kind, groupId, questions) {
  preloadYakiPoses();
  clearTimeout(quizAdvanceTimer);
  const meta = QUIZ_KINDS[kind];
  const group = kanjiGroupById(groupId);
  state.quizSession = {
    kind,
    groupId: groupId || "",
    routeKey: quizRouteKey(kind, groupId),
    title: group ? `${meta.title}: ${group.title}` : meta.title,
    questions: questions || buildQuizQuestions(kind, quizRoundSize(), groupId),
    i: 0,
    results: [],
  };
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
    .filter(([, m]) => !m.hidden && (!m.needsTTS || supportsTTS()))
    .map(([kind, m]) => {
      const s = quizKindStats(statFor[kind]);
      const statLine = s.n ? `${Math.round((s.c / s.n) * 100)}% right over ${s.n} answers` : "Not tried yet";
      return `<a class="quiz-tile${kind === "mixed" ? " is-primary" : ""}" href="#/quiz/${kind}">
        <span class="quiz-tile-glyph" lang="ja" aria-hidden="true">${escapeHtml(m.glyph)}</span>
        <span class="quiz-tile-body">
          <span class="quiz-tile-title">${escapeHtml(m.title)} <span lang="ja">${escapeHtml(m.jp)}</span></span>
          <span class="quiz-tile-desc">${escapeHtml(m.desc)}</span>
          <span class="quiz-tile-stat">${escapeHtml(statLine)}</span>
        </span>
      </a>`;
    })
    .join("");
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
      <div class="quiz-grid">${tiles}</div>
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
  } else if (q.sentence) {
    prompt = `<p class="jp-sentence qz-sentence" lang="ja">${jpHtml(q.sentence, { furigana: state.showFurigana, fill: answered ? q.fillAnswer : null })}</p>`;
  } else {
    prompt = `<div class="qz-main${q.mainHuge ? " is-huge" : ""}${q.mainLang ? "" : " is-latin"}"${q.mainLang ? ` lang="${q.mainLang}"` : ""}>${escapeHtml(q.main)}</div>`;
  }
  const opts = q.options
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
  const feedback = answered
    ? `<div class="qz-feedback ${res.ok ? "is-ok" : "is-bad"}">
        ${yakiHtml({ pose: yakiAnswerPose(res.ok, quizResultStreak(s, s.i)), height: 136, className: "qz-yaki" })}
        <div class="qz-feedback-text" role="status">
          <strong>${res.ok ? "Correct!" : `Answer: ${escapeHtml(q.options[q.answer])}`}</strong>
          ${!res.ok && q.explain ? `<span>${q.explainHtml || escapeHtml(q.explain)}</span>` : ""}
          ${auto ? `<span class="sr-only">Next question coming up.</span>` : ""}
        </div>
        <div class="qz-next-row"><button type="button" class="btn primary${auto ? " is-auto" : ""}" data-action="quiz-next" id="quiz-next"${autoStyle}>${s.i + 1 >= s.questions.length ? "See results" : "Next"} ${icon("arrowRight", 16)}</button></div>
      </div>`
    : "";
  const right = s.results.filter((r) => r && r.ok).length;
  return `<div class="qz-top">
      <a class="back-link" href="#/quiz">${icon("x", 18)}<span>End</span></a>
      <div class="qz-progress">
        <span class="qz-count">${s.i + 1} / ${s.questions.length}</span>
        ${progressBarHtml(s.i, s.questions.length, "Round progress")}
      </div>
      <span class="qz-score" aria-label="${right} right">${icon("check", 14, 3)} ${right}</span>
    </div>
    <div class="qz-card">
      <p class="qz-label">${escapeHtml(q.label)}</p>
      ${prompt}
      ${q.sub ? `<p class="qz-sub">${escapeHtml(q.sub)}</p>` : ""}
    </div>
    <div class="qz-opts">${opts}</div>
    ${feedback}`;
}

/** How many answers in a row, ending at question i, went the same way as it did. */
function quizResultStreak(s, i) {
  const ok = !!s.results[i]?.ok;
  let n = 0;
  for (let j = i; j >= 0 && s.results[j] && !!s.results[j].ok === ok; j--) n++;
  return n;
}

function renderQuizResults(s) {
  const total = s.questions.length;
  const right = s.results.filter((r) => r && r.ok).length;
  const pct = total ? Math.round((right / total) * 100) : 0;
  const missed = s.questions.map((q, i) => ({ q, r: s.results[i] })).filter((x) => !x.r?.ok);
  const headline = pct === 100 ? "Perfect round! 満点！" : pct >= 80 ? "Great work!" : pct >= 50 ? "Nice, keep going!" : "Good practice. Try the misses again.";
  const missedHtml = missed.length
    ? `<h2 class="info-h">To review</h2><ul class="qz-missed">${missed
        .map(({ q, r }) => `<li><span lang="ja">${escapeHtml(q.review)}</span>${r ? `<small>You picked ${escapeHtml(q.options[r.chosen])}</small>` : ""}</li>`)
        .join("")}</ul>`
    : "";
  return `<div class="qz-results">
      <div class="qz-results-hero">
        <div class="qz-ring" style="--pct:${pct}"><div><strong>${right}/${total}</strong><span>${pct}%</span></div></div>
        ${yakiHtml({ pose: yakiScorePose(pct), height: 176 })}
      </div>
      <h1 class="qz-headline">${escapeHtml(headline)}</h1>
      <p class="page-sub">${escapeHtml(s.title)}</p>
      <div class="qz-result-actions">
        ${missed.length ? `<button type="button" class="btn primary" data-action="quiz-retry-missed">${icon("replay", 16)} Retry ${missed.length} missed</button>` : ""}
        <button type="button" class="btn${missed.length ? "" : " primary"}" data-action="quiz-new">${icon("sparkles", 16)} New round</button>
        <a class="btn" href="#/quiz">All quizzes</a>
      </div>
      ${missedHtml}
    </div>`;
}

function viewQuizSession(kind, groupId) {
  const meta = QUIZ_KINDS[kind];
  if (!meta || (meta.needsTTS && !supportsTTS())) return viewNotFound("#/quiz");
  if (!state.quizSession || state.quizSession.routeKey !== quizRouteKey(kind, groupId)) startQuizSession(kind, groupId);
  const s = state.quizSession;
  const finished = s.i >= s.questions.length;
  return {
    section: "quiz",
    title: s.title,
    html: `<div class="page quiz-page" id="quiz-root">${finished ? renderQuizResults(s) : renderQuizQuestion(s)}</div>`,
    mount() {
      const q = s.questions[s.i];
      if (!finished && q?.audio && !s.results[s.i]) window.setTimeout(() => speak(q.audio), 250);
      if (!finished) scheduleQuizAdvance(s);
    },
    unmount() {
      clearTimeout(quizAdvanceTimer);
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
  const ok = optIndex === q.answer;
  s.results[s.i] = { chosen: optIndex, ok };
  recordItem(q.key, ok);
  if (ok) {
    q.onCorrect?.();
    bumpToday();
    window.nativeHaptics?.();
  }
  /* Right answers move on by themselves (the view's mount() starts the timer);
     wrong ones wait for Next. */
  s.autoMs = ok ? (prefersReducedMotion() ? 700 : 1100) : 0;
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
    const opts = shuffled(q.options);
    return { ...q, options: opts, answer: opts.indexOf(q.options[q.answer]) };
  });
  startQuizSession(s.kind, s.groupId, shuffled(missed));
  rerenderView();
}
