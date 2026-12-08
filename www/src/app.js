/* Router, event wiring + bootstrap. Depends on every file before it in index.html.
 *
 * Routes (hash based, so the Capacitor shell and static hosting need no rewrites):
 *   #/                 home
 *   #/kana             charts           #/kana/drill   typing drill
 *   #/kana/<char>      writing page     #/kanji/<char> writing page
 *   #/kanji            kanji sets
 *   #/vocab            words (list / cards)
 *   #/grammar          lessons          #/grammar/<id> lesson
 *   #/quiz             quiz hub         #/quiz/<kind>?g=<kanji set>
 *                                      #/quiz/write-<…>?listen=1  writing quiz, audio only
 *                                      #/quiz/review?g=hira|kata|kanji  misses from one section
 *
 * Sections show the current JLPT level (state.jlptLevel). A link into another
 * level (a kanji, lesson or kanji set from it) loads that level's data first
 * and opens there, without switching levels.
 *
 * Each view returns { section, title, html, mount?, unmount?, prefetch? }.
 */

/* plate: the color behind each glass dock icon (CSS custom property). */
const NAV_ITEMS = [
  { key: "home", href: "#/", label: "Home", jp: "ホーム", mark: true, plate: "var(--gi-brand)" },
  { key: "kana", href: "#/kana", label: "Kana", jp: "かな", glyph: "あ", plate: "var(--gi-pink)" },
  { key: "kanji", href: "#/kanji", label: "Kanji", jp: "かんじ", glyph: "字", plate: "var(--gi-red)" },
  { key: "vocab", href: "#/vocab", label: "Words", long: "Vocabulary", jp: "ことば", icon: "book", plate: "var(--gi-green)" },
  { key: "grammar", href: "#/grammar", label: "Grammar", jp: "ぶんぽう", icon: "puzzle", plate: "var(--gi-orange)" },
  { key: "quiz", href: "#/quiz", label: "Quiz", jp: "クイズ", icon: "target", plate: "var(--gi-indigo)" },
];

const viewEl = document.getElementById("view");
let currentView = null;
let currentRouteKey = null;
/** Counts navigations (not in-place re-renders), so a view can tell a fresh
 *  visit from a refresh (e.g. the kanji of the day plays once per visit). */
let routeVisit = 0;

function navItemHtml(item) {
  const glyph = item.glyph
    ? `<span class="nav-glyph" lang="ja" aria-hidden="true">${item.glyph}</span>`
    : `<span class="nav-ico">${item.mark ? brandmark(26) : icon(item.icon, 22)}</span>`;
  return `<a class="nav-item" href="${item.href}" data-nav="${item.key}">${glyph}<span class="nav-label">${escapeHtml(item.label)}</span>${item.long ? `<span class="nav-label-long">${escapeHtml(item.long)}</span>` : ""}</a>`;
}

/* Dock icon: a color tile with a glossy glass layer on top. */
function dockItemHtml(item, i) {
  const face = item.glyph
    ? `<span class="gi-glyph" lang="ja">${item.glyph}</span>`
    : item.mark
      ? brandmark(32)
      : icon(item.icon, 26, 2.2);
  const label = escapeHtml(item.long || item.label);
  return `<a class="glass-icon" href="${item.href}" data-nav="${item.key}" aria-label="${label}" style="--gi-plate:${item.plate};--i:${i}">
    <span class="gi-plate" aria-hidden="true"></span>
    <span class="gi-glass" aria-hidden="true"></span>
    <span class="gi-face" aria-hidden="true">${face}</span>
    <span class="gi-label" aria-hidden="true">${label}${item.jp ? ` <span class="gi-label-jp" lang="ja">${item.jp}</span>` : ""}</span>
  </a>`;
}

function renderNav() {
  document.getElementById("dock-items").innerHTML = NAV_ITEMS.map(dockItemHtml).join("");
  document.getElementById("sb-nav").innerHTML = NAV_ITEMS.map(navItemHtml).join("");
  document.getElementById("tabbar").innerHTML = NAV_ITEMS.map(navItemHtml).join("");
}

