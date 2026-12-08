/* Kana section: charts (basic, dakuten, combinations), romaji typing drill.
 * Character pages live in views-study.js. */

const KANA_STATUS_CHECK = icon("check", 16);
const KANA_STATUS_X = icon("x", 16);

function kanaScriptName(script) {
  return script === "kata" ? "Katakana" : "Hiragana";
}

function renderKanaTable(name, script) {
  const t = kanaTable(name, script);
  const openable = name !== "yoon";
  const head =
    `<thead><tr><th class="kana-corner" scope="col"></th>` +
    t.colLabels.map((c) => `<th scope="col">${escapeHtml(c)}</th>`).join("") +
    `</tr></thead>`;
  const rows = [];
  for (let ri = 0; ri < t.rowLabels.length; ri++) {
    const cells = t.cols.map((col) => {
      const pair = col[ri];
      if (!pair) return `<td class="kana-empty" aria-hidden="true"></td>`;
      const [jp, roma] = pair;
      const learned = openable && isCharLearned("kana", jp);
      const label = escapeHtml(jp) + (state.showRomaji ? `, ${escapeHtml(roma)}` : "") + (learned ? ", learned" : "");
      const action = openable
        ? `data-action="open-char" data-kind="kana" data-char="${escapeHtml(jp)}"`
        : `data-action="speak" data-text="${escapeHtml(jp)}"`;
      const romaHtml = state.showRomaji ? `<span class="kana-roma">${escapeHtml(roma)}</span>` : "";
      return `<td class="kana-cell${learned ? " is-learned" : ""}"><button type="button" class="kana-char${name === "yoon" ? " kana-char-wide" : ""}" ${action} aria-label="${label}" lang="ja">${escapeHtml(jp)}</button>${romaHtml}</td>`;
    });
    rows.push(`<tr><th scope="row" class="kana-row-label">${escapeHtml(t.rowLabels[ri])}</th>${cells.join("")}</tr>`);
  }
  const extra = t.extra
    .map(([jp, roma]) => {
      const learned = isCharLearned("kana", jp);
      return `<div class="kana-n-row${learned ? " is-learned" : ""}"><span class="kana-n-label">${escapeHtml(roma)}</span><button type="button" class="kana-n-char" data-action="open-char" data-kind="kana" data-char="${escapeHtml(jp)}" aria-label="${escapeHtml(jp)}, ${escapeHtml(roma)}" lang="ja">${escapeHtml(jp)}</button>${state.showRomaji ? `<span class="kana-roma">${escapeHtml(roma)}</span>` : ""}</div>`;
    })
    .join("");
  const hint = name === "yoon" ? `<p class="kana-chart-note">Tap to hear. Small ゃ ゅ ょ follow a kana that ends in -i.</p>` : "";
  return `<section class="kana-chart-block kana-chart-${name}" aria-labelledby="kana-title-${name}">
    <h2 class="kana-chart-title" id="kana-title-${name}">${escapeHtml(KANA_GROUP_LABELS[name])}</h2>
    <div class="kana-chart-scroll"><table class="kana-chart">${head}<tbody>${rows.join("")}</tbody></table></div>
    ${extra}${hint}
  </section>`;
}

