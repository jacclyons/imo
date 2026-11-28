/* Kanji section index: N5 kanji in study sets. Character pages: views-study.js. */

function kanjiLearnedCount(chars) {
  return [...chars].filter((c) => isCharLearned("kanji", c)).length;
}

function viewKanji() {
  const all = KANJI_N5.map((k) => k.k).join("");
  const learned = kanjiLearnedCount(all);
  const next = KANJI_N5.find((k) => !isCharLearned("kanji", k.k)) || KANJI_N5[0];
  const groups = KANJI_GROUPS.map((g) => {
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
        sub: `${learned} of ${KANJI_N5.length} JLPT N5 kanji learned. A kanji counts once you write it with at most one miss.`,
      })}
      ${progressBarHtml(learned, KANJI_N5.length, "Kanji learned")}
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
      </div>
      ${groups}
    </div>`,
  };
}