function syncNav(section) {
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const on = a.dataset.nav === section;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function parseRoute() {
  const raw = (location.hash || "#/").replace(/^#/, "") || "/";
  const [pathPart, query = ""] = raw.split("?");
  let parts;
  try {
    parts = pathPart.split("/").filter(Boolean).map(decodeURIComponent);
  } catch (_) {
    parts = [];
  }
  return { parts, params: new URLSearchParams(query), key: raw };
}

function resolveView(route) {
  const [a, b] = route.parts;
  if (!a || a === "home") return viewHome();
  if (a === "kana") {
    if (!b) return viewKana();
    if (b === "drill") return viewKanaDrill();
    return viewStudy("kana", b);
  }
  if (a === "kanji") return b ? viewStudy("kanji", b) : viewKanji();
  if (a === "vocab") return viewVocab();
  if (a === "grammar") return b ? viewGrammarLesson(b) : viewGrammarList();
  if (a === "quiz") return b ? viewQuizSession(b, route.params.get("g"), route.params.get("listen") === "1") : viewQuizHub();
  return viewNotFound("#/");
}

function focusKeyOf(el) {
  if (!el || !el.dataset || !el.dataset.action) return null;
  return { action: el.dataset.action, value: el.dataset.value, cat: el.dataset.cat, key: el.dataset.key, seg: el.dataset.seg };
}

function restoreFocus(key) {
  if (!key) return;
  const els = [...viewEl.querySelectorAll(`[data-action="${CSS.escape(key.action)}"]`)];
  const match = els.find(
    (e) =>
      (key.value === undefined || e.dataset.value === key.value) &&
      (key.cat === undefined || e.dataset.cat === key.cat) &&
      (key.seg === undefined || e.dataset.seg === key.seg)
  );
  match?.focus({ preventScroll: true });
}

function paintView(view) {
  currentView?.unmount?.();
  currentView = view;
  viewEl.innerHTML = view.html;
  syncNav(view.section);
  view.mount?.(viewEl);
  saveState();
  scheduleTtsPrefetchForCurrentView();
}

/** The level a route's item belongs to, if it names one (kanji, lesson, kanji set). */
function routeLevel(route) {
  const [a, b] = route.parts;
  if (a === "kanji" && b) return kanjiLevelOf(b);
  if (a === "grammar" && b) return grammarLevelOf(b);
  if (a === "quiz" && route.params.get("g")) return kanjiGroupLevelOf(route.params.get("g"));
  return null;
}

function viewLoading() {
  return { section: null, title: "Loading", html: `<div class="page"><div class="empty-state">Loading…</div></div>` };
}

function renderRoute() {
  const route = parseRoute();
  const need = routeLevel(route);
  if (need && !isLevelLoaded(need)) {
    paintView(viewLoading());
    loadLevel(need)
      .catch((err) => console.error(err))
      .finally(() => {
        if (parseRoute().key !== route.key) return;
        if (isLevelLoaded(need)) renderRoute();
        else paintView(viewNotFound("#/"));
      });
    return;
  }
  const changed = route.key !== currentRouteKey;
  /* Coming back to a quiz you already finished starts a fresh round. */
  const s = state.quizSession;
  if (changed && route.parts[0] === "quiz" && route.parts[1] && s && s.i >= s.questions.length) {
    state.quizSession = null;
  }
  if (changed) {
    routeVisit++;
    state.profileEditing = false;
    noteLastStudy(route);
  }
  let view;
  try {
    view = resolveView(route);
  } catch (err) {
    console.error(err);
    view = viewNotFound("#/");
  }
  currentRouteKey = route.key;
  paintView(view);
  document.title = view.section === "home" ? "imo - Learn Japanese" : `${view.title} · imo`;
  if (changed) {
    window.scrollTo(0, 0);
    viewEl.focus({ preventScroll: true });
    /* Entrance animation only on navigation, not on in-place re-renders. */
    viewEl.classList.remove("is-entering");
    void viewEl.offsetWidth;
    viewEl.classList.add("is-entering");
    clearTimeout(renderRoute.enterTimer);
    renderRoute.enterTimer = setTimeout(() => viewEl.classList.remove("is-entering"), 320);
  }
}

/** Re-render the current view in place (keeps scroll and, where possible, focus). */
function rerenderView() {
  const y = window.scrollY;
  const focusKey = focusKeyOf(document.activeElement);
  paintView(resolveView(parseRoute()));
  scrollToInstant(y);
  restoreFocus(focusKey);
}

/** Scroll the page to y without animating. html has scroll-behavior: smooth, and
 *  a smooth "stay here" would fight any scroll a view starts next (like the quiz
 *  bringing its feedback into view). */
function scrollToInstant(y) {
  const root = document.documentElement;
  const behavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, y);
  root.style.scrollBehavior = behavior;
}

/* Legacy hook: state.js calls renderSection() when TTS turns out to be unavailable. */
function renderSection() {
  rerenderView();
}

function scheduleTtsPrefetchForCurrentView() {
  try {
    if (!supportsTTS() || !currentView?.prefetch) return;
    schedulePrefetchSpeakTexts(currentView.prefetch() || [], { max: 48 });
  } catch (_) {
    /* noop */
  }
}

const DARK_QUERY = window.matchMedia?.("(prefers-color-scheme: dark)");

/** Resolve themeMode (light / dark / auto) to the effective theme and apply it. */
function applyTheme() {
  state.theme = state.themeMode === "auto" ? (DARK_QUERY?.matches ? "dark" : "light") : state.themeMode;
  document.documentElement.setAttribute("data-theme", state.theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", state.theme === "dark" ? "#161616" : "#fff7ee");
}

/** Navigation style + dock size, as html[data-nav] / html[data-dock] for CSS. */
function applyUiPrefs() {
  document.documentElement.dataset.nav = state.navStyle;
  document.documentElement.dataset.dock = state.dockSize;
}

function updateSegUi(name, value) {
  document.querySelectorAll(`[data-action="seg"][data-seg="${CSS.escape(name)}"]`).forEach((b) => {
    const on = b.dataset.value === value;
    b.classList.toggle("on", on);
    b.setAttribute("aria-checked", on ? "true" : "false");
  });
}

function handleSeg(name, value) {
  if (name === "kana-script") {
    state.kanaScript = value === "kata" ? "kata" : "hira";
    state.kanaLearn = null;
    rerenderView();
  } else if (name === "write-mode") {
    state.writeMode = value;
    updateSegUi(name, value);
    const done = document.getElementById("pad-done");
    if (done) done.hidden = true;
    currentPad?.setMode(value);
    saveState();
  } else if (name === "vocab-view") {
    state.mode = value === "cards" ? "cards" : "dictionary";
    rerenderView();
  } else if (name === "quiz-length") {
    state.quizLength = parseQuizLength(value);
    state.quizSession = null;
    rerenderView();
  } else if (name === "write-prompt") {
    state.writePrompt = value === "listen" ? "listen" : "read";
    saveState();
    rerenderView();
  } else if (name === "set-theme") {
    state.themeMode = ["light", "dark"].includes(value) ? value : "auto";
    applyTheme();
    updateSegUi(name, value);
    saveState();
  } else if (name === "set-goal") {
    state.dailyGoal = [10, 20, 30, 50].includes(Number(value)) ? Number(value) : 20;
    updateSegUi(name, value);
    homeEditDirty = true;
    saveState();
  } else if (name === "set-nav") {
    state.navStyle = value === "dock" ? "dock" : "sidebar";
    state.navStyleChosen = true;
    applyUiPrefs();
    saveState();
    refreshSettings();
  } else if (name === "set-dock") {
    state.dockSize = ["s", "m", "l"].includes(value) ? value : "m";
    applyUiPrefs();
    updateSegUi(name, value);
    saveState();
  } else if (name === "set-quiz") {
    /* From Settings: applies to the next round, never resets one in progress. */
    state.quizLength = parseQuizLength(value);
    updateSegUi(name, value);
    settingsDirty = true;
    saveState();
  }
}

/** "JLPT N5" in the sidebar / top bar, and html[data-level] for CSS. */
function syncLevelUi() {
  const lv = state.jlptLevel;
  document.documentElement.dataset.level = lv;
  document.querySelectorAll(".sb-level, .tb-level").forEach((el) => {
    const label = el.querySelector(".lvl-label");
    if (label) label.innerHTML = `<span class="lvl-prefix">JLPT </span>${escapeHtml(lv)}`;
    el.setAttribute("aria-label", `JLPT ${lv}. Change level`);
  });
}

let levelSwitching = false;

/** Study a different level: load its kanji, grammar and words, then show it. */
async function switchLevel(level) {
  if (levelSwitching || level === state.jlptLevel || !state.availableJlptLevels.includes(level)) return;
  levelSwitching = true;
  document.documentElement.classList.add("is-level-loading");
  saveState();
  try {
    await loadLevel(level);
    await loadJlptDataset(level);
  } catch (err) {
    console.error(err);
    alert(`Couldn't load ${level}. Check your connection and try again.`);
    return;
  } finally {
    levelSwitching = false;
    document.documentElement.classList.remove("is-level-loading");
  }
  state.jlptLevel = level;
  hydrateLearnedWords(level);
  state.currentCategory = null;
  state.searchQuery = "";
  state.quizSession = null;
  state.grammarPractice = null;
  syncLevelUi();
  saveState();
  window.nativeHaptics?.();
  loadStrokeData(level).catch(() => {});
  /* A page of one kanji, lesson or quiz belongs to the old level: go to its section. */
  const [a, b] = parseRoute().parts;
  if ((a === "kanji" || a === "grammar" || a === "quiz") && b) location.hash = `#/${a}`;
  else rerenderView();
}

const ACTIONS = {
  speak: (el) => speak(el.dataset.text),
  "level-open": () => openLevelPicker(),
  "level-pick": (el) => {
    levelDialog()?.close();
    switchLevel(el.dataset.value);
  },
  seg: (el) => handleSeg(el.dataset.seg, el.dataset.value),
  "settings-open": () => openSettings(),
  "home-customize": () => openHomeEdit(),
  "home-setup-skip": () => {
    state.homeSetupDone = true;
    saveState();
    rerenderView();
  },
  "hw-toggle": (el) =>
    updateHomeLayout((layout) => {
      const e = layout.find((x) => x.id === el.dataset.key);
      if (e) e.on = !e.on;
    }),
  "hw-move": (el) =>
    updateHomeLayout((layout) => {
      const i = layout.findIndex((x) => x.id === el.dataset.key);
      const j = el.dataset.value === "up" ? i - 1 : i + 1;
      if (i < 0 || j < 0 || j >= layout.length) return;
      [layout[i], layout[j]] = [layout[j], layout[i]];
    }),
  "hw-reset": () => {
    state.homeLayout = null;
    state.dailyGoal = 20;
    homeEditDirty = true;
    saveState();
    refreshHomeEdit();
  },
  "kanjiday-replay": () => playStrokes(document.querySelector(".kd-svg")),
  "welcome-replay": () => startWelcome(),
  "set-switch": (el) => {
    const key = el.dataset.key;
    if (!["showRomaji", "showFurigana", "showStrokeNumbers", "snapStrokes"].includes(key)) return;
    state[key] = !state[key];
    if (key === "showStrokeNumbers") currentPad?.setShowNumbers(state.showStrokeNumbers);
    if (key === "snapStrokes") currentPad?.setSnapStrokes(state.snapStrokes);
    settingsDirty = true;
    saveState();
    refreshSettings();
  },
  "open-char": (el) => {
    location.hash = `#/${el.dataset.kind}/${encodeURIComponent(el.dataset.char)}`;
  },
  "toggle-romaji": () => {
    state.showRomaji = !state.showRomaji;
    rerenderView();
  },
  "toggle-furigana": () => {
    state.showFurigana = !state.showFurigana;
    rerenderView();
  },
  "toggle-unlearned": () => {
    state.filterUnlearnedOnly = !state.filterUnlearnedOnly;
    rerenderView();
  },
  "toggle-shuffle": () => {
    state.shuffle = !state.shuffle;
    rerenderView();
  },
  "reset-category": () => {
    const cat = state.currentCategory && DATA[state.currentCategory];
    if (!cat) return;
    if (!confirm(`Reset learned cards for “${cat.label}”?`)) return;
    cat.words.forEach((w) => setWordLearned(w, false));
    rerenderView();
  },
  "vocab-cat": (el) => {
    state.currentCategory = el.dataset.cat || null;
    window.nativeHaptics?.();
    rerenderView();
  },
  "kana-drill-again": () => {
    beginKanaLearn();
    rerenderView();
    focusKanaInput();
  },
  "profile-edit": () => openProfileEdit(),
  "profile-cancel": () => closeProfileEdit(),
  "pad-play": () => currentPad?.play(),
  "pad-hint": () => currentPad?.hint(),
  "pad-clear": () => {
    document.getElementById("pad-done")?.setAttribute("hidden", "");
    currentPad?.reset();
  },
  "pad-again": () => {
    document.getElementById("pad-done")?.setAttribute("hidden", "");
    if (state.writeMode === "watch") currentPad?.play();
    else currentPad?.reset();
  },
  "pad-mode-write": () => handleSeg("write-mode", "write"),
  "pad-numbers": (el) => {
    state.showStrokeNumbers = !state.showStrokeNumbers;
    el.classList.toggle("on", state.showStrokeNumbers);
    el.setAttribute("aria-pressed", String(state.showStrokeNumbers));
    currentPad?.setShowNumbers(state.showStrokeNumbers);
    saveState();
  },
  "gram-answer": (el) => answerGrammarPractice(Number(el.dataset.q), Number(el.dataset.o)),
  "gram-retry": () => {
    state.grammarPractice = null;
    rerenderView();
  },
  "quiz-answer": (el) => answerQuiz(Number(el.dataset.o)),
  "quiz-next": () => nextQuizQuestion(),
  "quiz-pad-hint": () => quizPadHint(),
  "quiz-pad-clear": () => quizPadClear(),
  "quiz-pad-replay": () => quizPadReplay(),
  "quiz-give-up": () => quizGiveUp(),
  "quiz-retry-missed": () => retryMissedQuiz(),
  "quiz-jump": (el) => quizJumpTo(Number(el.dataset.i)),
  "quiz-new": () => {
    const s = state.quizSession;
    if (!s) return;
    startQuizSession(s.kind, s.groupId, null, s.listen);
    rerenderView();
    window.scrollTo(0, 0);
  },
};

/* Account and sync actions (sync.js). */
Object.assign(ACTIONS, SYNC_ACTIONS);

function setupEvents() {
  document.addEventListener("click", (e) => {
    const scriptLink = e.target.closest("[data-script-link]");
    if (scriptLink) state.kanaScript = scriptLink.dataset.scriptLink === "kata" ? "kata" : "hira";

    const actionEl = e.target.closest("[data-action]");
    if (actionEl && ACTIONS[actionEl.dataset.action]) {
      if (actionEl.tagName === "A") e.preventDefault();
      if (actionEl.dataset.action === "speak") e.stopPropagation();
      ACTIONS[actionEl.dataset.action](actionEl, e);
      return;
    }
    const flipEl = e.target.closest("[data-flip]");
    if (flipEl) toggleFlip(Number(flipEl.dataset.flip), flipEl);
  });

  document.addEventListener("submit", (ev) => {
    if (ev.target?.id === "profile-form") {
      ev.preventDefault();
      saveProfileForm(ev.target);
      return;
    }
    if (ev.target?.id !== "kana-learn-form") return;
    ev.preventDefault();
    submitKanaLearnAttempt();
  });

  document.addEventListener("keydown", (e) => {
    const route = parseRoute();
    const [a, b] = route.parts;
    const inQuiz = a === "quiz" && !!b && state.quizSession && state.quizSession.i < state.quizSession.questions.length;
    /* The settings sheet is modal: it handles its own keys (Esc closes it). */
    if (settingsDialog()?.open || homeEditDialog()?.open || levelDialog()?.open || tourDialog()?.open) return;

    if (e.key === "Escape") {
      if (state.profileEditing) {
        e.preventDefault();
        ACTIONS["profile-cancel"]();
        return;
      }
      if (a === "kana" && b === "drill") {
        e.preventDefault();
        location.hash = "#/kana";
        return;
      }
      if (a === "quiz" && b) {
        e.preventDefault();
        location.hash = "#/quiz";
        return;
      }
    }

    if (e.target.matches?.("input, textarea, select") || e.metaKey || e.ctrlKey || e.altKey) return;

    if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("[data-flip]")) {
      e.preventDefault();
      toggleFlip(Number(e.target.dataset.flip), e.target);
      return;
    }

    if (inQuiz) {
      const s = state.quizSession;
      const q = s.questions[s.i];
      const answered = !!s.results[s.i];
      const k = e.key.toLowerCase();
      if (q?.write) {
        /* Writing questions: H hint, C start over, R stroke order, S hear it again. */
        const keys = { h: quizPadHint, c: quizPadClear, r: quizPadReplay, s: () => q.audio && speak(q.audio) };
        if (keys[k] && !e.repeat) {
          e.preventDefault();
          keys[k]();
          return;
        }
      } else {
        const map = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
        if (k in map) {
          e.preventDefault();
          answerQuiz(map[k]);
          return;
        }
      }
      if ((e.key === "Enter" || e.key === "ArrowRight" || k === "n") && answered) {
        e.preventDefault();
        nextQuizQuestion();
        return;
      }
      return;
    }

    if (/^[1-6]$/.test(e.key)) {
      location.hash = NAV_ITEMS[Number(e.key) - 1].href;
      return;
    }

    if ((a === "kana" || a === "kanji") && b && b !== "drill") {
      const k = e.key.toLowerCase();
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const link = viewEl.querySelector(`[data-nav-key="${e.key === "ArrowLeft" ? "prev" : "next"}"]`);
        if (link) {
          e.preventDefault();
          location.hash = link.getAttribute("href");
        }
        return;
      }
      if (k === "r") currentPad?.play();
      if (k === "h") currentPad?.hint();
      if (k === "c") ACTIONS["pad-clear"]();
      if (k === "s") document.querySelector('.pad-tools [data-action="speak"]')?.click();
      return;
    }

    if (e.key === "/" && a === "vocab") {
      const s = document.getElementById("vocab-search");
      if (s) {
        e.preventDefault();
        s.focus();
      }
    }
  });

  window.addEventListener("hashchange", renderRoute);
}

