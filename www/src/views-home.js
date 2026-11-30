/* Home: greeting, stats with a Customize button and the widgets the learner picked
 * (home-widgets.js). homeAreas() also feeds the "Study areas" and "Up next" widgets. */

function homeAreas() {
  const hira = kanaItems("hira", ["basic", "dakuten"]);
  const kata = kanaItems("kata", ["basic", "dakuten"]);
  const hiraDone = hira.filter((it) => isCharLearned("kana", it.jp)).length;
  const kataDone = kata.filter((it) => isCharLearned("kana", it.jp)).length;
  const nextHira = hira.find((it) => !isCharLearned("kana", it.jp));
  const nextKata = kata.find((it) => !isCharLearned("kana", it.jp));
  const kanji = levelKanji();
  const grammar = levelGrammar();
  const kanjiDone = kanji.filter((k) => isCharLearned("kanji", k.k)).length;
  const nextKanji = kanji.find((k) => !isCharLearned("kanji", k.k));
  const { total: vocabTotal, learned: vocabDone } = vocabTotals();
  const gramDone = grammar.filter((g) => isGrammarDone(g.id)).length;
  const nextGram = grammar.find((g) => !isGrammarDone(g.id));
  /* Kana belong to N5; from N4 on the areas are kanji, words and grammar. */
  const kanaAreas = state.jlptLevel !== "N5" ? [] : [
    {
      key: "hira", title: "Hiragana", jp: "ひらがな", glyph: "あ", done: hiraDone, total: hira.length,
      href: nextHira ? `#/kana/${encodeURIComponent(nextHira.jp)}` : "#/kana",
      cta: nextHira ? `Write ${nextHira.jp}` : "Review the chart",
      onClick: "hira",
    },
    {
      key: "kata", title: "Katakana", jp: "カタカナ", glyph: "ア", done: kataDone, total: kata.length,
      href: nextKata ? `#/kana/${encodeURIComponent(nextKata.jp)}` : "#/kana",
      cta: nextKata ? `Write ${nextKata.jp}` : "Review the chart",
      onClick: "kata",
    },
  ];
  return [
    ...kanaAreas,
    {
      key: "kanji", title: "Kanji", jp: "かんじ", glyph: "字", done: kanjiDone, total: kanji.length,
      href: nextKanji ? `#/kanji/${encodeURIComponent(nextKanji.k)}` : "#/kanji",
      cta: nextKanji ? `Write ${nextKanji.k} (${nextKanji.m[0]})` : "Review all kanji",
    },
    {
      key: "vocab", title: "Vocabulary", jp: "ことば", glyph: "語", done: vocabDone, total: vocabTotal,
      href: "#/vocab", cta: "Flip some cards",
    },
    {
      key: "grammar", title: "Grammar", jp: "ぶんぽう", glyph: "文", done: gramDone, total: grammar.length,
      href: nextGram ? `#/grammar/${nextGram.id}` : "#/grammar",
      cta: nextGram ? `Next: ${nextGram.title}` : "Review lessons",
      ctaHtml: nextGram ? `Next: <span lang="ja">${gramTitleHtml(nextGram)}</span>` : null,
    },
  ];
}

function viewHome() {
  const widgets = homeWidgetsHtml();
  const setup = state.homeSetupDone
    ? ""
    : `<section class="hw-setup" aria-label="Set up your home page">
        <div class="hw-setup-text">
          <h2>Make home yours ${icon("sparkles", 18)}</h2>
          <p>Pick what you want to see here: kana and kanji maps, a daily goal, word of the day, your activity and more.</p>
        </div>
        <div class="hw-setup-actions">
          <button type="button" class="btn primary" data-action="home-customize">Pick widgets</button>
          <button type="button" class="btn" data-action="home-setup-skip">Keep the default</button>
        </div>
      </section>`;
  return {
    section: "home",
    title: "Home",
    html: `<div class="page home-page">
      ${homeHeroHtml()}
      ${setup}
      <div class="hw-grid">${widgets.html}</div>
    </div>`,
    mount(root) {
      /* The greeting previews your name as you type it. */
      root.querySelector("#profile-form")?.addEventListener("input", (e) => homeNamePreview(e.currentTarget));
      homeGridCleanup = widgets.mount(root);
    },
    unmount() {
      homeGridCleanup?.();
      homeGridCleanup = null;
    },
  };
}

let homeGridCleanup = null;

function homeGreetingParts() {
  const hour = new Date().getHours();
  if (hour < 11) return { ja: "おはよう", en: "Good morning" };
  if (hour < 18) return { ja: "こんにちは", en: "Hello" };
  return { ja: "こんばんは", en: "Good evening" };
}

/* Greeting + one quiet line of stats. Your name in Japanese (if set) is used
 * in the greeting, otherwise your name as typed: こんばんは、ジャックさん！
 * The pencil opens the name fields right under the greeting (no separate card),
 * and the greeting updates as you type. */
