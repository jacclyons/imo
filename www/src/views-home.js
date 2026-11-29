/* Home: greeting, quick actions and the widgets the learner picked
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
      ${state.profileEditing ? homeProfileFormHtml() : homeHeroHtml()}
      <div class="home-quick">
        <a class="btn primary" href="#/quiz/mixed">${icon("sparkles", 16)} Daily mix · ${state.quizLength === "all" ? MIXED_ALL_SIZE : state.quizLength} questions</a>
        ${homeSecondActionHtml()}
        <button type="button" class="chip home-customize" data-action="home-customize">${icon("layers", 15)}<span>Customize</span></button>
      </div>
      ${setup}
      <div class="hw-grid">${widgets.html}</div>
    </div>`,
    mount(root) {
      if (state.profileEditing) root.querySelector("#profile-name")?.focus({ preventScroll: true });
      homeGridCleanup = widgets.mount(root);
    },
    unmount() {
      homeGridCleanup?.();
      homeGridCleanup = null;
    },
  };
}

let homeGridCleanup = null;

/* Next to Daily mix: the kana typing drill at N5, writing the next kanji after that. */
function homeSecondActionHtml() {
  if (state.jlptLevel === "N5") return `<a class="btn" href="#/kana/drill">${icon("keyboard", 16)} Kana typing drill</a>`;
  const next = levelKanji().find((k) => !isCharLearned("kanji", k.k));
  return `<a class="btn" href="${next ? `#/kanji/${encodeURIComponent(next.k)}` : "#/kanji"}">${icon("pencil", 16)} Write kanji</a>`;
}

function homeGreetingParts() {
  const hour = new Date().getHours();
  if (hour < 11) return { ja: "おはよう", en: "Good morning" };
  if (hour < 18) return { ja: "こんにちは", en: "Hello" };
  return { ja: "こんばんは", en: "Good evening" };
}

/* Greeting + one quiet line of stats. Your name in Japanese (if set) is used
 * in the greeting, otherwise your name as typed: こんばんは、ジャックさん！ */
function homeHeroHtml() {
  const g = homeGreetingParts();
  const name = state.profile.name.trim();
  const shown = state.profile.nameJa.trim() || name;
  /* Keep "name + さん！" on one line so a narrow screen breaks after the comma. */
  const jaHtml = shown
    ? `${escapeHtml(g.ja)}、<span class="nowrap">${escapeHtml(shown)}さん！</span>`
    : `${escapeHtml(g.ja)}！`;
  const en = name ? `${g.en}, ${name}` : g.en;
  const streak = streakDays();
  const kanjiWritten = Object.keys(progress.writing).filter((c) => kanjiLevelOf(c)).length;
  const editBtn = shown
    ? `<button type="button" class="home-edit" data-action="profile-edit" aria-label="Edit your name">${icon("pencil", 16)}</button>`
    : `<button type="button" class="chip home-add-name" data-action="profile-edit">${icon("pencil", 14)}<span>Add your name</span></button>`;
  return `<header class="home-hero">
      <h1 class="home-greet" lang="ja">${jaHtml}</h1>
      <div class="home-sub-row">
        <p class="home-sub">${escapeHtml(en)}</p>
        ${editBtn}
      </div>
      <p class="home-meta">
        <span class="home-meta-item is-streak">${icon("flame", 15)} ${streak ? `${streak}-day streak` : "No streak yet"}</span>
        <span class="home-meta-item">${icon("sparkles", 15)} ${progress.daily[isoDay()]?.n || 0} studied today</span>
        <span class="home-meta-item">${icon("pencil", 15)} ${kanjiWritten} kanji written</span>
      </p>
    </header>`;
}

function homeProfileFormHtml() {
  const p = state.profile;
  return `<form class="home-hero home-profile" id="profile-form" autocomplete="off">
      <h1 class="home-greet" lang="ja">はじめまして！</h1>
      <p class="home-sub">What should imo call you?</p>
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
    </form>`;
}

function saveProfileForm(form) {
  const data = new FormData(form);
  state.profile = {
    name: String(data.get("name") || "").trim().slice(0, 24),
    nameJa: String(data.get("nameJa") || "").trim().slice(0, 24),
  };
  state.profileEditing = false;
  saveState();
  rerenderView();
}

function viewNotFound(backHref) {
  return {
    section: null,
    title: "Not found",
    html: `<div class="page"><div class="empty-state">That page doesn't exist.<br><a class="btn" href="${escapeHtml(backHref || "#/")}" style="margin-top:1rem">Go back</a></div></div>`,
  };
}
