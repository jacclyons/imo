/* Settings sheet (<dialog id="settings">): your name, appearance (theme,
 * navigation style, dock size), study preferences, keyboard shortcuts and
 * the data credits (Legal). Also the level picker (<dialog id="level-pick">).
 * Changes apply immediately; page content that depends on them re-renders
 * when the sheet closes (see closeSettingsCleanup in app.js). */

let settingsDirty = false;

const SETTINGS_SHORTCUTS = [
  ["1–6", "Home, Kana, Kanji, Vocabulary, Grammar, Quiz"],
  ["← →", "Writing: previous / next character"],
  ["R", "Writing: show stroke order"],
  ["H", "Writing: hint"],
  ["C", "Writing: start over"],
  ["S", "Writing: hear the character"],
  ["A–D", "Quiz: pick an answer (1–4 too)"],
  ["Enter", "Quiz: next question"],
  ["Esc", "Quiz: end the round"],
  ["/", "Vocabulary: search"],
  ["Space", "Vocabulary: flip the focused card"],
];

function settingsSwitchHtml(key, label, desc) {
  const on = !!state[key];
  return `<button type="button" class="set-row set-switch" role="switch" aria-checked="${on}" data-action="set-switch" data-key="${key}">
    <span class="set-row-text"><span class="set-row-label">${escapeHtml(label)}</span>${desc ? `<span class="set-row-desc">${escapeHtml(desc)}</span>` : ""}</span>
    <span class="switch${on ? " on" : ""}" aria-hidden="true"><span></span></span>
  </button>`;
}