function homeHeroHtml() {
  const streak = streakDays();
  const kanjiWritten = Object.keys(progress.writing).filter((c) => kanjiLevelOf(c)).length;
  return `<header class="home-hero${state.profileEditing ? " is-editing is-open" : ""}" id="home-hero">
      <h1 class="home-greet" lang="ja">${homeGreetHtml(state.profile)}</h1>
      <div class="home-sub-row">
        <p class="home-sub">${escapeHtml(homeSubText(state.profile))}</p>
        <span class="home-edit-slot">${homeEditBtnHtml()}</span>
      </div>
      ${homeProfileFormHtml()}
      <div class="home-meta-row">
        <p class="home-meta">
          <span class="home-meta-item is-streak">${icon("flame", 15)} ${streak ? `${streak}-day streak` : "No streak yet"}</span>
          <span class="home-meta-item">${icon("sparkles", 15)} ${progress.daily[isoDay()]?.n || 0} studied today</span>
          <span class="home-meta-item">${icon("pencil", 15)} ${kanjiWritten} kanji written</span>
        </p>
        <button type="button" class="chip home-customize" data-action="home-customize">${icon("layers", 15)}<span>Customize</span></button>
      </div>
    </header>`;
}

function homeGreetHtml(p) {
  const g = homeGreetingParts();
  const shown = String(p.nameJa || "").trim() || String(p.name || "").trim();
  /* Keep "name + さん！" on one line so a narrow screen breaks after the comma. */
  return shown
    ? `${escapeHtml(g.ja)}、<span class="nowrap">${escapeHtml(shown)}さん！</span>`
    : `${escapeHtml(g.ja)}！`;
}

function homeSubText(p) {
  const g = homeGreetingParts();
  const name = String(p.name || "").trim();
  return name ? `${g.en}, ${name}` : g.en;
}

function homeEditBtnHtml() {
  const hasName = !!(state.profile.nameJa.trim() || state.profile.name.trim());
  return hasName
    ? `<button type="button" class="home-edit" data-action="profile-edit" aria-label="Edit your name">${icon("pencil", 16)}</button>`
    : `<button type="button" class="chip home-add-name" data-action="profile-edit">${icon("pencil", 14)}<span>Add your name</span></button>`;
}

function homeProfileFormHtml() {
  const p = state.profile;
  return `<form class="home-name-edit" id="profile-form" autocomplete="off" aria-label="Your name">
      <div class="home-name-inner"><div class="home-name-body">
        <div class="profile-fields">
          <label class="profile-field">
            <span>Your name</span>
            <input id="profile-name" name="name" type="text" maxlength="24" autocomplete="given-name" autocapitalize="words" spellcheck="false" value="${escapeHtml(p.name)}" placeholder="Jack">
          </label>
          <label class="profile-field">
            <span>In Japanese <small>optional</small></span>
            <input name="nameJa" type="text" maxlength="24" lang="ja" spellcheck="false" value="${escapeHtml(p.nameJa)}" placeholder="ジャック">
          </label>
        </div>
        <p class="profile-hint">Foreign names are usually written in katakana. You'll be greeted with さん, the polite “Mr./Ms.”</p>
        <div class="profile-actions">
          <button type="submit" class="btn primary">Save</button>
          <button type="button" class="btn" data-action="profile-cancel">Cancel</button>
        </div>
      </div></div>
    </form>`;
}

function homeNamePreview(form) {
  const hero = form?.closest(".home-hero");
  if (!hero) return;
  const p = { name: form.elements.name.value, nameJa: form.elements.nameJa.value };
  hero.querySelector(".home-greet").innerHTML = homeGreetHtml(p);
  hero.querySelector(".home-sub").textContent = homeSubText(p);
}

/* Open / close the name fields in place, so the page doesn't re-render or jump.
 * They clip while easing open or shut; once open, .is-open stops clipping so
 * focus rings and the Save button's glow aren't cut off. */
let profileOpenTimer = 0;

function openProfileEdit() {
  state.profileEditing = true;
  const hero = document.getElementById("home-hero");
  const form = hero?.querySelector("#profile-form");
  if (!form) return rerenderView();
  form.elements.name.value = state.profile.name;
  form.elements.nameJa.value = state.profile.nameJa;
  hero.classList.add("is-editing");
  clearTimeout(profileOpenTimer);
  profileOpenTimer = setTimeout(() => {
    if (hero.classList.contains("is-editing")) hero.classList.add("is-open");
  }, 400);
  requestAnimationFrame(() => form.elements.name.focus({ preventScroll: true }));
}

function closeProfileEdit() {
  state.profileEditing = false;
  const hero = document.getElementById("home-hero");
  if (!hero) return rerenderView();
  const editing = hero.contains(document.activeElement);
  clearTimeout(profileOpenTimer);
  hero.classList.remove("is-editing", "is-open");
  hero.querySelector(".home-greet").innerHTML = homeGreetHtml(state.profile);
  hero.querySelector(".home-sub").textContent = homeSubText(state.profile);
  hero.querySelector(".home-edit-slot").innerHTML = homeEditBtnHtml();
  /* Hand focus back to the pencil; this also puts the iPad keyboard away. */
  if (editing) hero.querySelector(".home-edit-slot button")?.focus({ preventScroll: true });
}

function saveProfileForm(form) {
  const data = new FormData(form);
  state.profile = {
    name: String(data.get("name") || "").trim().slice(0, 24),
    nameJa: String(data.get("nameJa") || "").trim().slice(0, 24),
  };
  saveState();
  closeProfileEdit();
}

function viewNotFound(backHref) {
  return {
    section: null,
    title: "Not found",
    html: `<div class="page"><div class="empty-state">${yakiHtml({ pose: "dizzy", height: 150 })}That page doesn't exist.<br><a class="btn" href="${escapeHtml(backHref || "#/")}" style="margin-top:1rem">Go back</a></div></div>`,
  };
}
