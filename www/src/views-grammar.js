/* Grammar section: the current level's lesson list + lesson pages with practice.
 * Lessons with a `unit` field are listed under unit headings. */

function viewGrammarList() {
  const level = state.jlptLevel;
  const lessons = levelGrammar();
  const done = lessons.filter((g) => isGrammarDone(g.id)).length;
  const card = (g, i) => {
    const isDone = isGrammarDone(g.id);
    return `<a class="gram-card${isDone ? " is-done" : ""}" href="#/grammar/${g.id}">
      <span class="gram-num">${isDone ? icon("check", 16, 3) : i + 1}</span>
      <span class="gram-card-body">
        <span class="gram-card-title" lang="ja">${gramTitleHtml(g)}</span>
        <span class="gram-card-meaning">${gramMeaningHtml(g)}</span>
      </span>
      ${icon("right", 18)}
    </a>`;
  };
  let cards;
  if (lessons.some((g) => g.unit)) {
    const units = [];
    lessons.forEach((g, i) => {
      const name = g.unit || "More";
      let u = units[units.length - 1];
      if (!u || u.name !== name) units.push((u = { name, items: [] }));
      u.items.push(card(g, i));
    });
    cards = units
      .map((u) => `<h2 class="gram-unit info-h">${escapeHtml(u.name)}</h2><div class="gram-list">${u.items.join("")}</div>`)
      .join("");
  } else {
    cards = `<div class="gram-list">${lessons.map(card).join("")}</div>`;
  }
  return {
    section: "grammar",
    title: "Grammar",
    html: `<div class="page grammar-page">
      ${pageHeadHtml({
        title: "Grammar",
        jp: "ぶんぽう",
        sub: `${done} of ${lessons.length} JLPT ${escapeHtml(level)} lessons done. Each lesson ends with a short check.`,
        actions: `<a class="btn" href="#/quiz/grammar">${icon("target", 16)} Grammar quiz</a>`,
      })}
      ${done ? progressBarHtml(done, lessons.length, "Grammar lessons done") : ""}
      ${cards}
    </div>`,
  };
}

function grammarPracticeState(lesson) {
  if (!state.grammarPractice || state.grammarPractice.id !== lesson.id) {
    state.grammarPractice = {
      id: lesson.id,
      answers: {},
      order: lesson.practice.map((p) => shuffled(p.opts.map((_, i) => i))),
    };
  }
  return state.grammarPractice;
}

