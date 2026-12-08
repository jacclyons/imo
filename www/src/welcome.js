/* Welcome tour (<dialog id="tour">): what a new learner sees on first launch.
 *
 * Yaki the garden eel (yaki.js) comes up out of his burrow to say hi, teaches
 * you his name (焼き, as in たこ焼き) and asks for your name and level. Then he
 * shows you around: each stop dims the screen except one part of the real
 * navigation (the dock, sidebar or tab bar, whichever is showing) and opens
 * that section behind it. The last card sends you to your first character.
 *
 * Shown once per device (state.welcomeDone, kept out of sync). For testing,
 * Settings has "Replay the welcome tour" while SHOW_TESTER_TOOLS is on, and
 * ?welcome in a browser starts it on load.
 *
 * Depends on state.js, jp-text.js, ui.js, yaki.js, levels.js, views-home.js (homeAreas,
 * homeGreetHtml), views-settings.js (levelCountsText) and, at run time,
 * app.js (NAV_ITEMS, switchLevel) and sync.js.
 */

/** Testing phase: Settings shows a Testing section with "Replay the welcome tour".
 *  Turn off for the App Store release. */
const SHOW_TESTER_TOOLS = false;

const tour = { steps: [], i: 0, level: "N5", startHash: "#/", busy: false, raf: 0 };

function tourDialog() {
  return document.getElementById("tour");
}

/* The stops, in order. target: a nav key, "level" or "settings". route: the
 * page to open behind it. */
function tourStops() {
  const account = typeof syncEnabled === "function" && syncEnabled();
  return [
    { target: "home", route: "#/", title: "Home", jp: "ホーム", text: "Your streak, what's up next, and widgets you can pick and reorder." },
    { target: "kana", route: "#/kana", title: "Kana", jp: "かな", text: "The hiragana and katakana charts. Tap any character to write it with Apple Pencil or your finger." },
    { target: "kanji", route: "#/kanji", title: "Kanji", jp: "かんじ", text: "Every kanji for your level, in small sets. Watch the stroke order, trace it, then write it yourself." },
    { target: "vocab", route: "#/vocab", title: "Vocabulary", jp: "ことば", text: "Your level's words as a list or as flip cards. Tap the speaker to hear one." },
    { target: "grammar", route: "#/grammar", title: "Grammar", jp: "ぶんぽう", text: "Short lessons with example sentences, and a few practice questions at the end." },
    { target: "quiz", route: "#/quiz", title: "Quiz", jp: "クイズ", text: "Quick rounds. Anything you miss comes back more often until it sticks." },
    { target: "level", route: "#/", title: "Your level", jp: "レベル", text: "Switch JLPT levels here any time. Each level is its own course." },
    {
      target: "settings",
      route: "#/",
      title: "Settings",
      jp: "せってい",
      text: `Your name, light or dark mode, romaji and furigana${account ? ", and signing in to sync" : ""}.`,
    },
  ];
}

/* ---------- start / finish ---------- */

/** Open the tour. From Settings (replay) or on first launch (maybeStartWelcome). */
function startWelcome() {
  const dlg = tourDialog();
  if (!dlg || dlg.open) return;
  document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  tour.steps = [
    { kind: "hello" },
    { kind: "yaki" },
    { kind: "name" },
    { kind: "level" },
    ...tourStops().map((s) => ({ kind: "spot", ...s })),
    { kind: "done" },
  ];
  tour.i = 0;
  tour.level = state.jlptLevel;
  tour.startHash = location.hash || "#/";
  tour.busy = false;
  preloadYaki();
  dlg.innerHTML = `<div class="tour-hole" aria-hidden="true"></div><div class="tour-stage"></div><p class="sr-only" role="status" id="tour-live"></p>`;
  document.documentElement.classList.add("is-touring");
  if (typeof dlg.showModal === "function") dlg.showModal();
  else dlg.setAttribute("open", "");
  tourRender();
}

/** Close the tour for good (this device), then go to `href` or back to where it started. */
function finishWelcome(href) {
  const dlg = tourDialog();
  state.welcomeDone = true;
  saveState();
  if (dlg?.open) dlg.close();
  document.documentElement.classList.remove("is-touring");
  const go = href || tour.startHash;
  /* replace: the tour's pages shouldn't be left in the back history. */
  if ((location.hash || "#/") !== go) location.replace(go);
}