function viewKana() {
  const script = state.kanaScript;
  const items = kanaItems(script, ["basic", "dakuten"]);
  const learned = items.filter((it) => isCharLearned("kana", it.jp)).length;
  const next = items.find((it) => !isCharLearned("kana", it.jp)) || items[0];
  const seg = segmentedHtml(
    "kana-script",
    [
      { value: "hira", label: "Hiragana" },
      { value: "kata", label: "Katakana" },
    ],
    script,
    "Script"
  );
  const quizKind = script === "kata" ? "katakana" : "hiragana";
  const listen = supportsTTS()
    ? `<a class="action-card" href="#/quiz/kana-listen">
        <span class="action-ico">${icon("headphones", 22)}</span>
        <span class="action-text"><strong>Listening</strong><span>Hear it, pick the kana</span></span>
      </a>`
    : "";
  return {
    section: "kana",
    title: "Kana",
    html: `<div class="page kana-page">
      ${pageHeadHtml({
        title: "Kana",
        jp: script === "kata" ? "カタカナ" : "ひらがな",
        sub: `${learned} of ${items.length} ${kanaScriptName(script).toLowerCase()} learned`,
        actions: seg,
      })}
      ${learned ? progressBarHtml(learned, items.length, `${kanaScriptName(script)} learned`) : ""}
      ${reviewStripHtml(script)}
      <div class="action-row">
        <a class="action-card is-primary" href="#/kana/${encodeURIComponent(next.jp)}">
          <span class="action-ico action-glyph" lang="ja">${escapeHtml(next.jp)}</span>
          <span class="action-text"><strong>Practice writing</strong><span>Stroke order, from ${escapeHtml(next.jp)}</span></span>
        </a>
        <a class="action-card" href="#/kana/drill">
          <span class="action-ico">${icon("keyboard", 22)}</span>
          <span class="action-text"><strong>Typing drill</strong><span>See it, type the romaji</span></span>
        </a>
        <a class="action-card" href="#/quiz/${quizKind}">
          <span class="action-ico">${icon("target", 22)}</span>
          <span class="action-text"><strong>Quiz</strong><span>Multiple choice, ${quizLengthLabel("every kana")}</span></span>
        </a>
        <a class="action-card" href="${escapeHtml(writeQuizHref(`write-${quizKind}`))}">
          <span class="action-ico">${icon("pencil", 22)}</span>
          <span class="action-text"><strong>Writing quiz</strong><span>${writeListenOn() ? "Hear it, write it" : "See the romaji, write it"}</span></span>
        </a>
        ${listen}
      </div>
      <div class="kana-toolbar">
        ${toggleChipHtml("toggle-romaji", state.showRomaji, "Romaji on", "Romaji off", "type")}
        <span class="kana-toolbar-hint">Tap a kana to see its stroke order and practice writing it.</span>
      </div>
      <div class="kana-chart-wrap">
        ${renderKanaTable("basic", script)}
        ${renderKanaTable("dakuten", script)}
        ${renderKanaTable("yoon", script)}
      </div>
    </div>`,
    prefetch() {
      return kanaItems(script, ["basic", "dakuten", "yoon"]).map((it) => it.jp);
    },
  };
}

/* ---------- Typing drill ---------- */

let kanaLearnAdvanceTimer = null;

function clearKanaLearnAdvanceTimer() {
  if (kanaLearnAdvanceTimer != null) {
    clearTimeout(kanaLearnAdvanceTimer);
    kanaLearnAdvanceTimer = null;
  }
}

function beginKanaLearn() {
  clearKanaLearnAdvanceTimer();
  preloadYakiPoses();
  state.kanaLearn = {
    script: state.kanaScript,
    deck: shuffled(kanaItems(state.kanaScript, ["basic"])),
    idx: 0,
    correct: 0,
    missed: 0,
    feedbackFlash: null,
    echoInputCapture: undefined,
  };
}

function focusKanaInput() {
  requestAnimationFrame(() => document.getElementById("kana-learn-input")?.focus({ preventScroll: true }));
}

function finalizeKanaLearnFeedbackAdvance() {
  const s = state.kanaLearn;
  kanaLearnAdvanceTimer = null;
  if (!s) return;
  s.feedbackFlash = null;
  s.echoInputCapture = undefined;
  s.idx += 1;
  rerenderView();
  focusKanaInput();
}

function submitKanaLearnAttempt() {
  const s = state.kanaLearn;
  if (!s || s.feedbackFlash) return;
  const cur = s.deck[s.idx];
  if (!cur) return;
  const raw = document.getElementById("kana-learn-input")?.value ?? "";
  if (!raw.trim()) return;
  const ok = romajiMatchesExpected(cur.roma, raw);
  recordItem(`kana:${cur.jp}`, ok);
  if (ok) {
    s.correct += 1;
    s.feedbackFlash = "ok";
    bumpToday();
    window.nativeHaptics?.();
  } else {
    s.missed += 1;
    s.feedbackFlash = "bad";
  }
  s.echoInputCapture = raw;
  rerenderView();
  clearKanaLearnAdvanceTimer();
  const fast = prefersReducedMotion();
  const delay = ok ? (fast ? 160 : 380) : (fast ? 700 : 1100);
  kanaLearnAdvanceTimer = setTimeout(finalizeKanaLearnFeedbackAdvance, delay);
}

