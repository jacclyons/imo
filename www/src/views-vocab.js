/* Vocabulary section: word list (dictionary) + flashcards by category.
 * Uses globals from data.js, state.js, ui.js.
 * Card flips don't re-render the grid; updateCardFlip() patches one card. */

const CHECK_SVG = '<svg class="lucide" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

/* category id → Lucide inner SVG paths. */
const CATEGORY_ICONS = {
  greetings: '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  numbers: '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
  colors: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
  animals: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
  food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  body: '<circle cx="12" cy="5" r="1"/><path d="m9 20 3-6 3 6"/><path d="m6 8 6 2 6-2"/><path d="M12 10v4"/>',
  days: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  family: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  classroom: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  weather: '<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
  seasons: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  transport: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  clothes: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  sports: '<path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"/><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"/><path d="M18 9h1.5a1 1 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6 9H4.5a1 1 0 0 1 0-5H6"/>',
  hobbies: '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
  house: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  emotions: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
  months: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
  jobs: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  instruments: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  insects: '<path d="M12 20v-9"/><path d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z"/><path d="M14.12 3.88 16 2"/><path d="M21 21a4 4 0 0 0-3.81-4"/><path d="M21 5a4 4 0 0 1-3.55 3.97"/><path d="M22 13h-4"/><path d="M3 21a4 4 0 0 1 3.81-4"/><path d="M3 5a4 4 0 0 0 3.55 3.97"/><path d="M6 13H2"/><path d="m8 2 1.88 1.88"/><path d="M9 7.13V6a3 3 0 1 1 6 0v1.13"/>',
  japanesefood: '<path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/><path d="M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"/><path d="m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"/>',
  places: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  adjectives: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
  verbs: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
};
/* N4 and up (Lucide: users, heart-pulse, clock, graduation-cap, briefcase, shopping-bag,
 * message-circle, globe, package, award, link, braces, hash). */
Object.assign(CATEGORY_ICONS, {
  people: CATEGORY_ICONS.family,
  health: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  time: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  school: CATEGORY_ICONS.classroom,
  work: CATEGORY_ICONS.jobs,
  shopping: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  talk: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  society: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  things: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  keigo: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  adverbs: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  patterns: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
  amounts: CATEGORY_ICONS.numbers,
});
/* Numbered sets (N3 and up: "verb-2") use their part of speech's icon. Nouns
 * and anything else fall back to the dictionary icon. */
const CATEGORY_SET_ICONS = {
  verb: CATEGORY_ICONS.verbs,
  iadj: CATEGORY_ICONS.adjectives,
  naadj: CATEGORY_ICONS.adjectives,
  adverb: CATEGORY_ICONS.adverbs,
  expr: CATEGORY_ICONS.talk,
  other: CATEGORY_ICONS.patterns,
};
function categoryIconInner(key) {
  return CATEGORY_ICONS[key] || CATEGORY_SET_ICONS[parseCategorySet(key)?.base] || DICTIONARY_HEADER_INNER;
}
const DICTIONARY_HEADER_INNER = '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>';
const ALL_ICON_INNER = '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>';

function vocabTotals() {
  let total = 0;
  ORDER.forEach((k) => {
    total += DATA[k].words.length;
  });
  return { total, learned: totalLearned() };
}

/** Vocab words whose kana starts with `ch` (for kana study pages). */
function vocabStartingWith(ch, limit) {
  const out = [];
  const h = toHiragana(ch);
  for (const k of ORDER) {
    for (const w of DATA[k].words) {
      if (toHiragana(w.jp).startsWith(h) && !/[\/ ～~]/.test(w.jp)) out.push(w);
      if (out.length >= (limit || 4)) return out;
    }
  }
  return out;
}