/** First launch: once the launch animation is over (it would sit on top of
 *  the tour otherwise). ?welcome forces it in a browser. */
function maybeStartWelcome() {
  const forced = /[?&]welcome\b/.test(location.search);
  if (state.welcomeDone && !forced) return;
  preloadYaki();
  const go = () =>
    setTimeout(() => {
      /* Something else asked first (e.g. the sync prompt): try again next launch. */
      if (!document.querySelector("dialog[open]")) startWelcome();
    }, 250);
  const root = document.documentElement;
  if (!root.classList.contains("splashing")) return go();
  const mo = new MutationObserver(() => {
    if (root.classList.contains("splashing")) return;
    mo.disconnect();
    go();
  });
  mo.observe(root, { attributes: true, attributeFilter: ["class"] });
}

/* ---------- steps ---------- */

function tourGo(i) {
  tour.i = Math.max(0, Math.min(tour.steps.length - 1, i));
  tourRender();
}

async function tourNext() {
  if (tour.busy) return;
  const step = tour.steps[tour.i];
  if (step.kind === "done") return finishWelcome("#/");
  if (step.kind === "level" && tour.level !== state.jlptLevel) {
    tour.busy = true;
    const btn = tourDialog().querySelector('[data-tour="next"]');
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Loading…";
    }
    await switchLevel(tour.level);
    tour.busy = false;
    if (!tourDialog()?.open) return;
  }
  tourGo(tour.i + 1);
}

function tourRender() {
  const dlg = tourDialog();
  const step = tour.steps[tour.i];
  const stage = dlg.querySelector(".tour-stage");
  const spot = step.kind === "spot";
  dlg.classList.toggle("is-spot", spot);
  if (spot) {
    /* One bubble for all the stops, so it glides from one to the next. */
    let bubble = stage.querySelector(".tour-bubble");
    if (!bubble) {
      stage.innerHTML = `<section class="tour-bubble"><span class="tour-arrow" aria-hidden="true"></span><div class="tour-bubble-in"></div></section>`;
      bubble = stage.querySelector(".tour-bubble");
    }
    bubble.querySelector(".tour-bubble-in").innerHTML = tourBubbleHtml(step);
    if ((location.hash || "#/") !== step.route) location.replace(step.route);
  } else {
    stage.innerHTML = tourCardHtml(step);
  }
  animateYaki(dlg);
  tourPlace();
  /* Typing fields get focus with a keyboard and mouse; on a touch screen that
   * would throw the on-screen keyboard over the card, so the button gets it. */
  const typeFirst = window.matchMedia?.("(hover: hover)").matches;
  const focus = (typeFirst && stage.querySelector("[data-autofocus]")) || stage.querySelector(".btn.primary");
  focus?.focus({ preventScroll: true });
  const live = dlg.querySelector("#tour-live");
  if (live) live.textContent = `${stage.querySelector(".tour-title")?.textContent || ""}. ${stage.querySelector(".tour-text")?.textContent || ""}`;
}