function renderKanaLearnShell() {
  const s = state.kanaLearn;
  const deckLen = s.deck.length;
  if (s.idx >= deckLen) {
    const totalAttempts = s.correct + s.missed;
    const pct = totalAttempts ? Math.round((s.correct / totalAttempts) * 100) : 0;
    return `<div class="kana-learn-complete">
        ${yakiHtml({ pose: yakiScorePose(pct), height: 150 })}
        <p class="kana-learn-complete-title">All done!</p>
        <p class="kana-learn-stats">Correct <strong>${s.correct}</strong> · Missed <strong>${s.missed}</strong>${totalAttempts ? ` · ${pct}%` : ""}</p>
        <p class="kana-learn-hint-sub">${deckLen} ${kanaScriptName(s.script).toLowerCase()} in this deck.</p>
        <div class="kana-learn-complete-actions">
          <button type="button" class="btn primary" data-action="kana-drill-again">Try again</button>
          <a class="btn" href="#/kana">Back to charts</a>
        </div>
      </div>`;
  }
  const cur = s.deck[s.idx];
  const flash = s.feedbackFlash;
  const ringClass = flash === "ok" ? " kana-learn-ring--ok" : flash === "bad" ? " kana-learn-ring--bad" : "";
  const statusHtml =
    flash === "ok"
      ? `<div class="kana-learn-status kana-learn-status--ok" role="status">${KANA_STATUS_CHECK} Correct</div>`
      : flash === "bad"
      ? `<div class="kana-learn-status kana-learn-status--bad" role="alert">${KANA_STATUS_X} It's <strong>${escapeHtml(cur.roma)}</strong></div>`
      : `<div class="kana-learn-status-slot" aria-hidden="true"></div>`;
  const dis = flash ? " disabled" : "";
  return `<div class="kana-learn-drill-inner">
      <div class="kana-learn-meta">
        <span class="kana-learn-progress-num">${s.idx + 1} / ${deckLen}</span>
        <span class="kana-learn-score-mini">${s.correct} correct · ${s.missed} missed</span>
      </div>
      ${progressBarHtml(s.idx, deckLen, "Drill progress")}
      <form class="kana-learn-form${flash ? " kana-learn-form--frozen" : ""}" id="kana-learn-form" action="#" autocomplete="off">
        <label class="kana-learn-label" for="kana-learn-input">Type the romaji for</label>
        <div class="kana-learn-ring${ringClass}">
          ${statusHtml}
          <div class="kana-learn-char" aria-hidden="true" lang="ja">${escapeHtml(cur.jp)}</div>
        </div>
        <input id="kana-learn-input" class="kana-learn-input" type="text" inputmode="latin" spellcheck="false"
          autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Romaji for ${escapeHtml(cur.jp)}"
          placeholder="romaji" value="${flash ? escapeHtml(String(s.echoInputCapture ?? "")) : ""}"${dis} />
        <div class="kana-learn-footer">
          <button type="submit" class="btn primary" id="kana-learn-submit"${dis}>Check</button>
          ${supportsTTS() ? `<button type="button" class="btn" data-action="speak" data-text="${escapeHtml(cur.jp)}">${icon("speaker", 16)} Hear it</button>` : ""}
        </div>
      </form>
    </div>`;
}

function viewKanaDrill() {
  if (!state.kanaLearn || state.kanaLearn.script !== state.kanaScript) beginKanaLearn();
  const s = state.kanaLearn;
  return {
    section: "kana",
    title: "Typing drill",
    html: `<div class="page drill-page">
      ${pageHeadHtml({
        title: "Typing drill",
        jp: s.script === "kata" ? "カタカナ" : "ひらがな",
        sub: `Type the romaji for each ${kanaScriptName(s.script).toLowerCase()} character.`,
        back: { href: "#/kana", label: "Kana" },
      })}
      <div class="kana-learn-section">${renderKanaLearnShell()}</div>
    </div>`,
    mount() {
      focusKanaInput();
    },
    unmount() {
      clearKanaLearnAdvanceTimer();
    },
    prefetch() {
      return s.deck.slice(s.idx, s.idx + 14).map((it) => it.jp);
    },
  };
}