function settingsBodyHtml() {
  const p = state.profile;
  const themeSeg = segmentedHtml(
    "set-theme",
    [
      { value: "light", label: "Light", icon: "sun" },
      { value: "dark", label: "Dark", icon: "moon" },
      { value: "auto", label: "Auto" },
    ],
    state.themeMode,
    "Theme"
  );
  const navSeg = segmentedHtml(
    "set-nav",
    [
      { value: "sidebar", label: "Sidebar" },
      { value: "dock", label: "Dock" },
    ],
    state.navStyle,
    "Navigation"
  );
  const dockSeg = segmentedHtml(
    "set-dock",
    [
      { value: "s", label: "S" },
      { value: "m", label: "M" },
      { value: "l", label: "L" },
    ],
    state.dockSize,
    "Dock size"
  );
  const quizSeg = segmentedHtml(
    "set-quiz",
    [
      { value: "10", label: "10" },
      { value: "20", label: "20" },
      { value: "all", label: "All" },
    ],
    String(state.quizLength),
    "Questions per quiz"
  );
  const keys = SETTINGS_SHORTCUTS.map(
    ([k, d]) => `<li><kbd class="shortcut-kbd wide">${escapeHtml(k)}</kbd><span>${escapeHtml(d)}</span></li>`
  ).join("");
  return `<form method="dialog" class="set-sheet">
    <header class="set-head">
      <h2 id="settings-title">Settings <span lang="ja">せってい</span></h2>
      <button class="icon-btn" value="close" aria-label="Close settings">${icon("x", 18)}</button>
    </header>

    <section class="set-group" aria-label="You">
      <h3 class="info-h">You</h3>
      <div class="profile-fields">
        <label class="profile-field">
          <span>Your name</span>
          <input type="text" maxlength="24" autocomplete="given-name" autocapitalize="words" spellcheck="false" data-profile="name" value="${escapeHtml(p.name)}" placeholder="Jack">
        </label>
        <label class="profile-field">
          <span>In Japanese <small>optional</small></span>
          <input type="text" maxlength="24" lang="ja" spellcheck="false" data-profile="nameJa" value="${escapeHtml(p.nameJa)}" placeholder="ジャック">
        </label>
      </div>
    </section>

    ${accountSettingsHtml()}

    <section class="set-group" aria-label="Appearance">
      <h3 class="info-h">Appearance</h3>
      <div class="set-row"><span class="set-row-text"><span class="set-row-label">Theme</span><span class="set-row-desc">Auto follows your device</span></span>${themeSeg}</div>
      <div class="set-row set-wide-only"><span class="set-row-text"><span class="set-row-label">Navigation</span><span class="set-row-desc">On iPad and bigger screens</span></span>${navSeg}</div>
      ${state.navStyle === "dock" ? `<div class="set-row set-wide-only"><span class="set-row-label">Dock size</span>${dockSeg}</div>` : ""}
    </section>

    <section class="set-group" aria-label="Home page">
      <h3 class="info-h">Home page</h3>
      <button type="button" class="set-row set-link" data-action="home-customize">
        <span class="set-row-text"><span class="set-row-label">Customize home</span><span class="set-row-desc">Pick and order your widgets, set a daily goal</span></span>
        ${icon("right", 18)}
      </button>
    </section>

    <section class="set-group" aria-label="Study">
      <h3 class="info-h">Study</h3>
      <button type="button" class="set-row set-link" data-action="level-open">
        <span class="set-row-text"><span class="set-row-label">Level</span><span class="set-row-desc">JLPT ${escapeHtml(state.jlptLevel)} · ${escapeHtml(LEVEL_META[state.jlptLevel]?.name || "")}</span></span>
        ${icon("right", 18)}
      </button>
      ${settingsSwitchHtml("showRomaji", "Romaji", "Show readings in Latin letters")}
      ${settingsSwitchHtml("showFurigana", "Furigana", "Small kana above kanji in sentences")}
      ${settingsSwitchHtml("showStrokeNumbers", "Stroke numbers", "Number every stroke on the writing pad")}
      ${settingsSwitchHtml("snapStrokes", "Clean up strokes", "Swap each correct stroke for the model's shape. Off keeps your handwriting.")}
      <div class="set-row"><span class="set-row-label">Questions per quiz</span>${quizSeg}</div>
    </section>

    ${SHOW_TESTER_TOOLS ? `<section class="set-group" aria-label="Testing">
      <h3 class="info-h">Testing</h3>
      <button type="button" class="set-row set-link" data-action="welcome-replay">
        <span class="set-row-text"><span class="set-row-label">Replay the welcome tour</span><span class="set-row-desc">The intro new learners see on first launch</span></span>
        ${icon("replay", 18)}
      </button>
    </section>` : ""}

    <details class="set-group set-fold" data-fold="keys">
      <summary>Keyboard shortcuts</summary>
      <ul class="set-keys-list">${keys}</ul>
    </details>

    <details class="set-group set-fold" data-fold="legal">
      <summary>Legal</summary>
      <p class="set-legal">Stroke data: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>). Kanji readings: <a href="https://www.edrdg.org/wiki/index.php/KANJIDIC_Project" target="_blank" rel="noopener">KANJIDIC</a>; word readings checked against <a href="https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project" target="_blank" rel="noopener">JMdict</a> (<a href="https://www.edrdg.org/edrdg/licence.html" target="_blank" rel="noopener">EDRDG, CC BY-SA 4.0</a>). JLPT kanji and vocabulary lists: <a href="http://www.tanos.co.uk/jlpt/" target="_blank" rel="noopener">tanos.co.uk</a>, via <a href="https://github.com/jamsinclair/open-anki-jlpt-decks" target="_blank" rel="noopener">open-anki-jlpt-decks</a>.</p>
    </details>
  </form>`;
}

function settingsDialog() {
  return document.getElementById("settings");
}

function refreshSettings() {
  const dlg = settingsDialog();
  if (!dlg) return;
  const focusKey = focusKeyOf(document.activeElement);
  const openFolds = [...dlg.querySelectorAll("details[open]")].map((d) => d.dataset.fold);
  dlg.innerHTML = settingsBodyHtml();
  openFolds.forEach((f) => {
    const d = dlg.querySelector(`details[data-fold="${f}"]`);
    if (d) d.open = true;
  });
  if (focusKey) {
    const match = [...dlg.querySelectorAll(`[data-action="${CSS.escape(focusKey.action)}"]`)].find(
      (e) =>
        (focusKey.value === undefined || e.dataset.value === focusKey.value) &&
        (focusKey.key === undefined || e.dataset.key === focusKey.key) &&
        (focusKey.seg === undefined || e.dataset.seg === focusKey.seg)
    );
    match?.focus({ preventScroll: true });
  }
}