function tourCardHtml(step) {
  const skip = `<button type="button" class="tour-skip" data-tour="skip">Skip tour</button>`;
  const name = String(state.profile.name || "").trim();
  if (step.kind === "hello") {
    const signin =
      typeof syncEnabled === "function" && syncEnabled() && !syncUser()
        ? `<button type="button" class="tour-link" data-tour="signin">Already have an account? Sign in</button>`
        : "";
    return `<section class="tour-card">
      ${skip}
      <div class="tour-card-yaki">${yakiHtml({ height: 180, rise: true })}</div>
      <p class="tour-kicker" lang="ja">ようこそ！</p>
      <h2 class="tour-title" id="tour-title">Welcome to ${wordmarkHtml()}</h2>
      <p class="tour-text" id="tour-text">Hi! I'm ${YAKI_NAME}, a garden eel. I'll be learning Japanese with you. Let me show you around. It only takes a minute.</p>
      <div class="tour-actions">
        <button type="button" class="btn primary" data-tour="next">Show me around</button>
        ${signin}
      </div>
    </section>`;
  }
  if (step.kind === "yaki") return tourYakiCardHtml(skip);
  if (step.kind === "name") {
    const p = state.profile;
    return `<form class="tour-card" autocomplete="off">
      ${skip}
      <div class="tour-card-yaki">${yakiHtml({ height: 110 })}</div>
      <h2 class="tour-title" id="tour-title">What should I call you?</h2>
      <p class="tour-greet" lang="ja" id="tour-greet">${homeGreetHtml(p)}</p>
      <div class="profile-fields tour-fields">
        <label class="profile-field">
          <span>Your name</span>
          <input type="text" maxlength="24" autocomplete="given-name" autocapitalize="words" spellcheck="false" data-tour-field="name" value="${escapeHtml(p.name)}" placeholder="Jack" data-autofocus>
        </label>
        <label class="profile-field">
          <span>In Japanese <small>optional</small></span>
          <input type="text" maxlength="24" lang="ja" spellcheck="false" data-tour-field="nameJa" value="${escapeHtml(p.nameJa)}" placeholder="ジャック">
        </label>
      </div>
      <p class="tour-text tour-hint" id="tour-text">Foreign names are usually written in katakana. I'll greet you with さん, the polite “Mr./Ms.”</p>
      <div class="tour-actions is-row">
        <button type="button" class="btn" data-tour="back">Back</button>
        <button type="submit" class="btn primary" data-tour="next">Next</button>
      </div>
    </form>`;
  }
  if (step.kind === "level") {
    return `<section class="tour-card">
      ${skip}
      <div class="tour-card-yaki">${yakiHtml({ height: 96 })}</div>
      <h2 class="tour-title" id="tour-title">Where are you starting?</h2>
      <p class="tour-text" id="tour-text">New to Japanese? Start at N5. You can switch levels any time.</p>
      <ul class="lvl-list tour-levels">${tourLevelRowsHtml()}</ul>
      <div class="tour-actions is-row">
        <button type="button" class="btn" data-tour="back">Back</button>
        <button type="button" class="btn primary" data-tour="next">Next</button>
      </div>
    </section>`;
  }
  /* done */
  const area = homeAreas()[0];
  return `<section class="tour-card">
    <div class="tour-card-yaki">${yakiHtml({ height: 150 })}</div>
    <p class="tour-kicker" lang="ja">がんばって！</p>
    <h2 class="tour-title" id="tour-title">You're all set${name ? `, ${escapeHtml(name)}` : ""}!</h2>
    <p class="tour-text" id="tour-text">Start with your first character, or look around on your own. Your name and level are in Settings if you want to change them.</p>
    <div class="tour-actions">
      ${area ? `<button type="button" class="btn primary" data-tour="finish" data-href="${escapeHtml(area.href)}">${escapeHtml(area.cta)}</button>` : ""}
      <button type="button" class="btn${area ? "" : " primary"}" data-tour="finish" data-href="#/">Go to home</button>
    </div>
  </section>`;
}

/* Yaki's name is the tour's first lesson: 焼き (grilled), the yaki in
 * takoyaki and yakitori. With 芋 (imo) it's 焼き芋, a roasted sweet potato. */
const YAKI_FOODS = [
  ["たこ{焼|や}き", "takoyaki", "octopus balls"],
  ["{焼|や}き{鳥|とり}", "yakitori", "chicken skewers"],
  ["お{好|この}み{焼|や}き", "okonomiyaki", "savory pancake"],
  ["{焼|や}きそば", "yakisoba", "fried noodles"],
];