/* Liquid hover on chips / category bubbles (pointer only; skipped for touch). */
function setupLiquidHover() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let active = null;
  const clear = () => {
    if (!active) return;
    active.classList.remove("is-tracking");
    ["--mx", "--my", "--mxp", "--myp"].forEach((p) => active.style.removeProperty(p));
    active = null;
  };
  document.addEventListener("pointermove", (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const el = e.target.closest?.(".cat-btn, .chip, .theme-toggle");
    if (el !== active) clear();
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", (px * 2 - 1).toFixed(3));
    el.style.setProperty("--my", (py * 2 - 1).toFixed(3));
    el.style.setProperty("--mxp", `${(px * 100).toFixed(2)}%`);
    el.style.setProperty("--myp", `${(py * 100).toFixed(2)}%`);
    el.classList.add("is-tracking");
    active = el;
  });
  document.addEventListener("pointerleave", clear);
}

async function bootstrapApp() {
  renderNav();
  loadState();
  loadProgress();
  const [manifestLevels] = await Promise.all([loadJlptManifest(), loadLevelIndex()]);
  state.availableJlptLevels = manifestLevels;
  const fallback = manifestLevels.includes("N5") ? "N5" : manifestLevels[0] || "N5";
  let level = manifestLevels.includes(state.jlptLevel) ? state.jlptLevel : fallback;
  try {
    await loadLevel(level);
    await loadJlptDataset(level);
  } catch (err) {
    console.error(err);
    if (level !== fallback) {
      level = fallback;
      try {
        await loadLevel(level);
        await loadJlptDataset(level);
      } catch (err2) {
        console.error(err2);
      }
    }
  }
  state.jlptLevel = level;
  state.currentCategory = null;
  hydrateLearnedWords(level);
  syncLevelUi();
  applyTheme();
  applyUiPrefs();
  DARK_QUERY?.addEventListener?.("change", () => {
    if (state.themeMode === "auto") applyTheme();
  });
  setupEvents();
  setupSettingsDialog();
  setupHomeEditDialog();
  setupLevelDialog();
  setupWelcome();
  setupLiquidHover();
  renderRoute();
  maybeStartWelcome();
  /* Warm the stroke data so the first writing page opens instantly. */
  const warm = () => loadStrokeData().catch(() => {});
  if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(warm, { timeout: 3000 });
  else window.setTimeout(warm, 800);
}

bootstrapApp().catch((err) => {
  console.error(err);
  const yaki = typeof yakiHtml === "function" ? yakiHtml({ pose: "dizzy", height: 150 }) : "";
  if (viewEl) viewEl.innerHTML = `<div class="page"><div class="empty-state">${yaki}Something went wrong loading imo. Try reloading.</div></div>`;
});

/* Restore chrome transitions after hydration: wait for fonts (less FOUT), max 2.2s. */
(function scheduleChromeBootRelease() {
  const release = () =>
    requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove("chrome-boot")));
  const fontsReady = document.fonts?.ready?.then ? document.fonts.ready : new Promise((r) => setTimeout(r, 450));
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 2200))]).catch(() => {}).finally(release);
})();
