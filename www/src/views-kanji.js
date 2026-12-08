/* Kanji section index: the current level's kanji in study sets. Character pages: views-study.js. */

function kanjiLearnedCount(chars) {
  return [...chars].filter((c) => isCharLearned("kanji", c)).length;
}

function viewKanji() {
  const level = state.jlptLevel;
  const kanji = levelKanji();
  const all = kanji.map((k) => k.k).join("");
  const learned = kanjiLearnedCount(all);
  const next = kanji.find((k) => !isCharLearned("kanji", k.k)) || kanji[0];
  if (!next) {
    return { section: "kanji", title: "Kanji", html: `<div class="page"><div class="empty-state">No kanji for ${escapeHtml(level)} yet.</div></div>` };
  }
  const groups = levelKanjiGroups().map((g) => {
    const done = kanjiLearnedCount(g.chars);
    const tiles = [...g.chars]
      .map((c) => {
        const k = kanjiByChar(c);
        const isL = isCharLearned("kanji", c);
        const w = writingStats(c);
        return `<a class="kanji-tile${isL ? " is-learned" : ""}${w ? " is-written" : ""}" href="#/kanji/${encodeURIComponent(c)}" aria-label="${escapeHtml(c)}: ${escapeHtml(k.m[0])}${isL ? ", learned" : ""}">
          <span class="kt-char" lang="ja">${escapeHtml(c)}</span>
          <span class="kt-mean">${escapeHtml(k.m[0])}</span>
          ${isL ? `<span class="kt-check" aria-hidden="true">${icon("check", 12, 3)}</span>` : ""}
        </a>`;
      })
      .join("");
    return `<section class="kanji-group" aria-labelledby="kg-${g.id}">
      <header class="kanji-group-head">
        <h2 id="kg-${g.id}">${escapeHtml(g.title)} <span class="kg-jp" lang="ja">${escapeHtml(g.jp)}</span></h2>
        <span class="kg-count">${done} / ${g.chars.length}</span>
        <a class="chip" href="#/quiz/kanji-meaning?g=${encodeURIComponent(g.id)}">${icon("target", 14)}<span>Quiz</span></a>
        <a class="chip" href="${escapeHtml(writeQuizHref("write-kanji", g.id))}">${icon("pencil", 14)}<span>Write</span></a>
      </header>
      <div class="kanji-grid">${tiles}</div>
    </section>`;
  }).join("");
  return {
    section: "kanji",
    title: "Kanji",
    html: `<div class="page kanji-page">
      ${pageHeadHtml({
        title: "Kanji",
        jp: "かんじ",
        sub: `${learned} of ${kanji.length} JLPT ${escapeHtml(level)} kanji learned. A kanji counts once you write it with at most one miss.`,
      })}
      ${learned ? progressBarHtml(learned, kanji.length, "Kanji learned") : ""}
      ${reviewStripHtml("kanji")}
      <div class="action-row">
        <a class="action-card is-primary" href="#/kanji/${encodeURIComponent(next.k)}">
          <span class="action-ico action-glyph" lang="ja">${escapeHtml(next.k)}</span>
          <span class="action-text"><strong>Practice next</strong><span>${escapeHtml(next.m[0])}: watch, trace, write</span></span>
        </a>
        <a class="action-card" href="#/quiz/kanji-meaning">
          <span class="action-ico">${icon("target", 22)}</span>
          <span class="action-text"><strong>Meanings quiz</strong><span>Kanji ⇄ English</span></span>
        </a>
        <a class="action-card" href="#/quiz/kanji-reading">
          <span class="action-ico">${icon("book", 22)}</span>
          <span class="action-text"><strong>Readings quiz</strong><span>Read the example words</span></span>
        </a>
        <a class="action-card" href="${escapeHtml(writeQuizHref("write-kanji"))}">
          <span class="action-ico">${icon("pencil", 22)}</span>
          <span class="action-text"><strong>Writing quiz</strong><span>${writeListenOn() ? "Hear a word, write its kanji" : "See the meaning, write it"}</span></span>
        </a>
      </div>
      ${groups}
    </div>`,
  };
}