function tourYakiCardHtml(skip) {
  const say = supportsTTS();
  /* With speech, each word is a button that says it (data-action="speak", app.js). */
  const sayable = (cls, text, label, inner) =>
    say
      ? `<button type="button" class="${cls}" data-action="speak" data-text="${escapeHtml(text)}" aria-label="${escapeHtml(label)}">${inner}</button>`
      : `<span class="${cls}">${inner}</span>`;
  const foods = YAKI_FOODS.map(([jp, romaji, en]) =>
    `<li>${sayable(
      "tour-food",
      jpPlain(jp),
      `Hear ${romaji}, ${en}`,
      `<span class="tour-food-jp" lang="ja">${jpHtml(jp)}</span><span class="tour-food-romaji">${romaji}</span><span class="tour-food-en">${en}</span>`,
    )}</li>`,
  ).join("");
  return `<section class="tour-card">
    ${skip}
    <div class="tour-word">
      <div class="tour-card-yaki">${yakiHtml({ height: 120 })}</div>
      <div class="tour-word-text">
        <p class="tour-kicker">Your first word</p>
        ${sayable("tour-word-jp", "やき", "Hear yaki", `<span lang="ja">${jpHtml("{焼|や}き")}</span>`)}
        <p class="tour-word-romaji">yaki</p>
      </div>
    </div>
    <h2 class="tour-title" id="tour-title">Yaki means “grilled”</h2>
    <p class="tour-text" id="tour-text">That's my name! All the best foods have yaki in them.${say ? " Tap one to hear it." : ""}</p>
    <ul class="tour-foods">${foods}</ul>
    <p class="tour-imo">${brandmark(30)}<span>Add <span lang="ja">${jpHtml("{芋|いも}")}</span> (imo, sweet potato) and you get <span lang="ja">${jpHtml("{焼|や}き{芋|いも}")}</span>, a roasted sweet potato. Yaki and imo: that's us!</span></p>
    <div class="tour-actions is-row">
      <button type="button" class="btn" data-tour="back">Back</button>
      <button type="button" class="btn primary" data-tour="next">Next</button>
    </div>
  </section>`;
}

function tourLevelRowsHtml() {
  return JLPT_ORDER.filter((lv) => state.availableJlptLevels.includes(lv))
    .map((lv) => {
      const meta = LEVEL_META[lv];
      const on = lv === tour.level;
      return `<li><button type="button" class="lvl-row${on ? " is-current" : ""}" data-tour="level" data-value="${lv}" aria-pressed="${on}">
        <span class="lvl-badge">${lv}</span>
        <span class="lvl-text">
          <span class="lvl-name">${escapeHtml(meta.name)} <span lang="ja">${escapeHtml(meta.jp)}</span></span>
          <span class="lvl-blurb">${escapeHtml(meta.blurb)}</span>
          <span class="lvl-counts">${escapeHtml(levelCountsText(lv))}</span>
        </span>
        ${on ? `<span class="lvl-check" aria-hidden="true">${icon("check", 16, 3)}</span>` : ""}
      </button></li>`;
    })
    .join("");
}

function tourBubbleHtml(step) {
  const stops = tour.steps.filter((s) => s.kind === "spot");
  const n = stops.indexOf(step) + 1;
  return `<div class="tour-bubble-yaki">${yakiHtml({ height: 84 })}</div>
    <div class="tour-bubble-body">
      <p class="tour-count">${n} of ${stops.length}</p>
      <h2 class="tour-title" id="tour-title">${escapeHtml(step.title)} <span lang="ja">${escapeHtml(step.jp)}</span></h2>
      <p class="tour-text" id="tour-text">${escapeHtml(step.text)}</p>
      <div class="tour-bubble-actions">
        <button type="button" class="tour-skip-inline" data-tour="skip">Skip</button>
        <span class="tour-bubble-nav">
          <button type="button" class="btn tour-back" data-tour="back" aria-label="Back">${icon("left", 18)}</button>
          <button type="button" class="btn primary" data-tour="next">${n === stops.length ? "Finish" : "Next"}</button>
        </span>
      </div>
    </div>`;
}

/* ---------- spotlight ---------- */

/** The visible element for a stop: the dock, sidebar or tab bar copy, whichever shows. */
function tourTarget(key) {
  const sel =
    key === "level"
      ? ".sb-level, .tb-level"
      : key === "settings"
        ? '[data-action="settings-open"]'
        : `.dock [data-nav="${key}"], .sidebar [data-nav="${key}"], .tabbar [data-nav="${key}"]`;
  return [...document.querySelectorAll(sel)].find((el) => !el.closest("dialog") && el.getClientRects().length > 0) || null;
}

/* Cards: the hole shrinks to nothing in the middle, so its shadow dims everything.
 * Stops: the hole rings the target and the bubble sits beside it (above the
 * dock or tab bar, right of the sidebar, below the top bar). */