function renderCatChips() {
  const buttons = [];
  if (state.mode !== "cards") {
    const active = !state.currentCategory;
    const style = active
      ? `style="background:linear-gradient(135deg,var(--accent),var(--accent-3));color:#fff"`
      : `style="color:var(--accent)"`;
    buttons.push(
      `<button class="cat-btn${active ? " active" : ""}" ${style} type="button" data-action="vocab-cat" data-cat="" aria-pressed="${active}"><span class="dot" aria-hidden="true"></span><span class="ico" aria-hidden="true">${lucide(ALL_ICON_INNER, 16)}</span>All</button>`
    );
  }
  ORDER.forEach((k) => {
    const d = DATA[k];
    const active = k === state.currentCategory;
    const style = active
      ? `style="background:linear-gradient(135deg,${d.color},${d.color}cc);color:#fff"`
      : `style="color:${d.color}"`;
    const iconInner = categoryIconInner(k);
    buttons.push(
      `<button class="cat-btn${active ? " active" : ""}" ${style} type="button" data-action="vocab-cat" data-cat="${k}" aria-pressed="${active}"><span class="dot" aria-hidden="true"></span><span class="ico" aria-hidden="true">${lucide(iconInner, 16)}</span>${escapeHtml(d.label)}</button>`
    );
  });
  return `<div class="cats-wrap" id="cats" aria-label="Categories">${buttons.join("")}</div>`;
}

/** A kanji word with furigana over the kanji only: kana it shares with its
 *  reading at either end stay outside the ruby (焼く/やく → 焼{や}く, お茶/おちゃ → お茶{ちゃ}). */
function rubyWordHtml(k, r) {
  const isKana = (c) => /[぀-ヿ～]/.test(c);
  const a = [...k];
  const b = [...r];
  let pre = 0;
  while (pre < a.length - 1 && pre < b.length - 1 && a[pre] === b[pre] && isKana(a[pre])) pre++;
  let suf = 0;
  while (suf < a.length - pre - 1 && suf < b.length - pre - 1 && a[a.length - 1 - suf] === b[b.length - 1 - suf] && isKana(a[a.length - 1 - suf])) suf++;
  const mid = a.slice(pre, a.length - suf).join("");
  const rt = b.slice(pre, b.length - suf).join("");
  return `${escapeHtml(a.slice(0, pre).join(""))}<ruby>${escapeHtml(mid)}<rt>${escapeHtml(rt)}</rt></ruby>${escapeHtml(a.slice(a.length - suf).join(""))}`;
}

/** Japanese for a word: the kanji form with furigana (when it's on), or just the kana. */
function wordJpHtml(w, cls) {
  if (!w.k) return `<div class="${cls}" lang="ja">${escapeHtml(w.jp)}</div>`;
  return `<div class="${cls}" lang="ja">${state.showFurigana ? rubyWordHtml(w.k, w.jp) : escapeHtml(w.k)}</div>`;
}

function renderCardMode(words) {
  if (!words.length) {
    return `<div class="empty-state">${yakiHtml({ pose: "sweat", height: 130 })}No words match this filter.<br><span style="opacity:.7;font-weight:600">Try turning off "Only unlearned".</span></div>`;
  }
  return `<div class="card-grid">${words.map((w, i) => {
    const isFlipped = isWordLearned(w);
    const emojiRow = w.e ? `<div class="c-emoji" aria-hidden="true">${escapeHtml(w.e)}</div>` : "";
    const reading = w.k ? `<div class="c-reading" lang="ja">${escapeHtml(w.jp)}</div>` : "";
    const romaji = state.showRomaji ? `<div class="c-romaji">${escapeHtml(w.r)}</div>` : "";
    const speakBtn = speakBtnHtml(w.jp, false);
    return `<div class="card${isFlipped ? " flipped is-learned" : ""}" role="button" tabindex="0" data-flip="${w.origIdx}" style="animation-delay:${Math.min(i * 25, 240)}ms" aria-label="${escapeHtml(wordDisplay(w))}, ${escapeHtml(w.en)}. ${isFlipped ? "Marked learned." : "Tap to reveal meaning."}">
      <div class="card-inner">
        <div class="card-front">
          <span class="learned-badge" aria-hidden="true">${CHECK_SVG}</span>
          <div class="c-jp${w.k ? " has-kanji" : ""}" lang="ja">${escapeHtml(wordDisplay(w))}</div>
          <div class="c-front-meta">${speakBtn}</div>
          <div class="hint">tap to flip</div>
        </div>
        <div class="card-back">
          <span class="learned-badge" aria-hidden="true">${CHECK_SVG}</span>
          ${emojiRow}
          ${reading}
          <div class="c-en">${escapeHtml(w.en)}</div>
          ${romaji}
        </div>
      </div>
    </div>`;
  }).join("")}</div>`;
}