function openSettings() {
  const dlg = settingsDialog();
  if (!dlg || dlg.open) return;
  dlg.innerHTML = settingsBodyHtml();
  settingsDirty = false;
  if (typeof dlg.showModal === "function") dlg.showModal();
  else dlg.setAttribute("open", "");
}

function setupSettingsDialog() {
  const dlg = settingsDialog();
  if (!dlg) return;
  /* Tap on the dimmed backdrop closes the sheet. */
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener("input", (e) => {
    const field = e.target.closest?.("[data-profile]");
    if (!field) return;
    state.profile = { ...state.profile, [field.dataset.profile]: field.value.trim().slice(0, 24) };
    settingsDirty = true;
    saveState();
  });
  dlg.addEventListener("close", () => {
    if (!settingsDirty) return;
    settingsDirty = false;
    /* Don't wipe a half-written character; the change shows on the next page. */
    const midDrawing = currentPad && currentPad.index > 0 && !currentPad.done;
    if (!midDrawing) rerenderView();
  });
}

/* ---------- Level picker (<dialog id="level-pick">) ---------- */

function levelDialog() {
  return document.getElementById("level-pick");
}

function levelCountsText(lv) {
  const info = levelIndexOf(lv);
  const n = [...info.kanji].length;
  return [n && `${n} kanji`, info.words && `${info.words} words`, info.grammar.length && `${info.grammar.length} lessons`]
    .filter(Boolean)
    .join(" · ");
}

function levelPickBodyHtml() {
  const rows = JLPT_ORDER.map((lv, i) => {
    const meta = LEVEL_META[lv];
    const open = state.availableJlptLevels.includes(lv);
    const current = lv === state.jlptLevel;
    const below = JLPT_ORDER[i - 1];
    const pct = open ? readinessPct(readinessParts(lv)) : 0;
    const nudge =
      open && below && state.availableJlptLevels.includes(below)
        ? `Builds on ${below}: you're ${readinessPct(readinessParts(below))}% ready`
        : "";
    return `<li>
      <button type="button" class="lvl-row${current ? " is-current" : ""}" data-action="level-pick" data-value="${lv}"${open ? "" : " disabled"} aria-pressed="${current}">
        <span class="lvl-badge">${lv}</span>
        <span class="lvl-text">
          <span class="lvl-name">${escapeHtml(meta.name)} <span lang="ja">${escapeHtml(meta.jp)}</span></span>
          <span class="lvl-blurb">${escapeHtml(meta.blurb)}</span>
          <span class="lvl-counts">${open ? escapeHtml(levelCountsText(lv)) : "Coming soon"}</span>
          ${nudge ? `<span class="lvl-nudge">${escapeHtml(nudge)}</span>` : ""}
        </span>
        ${open ? `<span class="lvl-pct" aria-label="${pct}% done">${pct}%</span>` : ""}
        ${current ? `<span class="lvl-check" aria-hidden="true">${icon("check", 16, 3)}</span>` : ""}
      </button>
    </li>`;
  }).join("");
  return `<form method="dialog" class="set-sheet">
    <header class="set-head">
      <h2 id="level-pick-title">Level <span lang="ja">レベル</span></h2>
      <button class="icon-btn" value="close" aria-label="Close">${icon("x", 18)}</button>
    </header>
    <ul class="lvl-list">${rows}</ul>
  </form>`;
}

function openLevelPicker() {
  const dlg = levelDialog();
  if (!dlg || dlg.open) return;
  settingsDialog()?.open && settingsDialog().close();
  homeEditDialog()?.open && homeEditDialog().close();
  dlg.innerHTML = levelPickBodyHtml();
  if (typeof dlg.showModal === "function") dlg.showModal();
  else dlg.setAttribute("open", "");
  dlg.querySelector(".lvl-row.is-current")?.focus({ preventScroll: true });
}

function setupLevelDialog() {
  const dlg = levelDialog();
  if (!dlg) return;
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
}