function tourPlace() {
  const dlg = tourDialog();
  if (!dlg?.open) return;
  const step = tour.steps[tour.i];
  const hole = dlg.querySelector(".tour-hole");
  const bubble = dlg.querySelector(".tour-bubble");
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const el = step.kind === "spot" ? tourTarget(step.target) : null;
  if (!el) {
    Object.assign(hole.style, { left: `${vw / 2}px`, top: `${vh / 2}px`, width: "0px", height: "0px", borderRadius: "50%" });
    if (bubble && step.kind === "spot") {
      bubble.dataset.side = "none";
      bubble.style.left = `${Math.max(12, (vw - bubble.offsetWidth) / 2)}px`;
      bubble.style.top = `${Math.max(12, (vh - bubble.offsetHeight) / 2)}px`;
    }
    return;
  }
  const r = el.getBoundingClientRect();
  const pad = 6;
  Object.assign(hole.style, {
    left: `${r.left - pad}px`,
    top: `${r.top - pad}px`,
    width: `${r.width + pad * 2}px`,
    height: `${r.height + pad * 2}px`,
    borderRadius: el.matches(".sb-level, .tb-level") ? "999px" : "18px",
  });
  const bw = bubble.offsetWidth;
  const bh = bubble.offsetHeight;
  const gap = 18;
  const m = 12;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const side = r.top > vh * 0.6 ? "above" : el.closest(".sidebar") ? "right" : "below";
  let x;
  let y;
  if (side === "right") {
    x = r.right + pad + gap;
    y = r.top + r.height / 2 - bh / 2;
  } else {
    x = r.left + r.width / 2 - bw / 2;
    y = side === "above" ? r.top - pad - gap - bh : r.bottom + pad + gap;
  }
  x = clamp(x, m, vw - bw - m);
  y = clamp(y, m, vh - bh - m);
  bubble.dataset.side = side;
  bubble.style.left = `${x}px`;
  bubble.style.top = `${y}px`;
  bubble.style.setProperty("--ax", `${clamp(r.left + r.width / 2 - x, 26, bw - 26)}px`);
  bubble.style.setProperty("--ay", `${clamp(r.top + r.height / 2 - y, 26, bh - 26)}px`);
}

function tourSchedulePlace() {
  if (!tourDialog()?.open) return;
  cancelAnimationFrame(tour.raf);
  tour.raf = requestAnimationFrame(tourPlace);
}

/* ---------- events ---------- */

function setupWelcome() {
  const dlg = tourDialog();
  if (!dlg) return;
  dlg.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tour]");
    if (!b || b.disabled || b.type === "submit") return;
    const a = b.dataset.tour;
    if (a === "next") tourNext();
    else if (a === "back") tourGo(tour.i - 1);
    else if (a === "skip") finishWelcome();
    else if (a === "finish") finishWelcome(b.dataset.href);
    else if (a === "signin") {
      finishWelcome();
      openAccountDialog();
    } else if (a === "level") {
      tour.level = b.dataset.value;
      dlg.querySelector(".tour-levels").innerHTML = tourLevelRowsHtml();
      dlg.querySelector(`.lvl-row[data-value="${CSS.escape(tour.level)}"]`)?.focus({ preventScroll: true });
    }
  });
  /* The name card is a form, so Return in a field means Next. */
  dlg.addEventListener("submit", (e) => {
    e.preventDefault();
    tourNext();
  });
  dlg.addEventListener("input", (e) => {
    const field = e.target.closest?.("[data-tour-field]");
    if (!field) return;
    state.profile = { ...state.profile, [field.dataset.tourField]: field.value.trim().slice(0, 24) };
    saveState();
    const greet = dlg.querySelector("#tour-greet");
    if (greet) greet.innerHTML = homeGreetHtml(state.profile);
  });
  /* Esc skips the tour (and still marks it seen). */
  dlg.addEventListener("cancel", (e) => {
    e.preventDefault();
    finishWelcome();
  });
  dlg.addEventListener("keydown", (e) => {
    if (tour.steps[tour.i]?.kind !== "spot" || e.target.matches?.("input")) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      tourNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      tourGo(tour.i - 1);
    }
  });
  window.addEventListener("resize", tourSchedulePlace);
  window.addEventListener("hashchange", tourSchedulePlace);
  window.addEventListener("scroll", tourSchedulePlace, { passive: true });
}