function buildDictionaryGroups() {
  const q = state.searchQuery.trim().toLowerCase();
  const keys = state.currentCategory && DATA[state.currentCategory] ? [state.currentCategory] : ORDER;
  return keys.map((catKey) => {
    const cat = DATA[catKey];
    let words = cat.words.map((w, idx) => ({ ...w, catKey, idx, isLearned: state.learnedWords.has(w.key) }));
    if (q) {
      words = words.filter((w) =>
        [w.jp, w.k, w.r, w.en, w.e].some((v) => String(v || "").toLowerCase().includes(q))
      );
    }
    if (state.filterUnlearnedOnly) words = words.filter((w) => !w.isLearned);
    return { key: catKey, label: cat.label, color: cat.color, words };
  }).filter((g) => g.words.length > 0);
}

function renderDictionaryMode() {
  const groups = buildDictionaryGroups();
  if (!groups.length) {
    return `<div class="empty-state">${yakiHtml({ pose: "sweat", height: 130 })}No words match your search.<br><span style="opacity:.7;font-weight:600">Try a different term${state.filterUnlearnedOnly ? ' or turn off "Only unlearned"' : ""}.</span></div>`;
  }
  const groupsHtml = groups.map((g) => {
    const rows = g.words.map((w) => {
      const speakBtn = speakBtnHtml(w.jp, false);
      const romaji = state.showRomaji ? `<div class="dict-romaji">${escapeHtml(w.r)}</div>` : "";
      const reading = w.k && !state.showFurigana ? `<div class="dict-reading" lang="ja">${escapeHtml(w.jp)}</div>` : "";
      const emojiCell = w.e ? `<span class="dict-emoji" aria-hidden="true">${escapeHtml(w.e)}</span>` : "";
      return `<li class="dict-row${w.isLearned ? " is-learned" : ""}">
        <div class="dict-jp-block">
          ${wordJpHtml(w, "dict-jp")}
          ${reading}
          ${romaji}
        </div>
        <div class="dict-meaning">${emojiCell}<div class="dict-en">${escapeHtml(w.en)}</div></div>
        ${speakBtn}
      </li>`;
    }).join("");
    const iconInner = categoryIconInner(g.key);
    return `<section class="dict-group">
      <header class="dict-group-header" style="background:linear-gradient(135deg,${g.color},${g.color}cc)">
        <span class="dict-group-emoji" aria-hidden="true">${lucide(iconInner, 22)}</span>
        <span class="dict-group-label">${escapeHtml(g.label)}</span>
        <span class="dict-group-count">${g.words.length} word${g.words.length === 1 ? "" : "s"}</span>
      </header>
      <ul class="dict-rows">${rows}</ul>
    </section>`;
  }).join("");
  return `<div class="dict-section">${groupsHtml}</div>`;
}

function renderVocabResults() {
  if (state.mode === "cards") {
    if (!state.currentCategory || !DATA[state.currentCategory]) state.currentCategory = ORDER[0] || null;
    if (!state.currentCategory) return `<div class="empty-state">No vocabulary loaded.</div>`;
    const cat = DATA[state.currentCategory];
    const done = catLearnedCount(state.currentCategory);
    const total = cat.words.length;
    return `<div class="vocab-cat-progress">
        <span class="vocab-cat-name">${escapeHtml(cat.label)}</span>
        <span class="vocab-cat-count">${done} / ${total} learned</span>
        ${progressBarHtml(done, total, `${cat.label} progress`)}
      </div>
      ${renderCardMode(currentWordsFiltered())}`;
  }
  return renderDictionaryMode();
}