function renderGrammarPractice(lesson) {
  preloadYakiPoses();
  const ps = grammarPracticeState(lesson);
  const items = lesson.practice
    .map((p, qi) => {
      const chosen = ps.answers[qi];
      const answered = chosen !== undefined;
      const fill = answered ? p.opts[p.a] : null;
      const opts = ps.order[qi]
        .map((oi) => {
          let cls = "";
          if (answered) {
            if (oi === p.a) cls = " correct";
            else if (oi === chosen) cls = " wrong";
          }
          return `<button type="button" class="gp-opt${cls}" data-action="gram-answer" data-q="${qi}" data-o="${oi}"${answered ? " disabled" : ""} lang="ja">${escapeHtml(p.opts[oi])}</button>`;
        })
        .join("");
      const feedback = answered
        ? `<div class="gp-feedback ${chosen === p.a ? "is-ok" : "is-bad"}">
            <strong>${chosen === p.a ? "Correct!" : `It's ${escapeHtml(p.opts[p.a])}.`}</strong>
            <span>${escapeHtml(p.en)}</span>
            ${p.why ? `<span class="gp-why">${escapeHtml(p.why)}</span>` : ""}
            ${state.showRomaji ? `<span class="gp-roma">${escapeHtml(jpRomaji(p.q, p.opts[p.a]))}</span>` : ""}
          </div>`
        : "";
      return `<li class="gp-item${answered ? " is-answered" : ""}">
        <div class="gp-q">
          <span class="gp-n">${qi + 1}</span>
          <p class="jp-sentence" lang="ja">${jpHtml(p.q, { furigana: state.showFurigana, fill })}</p>
          ${answered ? speakBtnHtml(jpPlain(p.q, p.opts[p.a]), false) : ""}
        </div>
        ${answered ? "" : `<p class="gp-en">${escapeHtml(p.en)}</p>`}
        <div class="gp-opts">${opts}</div>
        ${feedback}
      </li>`;
    })
    .join("");
  const total = lesson.practice.length;
  const answeredCount = Object.keys(ps.answers).length;
  const right = lesson.practice.filter((p, i) => ps.answers[i] === p.a).length;
  const finished = answeredCount === total;
  const list = levelGrammar(lesson.level);
  const nextLesson = list[list.indexOf(lesson) + 1];
  const summary = finished
    ? `<div class="gp-summary ${right === total ? "is-ok" : ""}">
        ${yakiHtml({ pose: yakiScorePose(total ? (right / total) * 100 : 0), height: 96, className: "gp-yaki" })}
        <p><strong>${right} / ${total}</strong> ${right === total ? "Lesson complete! 🎉" : "Lesson marked done. Retry to get them all."}</p>
        <div class="gp-summary-actions">
          <button type="button" class="btn" data-action="gram-retry">${icon("replay", 16)} Retry</button>
          ${nextLesson ? `<a class="btn primary" href="#/grammar/${nextLesson.id}">Next lesson ${icon("arrowRight", 16)}</a>` : `<a class="btn primary" href="#/quiz/grammar">Grammar quiz ${icon("arrowRight", 16)}</a>`}
        </div>
      </div>`
    : "";
  return `<ol class="gp-list">${items}</ol>${summary}`;
}

function viewGrammarLesson(id) {
  const lesson = grammarById(id);
  if (!lesson) return viewNotFound("#/grammar");
  const list = levelGrammar(lesson.level);
  const idx = list.indexOf(lesson);
  const prev = list[idx - 1];
  const next = list[idx + 1];
  const patterns = lesson.pattern.map((p) => `<div class="gram-pattern" lang="ja">${abHtml(p)}</div>`).join("");
  const notes = lesson.notes.map((n) => `<li>${abHtml(n)}</li>`).join("");
  const examples = lesson.examples
    .map(
      (ex) => `<li class="gram-ex">
        <div class="gram-ex-main">
          <p class="jp-sentence" lang="ja">${jpHtml(ex.jp, { furigana: state.showFurigana })}</p>
          ${state.showRomaji ? `<p class="gram-ex-roma">${escapeHtml(jpRomaji(ex.jp))}</p>` : ""}
          <p class="gram-ex-en">${escapeHtml(ex.en)}</p>
        </div>
        ${speakBtnHtml(jpPlain(ex.jp), false, `Play: ${ex.en}`)}
      </li>`
    )
    .join("");
  const toggles = [
    toggleChipHtml("toggle-furigana", state.showFurigana, "Furigana on", "Furigana off", "eye"),
    toggleChipHtml("toggle-romaji", state.showRomaji, "Romaji on", "Romaji off", "type"),
  ].join("");
  return {
    section: "grammar",
    title: lesson.title,
    html: `<div class="page lesson-page">
      ${pageHeadHtml({
        title: lesson.title,
        titleHtml: `<span lang="ja">${gramTitleHtml(lesson)}</span>`,
        sub: `${lesson.level === state.jlptLevel ? "" : `${escapeHtml(lesson.level)} · `}Lesson ${idx + 1} of ${list.length} · ${gramMeaningHtml(lesson)}${isGrammarDone(lesson.id) ? ` · <span class="done-tag">${icon("check", 12, 3)} Done</span>` : ""}`,
        back: { href: "#/grammar", label: "Grammar" },
        actions: toggles,
      })}
      <div class="lesson-grid">
        <section class="lesson-card lesson-explain">
          <h2 class="info-h">Pattern</h2>
          ${patterns}
          <ul class="gram-notes">${notes}</ul>
        </section>
        <section class="lesson-card">
          <h2 class="info-h">Examples</h2>
          <ul class="gram-ex-list">${examples}</ul>
        </section>
      </div>
      <section class="lesson-card lesson-practice">
        <h2 class="info-h">Check yourself</h2>
        <div id="gram-practice">${renderGrammarPractice(lesson)}</div>
      </section>
      <nav class="lesson-nav" aria-label="Lessons">
        ${prev ? `<a class="btn" href="#/grammar/${prev.id}">${icon("left", 16)} <span lang="ja">${gramTitleHtml(prev)}</span></a>` : "<span></span>"}
        ${next ? `<a class="btn" href="#/grammar/${next.id}"><span lang="ja">${gramTitleHtml(next)}</span> ${icon("right", 16)}</a>` : ""}
      </nav>
    </div>`,
    prefetch() {
      return lesson.examples.map((ex) => jpPlain(ex.jp));
    },
  };
}

function answerGrammarPractice(qi, oi) {
  const id = state.grammarPractice?.id;
  const lesson = id && grammarById(id);
  if (!lesson) return;
  const ps = state.grammarPractice;
  if (ps.answers[qi] !== undefined) return;
  ps.answers[qi] = oi;
  const p = lesson.practice[qi];
  const ok = oi === p.a;
  recordItem(`gram:${lesson.id}:${qi}`, ok);
  if (ok) {
    bumpToday();
    window.nativeHaptics?.();
  }
  if (Object.keys(ps.answers).length === lesson.practice.length) markGrammarDone(lesson.id);
  saveState();
  const box = document.getElementById("gram-practice");
  if (box) box.innerHTML = renderGrammarPractice(lesson);
  if (ok && supportsTTS()) speak(jpPlain(p.q, p.opts[p.a]));
}