function viewVocab() {
  const { total, learned } = vocabTotals();
  const isCards = state.mode === "cards";
  const seg = segmentedHtml(
    "vocab-view",
    [
      { value: "dictionary", label: "List", icon: "list" },
      { value: "cards", label: "Cards", icon: "layers" },
    ],
    state.mode,
    "Vocabulary view"
  );
  const search = isCards
    ? ""
    : `<div class="search-wrap">
        <span class="search-ico" aria-hidden="true">${icon("search", 16, 2.4)}</span>
        <input id="vocab-search" class="search-input" type="search" placeholder="Search Japanese, romaji, or English…" aria-label="Search words" autocomplete="off" value="${escapeHtml(state.searchQuery)}">
      </div>`;
  const hasKanji = ORDER.some((k) => DATA[k].words.some((w) => w.k));
  const chips = [
    hasKanji && !isCards ? toggleChipHtml("toggle-furigana", state.showFurigana, "Furigana on", "Furigana off", "eye") : "",
    toggleChipHtml("toggle-romaji", state.showRomaji, "Romaji on", "Romaji off", "type"),
    toggleChipHtml("toggle-unlearned", state.filterUnlearnedOnly, "Only unlearned", "All words", "sprout"),
    isCards ? toggleChipHtml("toggle-shuffle", state.shuffle, "Shuffled", "Shuffle", "shuffle") : "",
    isCards
      ? `<button type="button" class="chip danger" data-action="reset-category">${icon("replay", 15)}<span>Reset</span></button>`
      : "",
  ].join("");
  return {
    section: "vocab",
    title: "Vocabulary",
    html: `<div class="page vocab-page">
      ${pageHeadHtml({ title: "Vocabulary", jp: "ことば", sub: `${learned} of ${total} JLPT ${escapeHtml(state.jlptLevel)} words learned`, actions: seg })}
      <div class="vocab-toolbar">${search}<div class="toggle-row">${chips}</div></div>
      ${renderCatChips()}
      <div id="vocab-results">${renderVocabResults()}</div>
    </div>`,
    mount(root) {
      const input = root.querySelector("#vocab-search");
      if (input) {
        input.addEventListener("input", () => {
          state.searchQuery = input.value;
          const res = document.getElementById("vocab-results");
          if (res) res.innerHTML = renderVocabResults();
          saveState();
          scheduleTtsPrefetchForCurrentView();
        });
      }
    },
    prefetch() {
      if (state.mode === "cards") return currentWordsFiltered().map((w) => w.jp);
      const out = [];
      buildDictionaryGroups().forEach((g) => g.words.forEach((w) => out.push(w.jp)));
      return out;
    },
  };
}

function toggleFlip(idx, cardEl) {
  const w = DATA[state.currentCategory]?.words[idx];
  if (!w) return;
  const willBeLearned = !isWordLearned(w);
  setWordLearned(w, willBeLearned);
  if (willBeLearned) {
    window.nativeHaptics?.();
    bumpToday();
  }
  if (state.filterUnlearnedOnly && willBeLearned) {
    rerenderView();
    return;
  }
  if (cardEl) updateCardFlip(cardEl, willBeLearned);
  const head = document.querySelector(".vocab-cat-progress");
  if (head) {
    const cat = DATA[state.currentCategory];
    const done = catLearnedCount(state.currentCategory);
    head.querySelector(".vocab-cat-count").textContent = `${done} / ${cat.words.length} learned`;
    const fill = head.querySelector(".pbar-fill");
    if (fill) fill.style.width = `${Math.round((done / cat.words.length) * 100)}%`;
  }
  saveState();
}

function updateCardFlip(cardEl, isLearned) {
  cardEl.classList.toggle("flipped", isLearned);
  cardEl.classList.toggle("is-learned", isLearned);
  const label = cardEl.getAttribute("aria-label") || "";
  cardEl.setAttribute(
    "aria-label",
    label.replace(/(Tap to reveal meaning\.|Marked learned\.)/, isLearned ? "Marked learned." : "Tap to reveal meaning.")
  );
}
