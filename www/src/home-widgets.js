/* Home page widgets. The learner picks which ones show (and their order) in
 * the "Customize home" sheet; the choice is state.homeLayout = [{ id, on }].
 *
 * Each widget: { id, title, jp, desc, full?, render() -> { body, head?, mount?(el) } }
 * Depends on state.js, progress.js, ui.js and the data files. */

const HOME_DEFAULT_ON = ["next", "readiness", "week", "review", "areas"];

/* ---------- helpers ---------- */

function dayIndex(d) {
  const x = d || new Date();
  return Math.floor(Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) / 86400000);
}

function charStatus(kind, ch) {
  if (isCharLearned(kind, ch)) return "learned";
  if (writingStats(ch) || itemStats(`${kind}:${ch}`)) return "seen";
  return "new";
}

function meterHtml(pct, big, small, cls) {
  return `<div class="meter${cls ? ` ${cls}` : ""}" style="--pct:${Math.max(0, Math.min(100, pct))}" role="img" aria-label="${escapeHtml(`${big} ${small}`)}">
    <div><strong>${escapeHtml(big)}</strong><span>${escapeHtml(small)}</span></div>
  </div>`;
}

function strokesSvg(ch, cls) {
  const strokes = strokesFor(ch);
  if (!strokes) return `<span class="${cls}-text" lang="ja">${escapeHtml(ch)}</span>`;
  return `<svg class="${cls}" viewBox="0 0 109 109" aria-hidden="true">${strokes
    .map((d, i) => `<path d="${d}" pathLength="1" style="--d:${i}"/>`)
    .join("")}</svg>`;
}

function itemLabel(key) {
  const [kind, ...rest] = key.split(":");
  const id = rest.join(":");
  if (kind === "kana") {
    const it = kanaItemFor(id);
    return { glyph: id, text: it ? it.roma : "", href: `#/kana/${encodeURIComponent(id)}` };
  }
  if (kind === "kanji") {
    const k = kanjiByChar(id);
    return { glyph: id, text: k ? k.m[0] : "", href: `#/kanji/${encodeURIComponent(id)}` };
  }
  if (kind === "vocab") {
    let word = null;
    for (const c of ORDER) {
      word = DATA[c].words.find((x) => x.key === id);
      if (word) break;
    }
    return { glyph: word ? wordDisplay(word) : id.split("|")[0], text: word ? word.en : "", href: "#/vocab", wide: true };
  }
  if (kind === "gram") {
    const lesson = grammarById(rest[0]);
    return { glyph: "文", text: lesson ? lesson.title : "Grammar", textHtml: lesson ? gramTitleHtml(lesson) : null, href: lesson ? `#/grammar/${lesson.id}` : "#/grammar" };
  }
  return { glyph: "?", text: key, href: "#/" };
}

/* ---------- widgets ---------- */

function wNext() {
  const rows = [];
  const ls = state.lastStudy;
  if (ls && Date.now() - ls.t < 14 * 86400000) {
    const gram = /^#\/grammar\/([^/?]+)$/.exec(ls.href || "");
    const lesson = gram && grammarById(gram[1]);
    rows.push({ glyph: icon("replay", 20), label: "Continue", sub: ls.label, subHtml: lesson ? `Grammar: ${gramTitleHtml(lesson)}` : null, href: ls.href });
  }
  const areas = homeAreas();
  const pick = (key, glyphFallback) => {
    const a = areas.find((x) => x.key === key);
    if (a && a.done < a.total) rows.push({ glyph: escapeHtml(a.glyph || glyphFallback), jp: true, label: a.cta, labelHtml: a.ctaHtml, sub: `${a.title} · ${a.done}/${a.total}`, href: a.href, script: a.onClick });
  };
  pick("hira");
  if (rows.length < 3) pick("kanji");
  if (rows.length < 3) pick("grammar");
  if (rows.length < 3) pick("kata");
  if (rows.length < 3) pick("vocab");
  if (!rows.length) rows.push({ glyph: icon("sparkles", 20), label: "Daily mix", sub: "Everything learned. Keep it fresh!", href: "#/quiz/mixed" });
  return {
    body: `<div class="hw-rows">${rows
      .slice(0, 3)
      .map(
        (r) => `<a class="hw-row" href="${escapeHtml(r.href)}"${r.script ? ` data-script-link="${r.script}"` : ""}>
          <span class="hw-row-glyph"${r.jp ? ' lang="ja"' : ""}>${r.glyph}</span>
          <span class="hw-row-text"><strong>${r.labelHtml || escapeHtml(r.label)}</strong><small>${r.subHtml || escapeHtml(r.sub)}</small></span>
          ${icon("right", 18)}
        </a>`
      )
      .join("")}</div>`,
  };
}

/** Progress through a level: kana (N5 only), kanji, words and grammar. Works for
 *  levels that aren't loaded too, from levels-index.json. */
function readinessParts(level) {
  const lv = level || state.jlptLevel;
  const info = levelIndexOf(lv);
  const parts = [];
  if (lv === "N5") {
    const kana = [...kanaItems("hira", ["basic", "dakuten"]), ...kanaItems("kata", ["basic", "dakuten"])];
    parts.push({ label: "Kana", done: kana.filter((it) => isCharLearned("kana", it.jp)).length, total: kana.length });
  }
  const chars = [...info.kanji];
  parts.push({ label: "Kanji", done: chars.filter((c) => isCharLearned("kanji", c)).length, total: chars.length });
  if (lv === state.learnedLevel) {
    const { total, learned } = vocabTotals();
    parts.push({ label: "Words", done: learned, total });
  } else {
    const total = info.words;
    parts.push({ label: "Words", done: Math.min(total, (state.learnedByLevel[lv] || []).length), total });
  }
  parts.push({ label: "Grammar", done: info.grammar.filter((id) => isGrammarDone(id)).length, total: info.grammar.length });
  return parts;
}

function readinessPct(parts) {
  const counted = parts.filter((p) => p.total);
  return counted.length ? Math.round((counted.reduce((s, p) => s + p.done / p.total, 0) / counted.length) * 100) : 0;
}

function wReadiness() {
  const parts = readinessParts();
  const pct = readinessPct(parts);
  return {
    body: `<div class="hw-split">
      ${meterHtml(pct, `${pct}%`, "ready")}
      <ul class="hw-bars">${parts
        .map(
          (p) => `<li><span class="hw-bar-label">${p.label}</span>${progressBarHtml(p.done, p.total, p.label)}<span class="hw-bar-num">${p.done}/${p.total}</span></li>`
        )
        .join("")}</ul>
    </div>`,
  };
}

function wWeek() {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  const letters = ["M", "T", "W", "T", "F", "S", "S"];
  const jp = ["月", "火", "水", "木", "金", "土", "日"];
  let total = 0;
  const cells = letters
    .map((l, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const key = isoDay(d);
      const n = progress.daily[key]?.n || 0;
      const studied = n > 0 || progress.days.includes(key);
      total += n;
      const level = !studied ? 0 : n >= 30 ? 4 : n >= 15 ? 3 : n >= 5 ? 2 : 1;
      const isToday = key === isoDay(today);
      const future = d > today && !isToday;
      return `<li class="wk-day${isToday ? " is-today" : ""}${future ? " is-future" : ""}" aria-label="${d.toLocaleDateString(undefined, { weekday: "long" })}: ${n} studied">
        <span class="wk-dot lvl-${level}">${studied ? icon("check", 14, 3) : ""}</span>
        <span class="wk-l">${l}</span><span class="wk-jp" lang="ja">${jp[i]}</span>
      </li>`;
    })
    .join("");
  const streak = streakDays();
  return {
    body: `<ul class="wk">${cells}</ul>
      <p class="hw-foot">${total} studied this week · ${streak ? `${streak}-day streak` : "start a streak today"}</p>`,
  };
}

function wGoal() {
  const n = progress.daily[isoDay()]?.n || 0;
  const goal = state.dailyGoal;
  const pct = Math.round((n / goal) * 100);
  const done = n >= goal;
  return {
    body: `<div class="hw-split">
      ${meterHtml(pct, `${n}`, `of ${goal}`, done ? "is-done" : "")}
      <div class="hw-goal-text">
        <strong>${done ? "Goal reached! 🎉" : `${goal - n} to go today`}</strong>
        <small>Every kana, kanji, word or answer you get right counts.</small>
        <button type="button" class="chip" data-action="home-customize">${icon("target", 14)}<span>Change goal</span></button>
      </div>
    </div>`,
  };
}

function wAreas() {
  const cards = homeAreas()
    .map((a) => {
      const pct = a.total ? Math.round((a.done / a.total) * 100) : 0;
      return `<a class="area-card area-${a.key}" href="${escapeHtml(a.href)}"${a.onClick ? ` data-script-link="${a.onClick}"` : ""}>
        <span class="area-glyph" lang="ja" aria-hidden="true">${escapeHtml(a.glyph)}</span>
        <span class="area-body">
          <span class="area-title">${escapeHtml(a.title)} <span class="area-jp" lang="ja">${escapeHtml(a.jp)}</span></span>
          <span class="area-count"><strong>${a.done}</strong> / ${a.total} · ${pct}%</span>
          ${progressBarHtml(a.done, a.total, `${a.title} progress`)}
          <span class="area-cta">${a.ctaHtml || escapeHtml(a.cta)} ${icon("arrowRight", 14)}</span>
        </span>
      </a>`;
    })
    .join("");
  return { body: `<div class="area-grid">${cards}</div>`, bare: true };
}

function wReview() {
  const weak = weakestItems(5, inCurrentLevel);
  if (!weak.length) {
    return { body: `<p class="hw-empty">Nothing to review yet. Anything you miss in a quiz or drill shows up here.</p>` };
  }
  return {
    body: `<ul class="rv-list">${weak
      .map((it) => {
        const l = itemLabel(it.key);
        return `<li><a href="${escapeHtml(l.href)}">
          <span class="rv-glyph${l.wide ? " is-wide" : ""}" lang="ja">${escapeHtml(l.glyph)}</span>
          <span class="rv-text">${l.textHtml || escapeHtml(l.text)}</span>
          <span class="rv-miss">missed ${it.w}×</span>
        </a></li>`;
      })
      .join("")}</ul>
      <a class="btn primary hw-cta" href="#/quiz/review">${icon("replay", 16)} Review these</a>`,
  };
}

function kanaMosaicHtml(script) {
  const t = kanaTable("basic", script);
  const cells = [];
  for (let r = 0; r < 5; r++) {
    t.cols.forEach((col) => {
      const cell = col[r];
      if (!cell) {
        cells.push(`<span class="mz-cell is-blank" aria-hidden="true"></span>`);
        return;
      }
      const st = charStatus("kana", cell[0]);
      cells.push(`<a class="mz-cell st-${st}" href="#/kana/${encodeURIComponent(cell[0])}" lang="ja" aria-label="${escapeHtml(`${cell[0]} ${cell[1]}, ${st}`)}">${escapeHtml(cell[0])}</a>`);
    });
  }
  const n = t.extra[0];
  const nSt = charStatus("kana", n[0]);
  return `<div class="mz-block">
    <p class="mz-title">${script === "kata" ? "Katakana" : "Hiragana"}</p>
    <div class="mz-kana">${cells.join("")}</div>
    <div class="mz-n"><a class="mz-cell st-${nSt}" href="#/kana/${encodeURIComponent(n[0])}" lang="ja" aria-label="${escapeHtml(`${n[0]} n, ${nSt}`)}">${escapeHtml(n[0])}</a></div>
  </div>`;
}

const MOSAIC_LEGEND = `<p class="mz-legend"><span class="st-learned"></span> learned <span class="st-seen"></span> practiced <span class="st-new"></span> not yet</p>`;

function wKana() {
  return { body: `<div class="mz-pair">${kanaMosaicHtml("hira")}${kanaMosaicHtml("kata")}</div>${MOSAIC_LEGEND}` };
}

function wKanji() {
  const kanji = levelKanji();
  const tiles = kanji.map((k) => {
    const st = charStatus("kanji", k.k);
    return `<a class="mz-cell st-${st}" href="#/kanji/${encodeURIComponent(k.k)}" lang="ja" aria-label="${escapeHtml(`${k.k} ${k.m[0]}, ${st}`)}">${escapeHtml(k.k)}</a>`;
  }).join("");
  const learned = kanji.filter((k) => isCharLearned("kanji", k.k)).length;
  return {
    head: `<span class="hw-head-num">${learned}/${kanji.length}</span>`,
    body: `<div class="mz-kanji">${tiles}</div>${MOSAIC_LEGEND}`,
  };
}

function wStats() {
  const groups = [
    { label: "Kana", prefix: "kana:" },
    { label: "Kanji", prefix: "kanji:" },
    { label: "Words", prefix: "vocab:" },
    { label: "Grammar", prefix: "gram:" },
  ].map((g) => {
    let c = 0;
    let w = 0;
    Object.entries(progress.items).forEach(([k, v]) => {
      if (k.startsWith(g.prefix)) {
        c += v.c;
        w += v.w;
      }
    });
    return { ...g, c, w, n: c + w };
  });
  const c = groups.reduce((s, g) => s + g.c, 0);
  const n = groups.reduce((s, g) => s + g.n, 0);
  if (!n) return { body: `<p class="hw-empty">No answers yet. Take a quiz and your accuracy shows up here.</p>` };
  const pct = Math.round((c / n) * 100);
  return {
    body: `<div class="hw-split">
      ${meterHtml(pct, `${pct}%`, `of ${n}`)}
      <ul class="hw-bars">${groups
        .map(
          (g) => `<li><span class="hw-bar-label">${g.label}</span>${progressBarHtml(g.c, g.n || 1, g.label)}<span class="hw-bar-num">${g.n ? `${Math.round((g.c / g.n) * 100)}%` : "–"}</span></li>`
        )
        .join("")}</ul>
    </div>`,
  };
}

function wRecent() {
  const recent = Object.entries(progress.writing)
    .sort((a, b) => b[1].t - a[1].t)
    .slice(0, 8);
  if (!recent.length) {
    return { body: `<p class="hw-empty">Nothing written yet. Open any kana or kanji and draw it with your Pencil or finger.</p>` };
  }
  return {
    body: `<div class="rw-grid">${recent
      .map(([ch, w]) => {
        const kind = kanjiLevelOf(ch) ? "kanji" : "kana";
        return `<a class="rw-item" href="#/${kind}/${encodeURIComponent(ch)}" aria-label="${escapeHtml(`${ch}, best ${w.best} misses`)}">
          <span class="rw-glyph" data-char="${escapeHtml(ch)}"><span lang="ja">${escapeHtml(ch)}</span></span>
          <small class="${w.best === 0 ? "is-clean" : ""}">${w.best === 0 ? "clean" : `${w.best} miss${w.best === 1 ? "" : "es"}`}</small>
        </a>`;
      })
      .join("")}</div>`,
    mount(el) {
      loadStrokesForChars(recent.map(([ch]) => ch))
        .then(() => {
          el.querySelectorAll(".rw-glyph[data-char]").forEach((g) => {
            if (strokesFor(g.dataset.char)) g.innerHTML = strokesSvg(g.dataset.char, "rw-svg");
          });
        })
        .catch(() => {});
    },
  };
}

function wKanjiDay() {
  const kanji = levelKanji();
  if (!kanji.length) return { body: `<p class="hw-empty">Kanji are still loading.</p>` };
  const k = kanji[(dayIndex() * 7) % kanji.length];
  const kun = k.kun.split(/\s+/).filter(Boolean)[0];
  const on = k.on.split(/\s+/).filter(Boolean)[0];
  return {
    head: `<button type="button" class="hw-icon-btn" data-action="kanjiday-replay" aria-label="Replay stroke order">${icon("play", 16)}</button>`,
    body: `<div class="hw-split">
      <div class="kd-box" id="kd-box"><span class="kd-text" lang="ja">${escapeHtml(k.k)}</span></div>
      <div class="hw-day-text">
        <strong>${escapeHtml(k.m.join(", "))}</strong>
        <small lang="ja">${[on ? toKatakana(on) : "", kun ? kun.replace(".", "") : ""].filter(Boolean).join(" · ")}</small>
        ${k.ex.length ? `<small lang="ja">${escapeHtml(k.ex[0][0])} (${escapeHtml(k.ex[0][1])}) ${escapeHtml(k.ex[0][2])}</small>` : ""}
        <a class="chip" href="#/kanji/${encodeURIComponent(k.k)}">${icon("pencil", 14)}<span>Practice</span></a>
      </div>
    </div>`,
    mount(el) {
      let io = null;
      let gone = false;
      loadStrokeData([k.level])
        .then(() => {
          const box = el.querySelector("#kd-box");
          if (gone || !box || !strokesFor(k.k)) return;
          box.innerHTML = strokesSvg(k.k, "kd-svg");
          /* Play the stroke order once per Home visit (not on in-place
             refreshes), when the card is actually on screen. */
          if (kanjiDayPlayedVisit === routeVisit) return;
          const svg = box.querySelector(".kd-svg");
          const play = () => {
            kanjiDayPlayedVisit = routeVisit;
            playStrokes(svg);
          };
          if (!("IntersectionObserver" in window)) return play();
          io = new IntersectionObserver(
            (entries) => {
              if (!entries.some((e) => e.isIntersecting)) return;
              io.disconnect();
              io = null;
              play();
            },
            { threshold: 0.6 }
          );
          io.observe(svg);
        })
        .catch(() => {});
      return () => {
        gone = true;
        io?.disconnect();
      };
    },
  };
}

/** routeVisit (app.js) of the Home visit the kanji of the day last played in. */
let kanjiDayPlayedVisit = -1;

/** Draw a stroke-order SVG's strokes in order, once (CSS: .kd-svg.is-playing). */
function playStrokes(svg) {
  if (!svg || prefersReducedMotion()) return;
  svg.classList.remove("is-playing");
  void svg.getBoundingClientRect(); // restart the animation if it's mid-way
  svg.classList.add("is-playing");
  /* Back to the plain drawn state afterwards, so moving the card (drag to
     reorder re-inserts it) doesn't start the animation again. */
  svg.lastElementChild?.addEventListener("animationend", () => svg.classList.remove("is-playing"), { once: true });
}

function wWordDay() {
  const all = [];
  ORDER.forEach((c) => DATA[c].words.forEach((w) => !/[\/ ～~]/.test(w.jp) && all.push(w)));
  /* Words with a picture make the nicest card; levels without emoji use any word. */
  const withEmoji = all.filter((w) => w.e);
  const words = withEmoji.length ? withEmoji : all;
  if (!words.length) return { body: `<p class="hw-empty">Words are still loading.</p>` };
  const w = words[(dayIndex() * 13) % words.length];
  return {
    body: `<div class="hw-split">
      <div class="wd-emoji${w.e ? "" : " is-glyph"}" aria-hidden="true"${w.e ? "" : ' lang="ja"'}>${escapeHtml(w.e || wordDisplay(w)[0])}</div>
      <div class="hw-day-text">
        <strong class="wd-jp" lang="ja">${escapeHtml(wordDisplay(w))}</strong>
        <small>${w.k ? `<span lang="ja">${escapeHtml(w.jp)}</span> · ` : ""}${escapeHtml(w.r)}</small>
        <span class="wd-en">${escapeHtml(w.en)}</span>
        ${speakBtnHtml(w.jp, true)}
      </div>
    </div>`,
  };
}

function wHeatmap() {
  const weeks = 52;
  const today = new Date();
  const end = new Date(today);
  end.setDate(today.getDate() + (6 - ((today.getDay() + 6) % 7))); /* Sunday of this week */
  const start = new Date(end);
  start.setDate(end.getDate() - weeks * 7 + 1);
  const cells = [];
  let studiedDays = 0;
  for (let i = 0; i < weeks * 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const key = isoDay(d);
    const n = progress.daily[key]?.n || 0;
    const studied = n > 0 || progress.days.includes(key);
    if (studied) studiedDays += 1;
    const level = !studied ? 0 : n >= 30 ? 4 : n >= 15 ? 3 : n >= 5 ? 2 : 1;
    const future = d > today;
    cells.push(`<span class="hm-cell lvl-${level}${future ? " is-future" : ""}" title="${escapeHtml(`${d.toLocaleDateString()}: ${n}`)}"></span>`);
  }
  return {
    head: `<span class="hw-head-num">${studiedDays} days</span>`,
    body: `<div class="hm">
        <div class="hm-days" aria-hidden="true"><span>M</span><span></span><span>W</span><span></span><span>F</span><span></span><span>S</span></div>
        <div class="hm-scroll"><div class="hm-grid" role="img" aria-label="Study activity over the last ${weeks} weeks: ${studiedDays} days">${cells.join("")}</div></div>
      </div>
      <p class="mz-legend hm-legend">Last ${weeks} weeks · Less <span class="hm-cell lvl-0"></span><span class="hm-cell lvl-1"></span><span class="hm-cell lvl-2"></span><span class="hm-cell lvl-3"></span><span class="hm-cell lvl-4"></span> More</p>`,
    mount(el) {
      const sc = el.querySelector(".hm-scroll");
      if (sc) sc.scrollLeft = sc.scrollWidth;
    },
  };
}

const HOME_WIDGETS = [
  { id: "next", title: "Up next", jp: "つぎ", desc: "Pick up where you left off, or the next thing to learn", render: wNext },
  {
    id: "readiness",
    get title() {
      return `${state.jlptLevel} readiness`;
    },
    jp: "じゅんび",
    get desc() {
      return state.jlptLevel === "N5" ? "One number for kana, kanji, words and grammar together" : "One number for kanji, words and grammar together";
    },
    render: wReadiness,
  },
  { id: "week", title: "This week", jp: "こんしゅう", desc: "Which days you studied, and your streak", render: wWeek },
  { id: "review", title: "Needs review", jp: "ふくしゅう", desc: "What you miss most, with a quick review quiz", render: wReview },
  { id: "areas", title: "Study areas", jp: "ぶんや", desc: "A progress card for each section", full: true, render: wAreas },
  { id: "goal", title: "Daily goal", jp: "もくひょう", desc: "A target for each day", render: wGoal },
  { id: "kanjiday", title: "Kanji of the day", jp: "きょうのかんじ", desc: "A new kanji every day, with its stroke order", render: wKanjiDay },
  {
    id: "wordday",
    title: "Word of the day",
    jp: "きょうのことば",
    get desc() {
      return `A new ${state.jlptLevel} word every day, with audio`;
    },
    render: wWordDay,
  },
  { id: "stats", title: "Quiz accuracy", jp: "せいかいりつ", desc: "How often you're right, by area", render: wStats },
  { id: "recent", title: "Recently written", jp: "さいきん", desc: "Your latest kana and kanji, in your strokes", render: wRecent },
  { id: "kana", title: "Kana map", jp: "かな", desc: "Every kana, colored by how well you know it", full: true, render: wKana },
  {
    id: "kanji",
    title: "Kanji map",
    jp: "かんじ",
    get desc() {
      return `All ${levelKanji().length} ${state.jlptLevel} kanji at a glance`;
    },
    full: true,
    render: wKanji,
  },
  { id: "heatmap", title: "Activity", jp: "きろく", desc: "Your last year of study, day by day", full: true, render: wHeatmap },
];

/** Saved layout, with unknown ids dropped and new widgets appended (off). */
function homeLayout() {
  const known = new Map(HOME_WIDGETS.map((w) => [w.id, w]));
  const saved = Array.isArray(state.homeLayout) ? state.homeLayout : null;
  if (!saved) return HOME_WIDGETS.map((w) => ({ id: w.id, on: HOME_DEFAULT_ON.includes(w.id) }));
  const out = [];
  const seen = new Set();
  saved.forEach((e) => {
    if (e && known.has(e.id) && !seen.has(e.id)) {
      out.push({ id: e.id, on: !!e.on });
      seen.add(e.id);
    }
  });
  HOME_WIDGETS.forEach((w) => {
    if (!seen.has(w.id)) out.push({ id: w.id, on: false });
  });
  return out;
}

function homeWidgetsHtml() {
  const mounts = [];
  const html = homeLayout()
    .filter((e) => e.on)
    .map((e) => {
      const w = HOME_WIDGETS.find((x) => x.id === e.id);
      let r;
      try {
        r = w.render();
      } catch (err) {
        console.error(err);
        r = { body: `<p class="hw-empty">This widget couldn't load.</p>` };
      }
      if (r.mount) mounts.push([w.id, r.mount]);
      return `<section class="hw hw-${w.id}${w.full ? " hw-full" : ""}${r.bare ? " hw-bare" : ""}" data-widget="${w.id}" aria-labelledby="hw-${w.id}-t">
        <header class="hw-head">
          <h2 id="hw-${w.id}-t">${escapeHtml(w.title)} <span lang="ja">${escapeHtml(w.jp)}</span></h2>
          <span class="hw-head-tools">
            ${r.head || ""}
            <button type="button" class="hw-grip" aria-label="Move ${escapeHtml(w.title)}: drag, or use the arrow keys">${icon("grip", 16)}</button>
          </span>
        </header>
        <div class="hw-body">${r.body}</div>
      </section>`;
    })
    .join("");
  return {
    html: html || `<p class="hw-empty hw-none">Your home page is empty. <button type="button" class="chip" data-action="home-customize">${icon("sparkles", 14)}<span>Pick widgets</span></button></p>`,
    /* A widget's mount may return a cleanup; it runs when Home unmounts. */
    mount(root) {
      const cleanups = [];
      mounts.forEach(([id, fn]) => {
        const el = root.querySelector(`[data-widget="${id}"]`);
        const done = el && fn(el);
        if (typeof done === "function") cleanups.push(done);
      });
      cleanups.push(setupHomeGrid(root.querySelector(".hw-grid")));
      return () => cleanups.forEach((fn) => fn());
    },
  };
}

/* ---------- Layout: fill gaps, drag to reorder ---------- */

/** A half-width widget left alone in a row (before a full-width one, or at the
 * end) stretches across the rest of the row, so there are no empty holes. */
function balanceHomeGrid(grid) {
  const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
  const items = [...grid.children].filter(
    (el) => (el.classList.contains("hw") || el.classList.contains("hw-ph")) && !el.classList.contains("is-dragging")
  );
  items.forEach((el) => {
    if (!el.classList.contains("hw-full")) el.style.gridColumn = "";
  });
  if (cols < 2) return;
  let used = 0;
  let last = null;
  const closeRow = () => {
    if (used > 0 && used < cols && last) last.style.gridColumn = `span ${1 + cols - used}`;
    used = 0;
    last = null;
  };
  items.forEach((el) => {
    if (el.classList.contains("hw-full")) {
      closeRow();
      return;
    }
    used += 1;
    last = el;
    if (used === cols) {
      used = 0;
      last = null;
    }
  });
  closeRow();
}

function saveHomeOrder(grid) {
  const ids = [...grid.children].filter((el) => el.dataset && el.dataset.widget).map((el) => el.dataset.widget);
  const off = homeLayout().filter((e) => !e.on && !ids.includes(e.id));
  state.homeLayout = [...ids.map((id) => ({ id, on: true })), ...off];
  state.homeSetupDone = true;
  saveState();
}

/**
 * Drag widgets by their grip (finger, Pencil or mouse). The dragged card
 * follows the pointer, a dashed placeholder marks where it will land, the
 * other cards slide out of the way, and the page scrolls near the edges.
 * Arrow keys on a focused grip move the card too. Returns a cleanup function.
 */
function setupHomeGrid(grid) {
  if (!grid) return () => {};
  const reduced = prefersReducedMotion();
  const balance = () => balanceHomeGrid(grid);
  balance();
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(balance) : null;
  ro?.observe(grid);
  let drag = null;

  const inFlow = () => [...grid.children].filter((c) => (c.classList.contains("hw") && !c.classList.contains("is-dragging")) || c.classList.contains("hw-ph"));
  const snapshot = () => new Map(inFlow().filter((c) => c.classList.contains("hw")).map((el) => [el, el.getBoundingClientRect()]));
  const flip = (before) => {
    if (reduced) return;
    before.forEach((r0, el) => {
      const r1 = el.getBoundingClientRect();
      const dx = r0.left - r1.left;
      const dy = r0.top - r1.top;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
      }
    });
  };

  function begin() {
    const el = drag.el;
    const r = el.getBoundingClientRect();
    drag.offX = drag.x - r.left;
    drag.offY = drag.y - r.top;
    drag.started = true;
    const ph = document.createElement("div");
    ph.className = `hw-ph${el.classList.contains("hw-full") ? " hw-full" : ""}`;
    ph.style.height = `${r.height}px`;
    grid.insertBefore(ph, el);
    drag.ph = ph;
    el.classList.add("is-dragging");
    Object.assign(el.style, { position: "fixed", left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, margin: "0" });
    document.documentElement.classList.add("is-dragging-widget");
    balance();
    const tick = () => {
      if (!drag || !drag.started) return;
      const edge = 80;
      if (drag.cy < edge) window.scrollBy(0, -Math.ceil((edge - drag.cy) / 6));
      else if (drag.cy > window.innerHeight - edge) window.scrollBy(0, Math.ceil((drag.cy - (window.innerHeight - edge)) / 6));
      drag.raf = requestAnimationFrame(tick);
    };
    drag.cy = drag.y;
    drag.raf = requestAnimationFrame(tick);
  }

  function place(x, y) {
    const el = drag.el;
    el.style.left = `${x - drag.offX}px`;
    el.style.top = `${y - drag.offY}px`;
    const under = document.elementFromPoint(x, y);
    const target = under && under.closest ? under.closest(".hw") : null;
    if (!target || target === el || target.parentNode !== grid) return;
    const tr = target.getBoundingClientRect();
    const pr = drag.ph.getBoundingClientRect();
    const sameRow = Math.abs(tr.top - pr.top) < 12;
    const after = sameRow ? x > tr.left + tr.width / 2 : y > tr.top + tr.height / 2;
    const order = inFlow().filter((c) => c !== drag.ph);
    const idx = order.indexOf(target) + (after ? 1 : 0);
    const next = order[idx] || null;
    if (drag.ph.nextElementSibling === next || (next && next === drag.ph)) return;
    const current = inFlow();
    const desired = order.slice();
    desired.splice(idx, 0, drag.ph);
    if (desired.every((c, i) => c === current[i])) return;
    const before = snapshot();
    grid.insertBefore(drag.ph, next);
    balance();
    flip(before);
  }

  function end() {
    const d = drag;
    drag = null;
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    if (!d || !d.started) return;
    cancelAnimationFrame(d.raf);
    const finish = () => {
      d.ph.replaceWith(d.el);
      d.el.classList.remove("is-dragging");
      ["position", "left", "top", "width", "height", "margin"].forEach((k) => (d.el.style[k] = ""));
      document.documentElement.classList.remove("is-dragging-widget");
      balance();
      saveHomeOrder(grid);
      d.grip.focus({ preventScroll: true });
    };
    const to = d.ph.getBoundingClientRect();
    if (reduced || typeof d.el.animate !== "function") {
      finish();
      return;
    }
    d.el.animate([{ left: d.el.style.left, top: d.el.style.top }, { left: `${to.left}px`, top: `${to.top}px` }], { duration: 180, easing: "ease-out" }).onfinish = finish;
  }

  function onMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.started) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
      begin();
    }
    e.preventDefault();
    drag.cy = e.clientY;
    place(e.clientX, e.clientY);
  }

  function onUp(e) {
    if (drag && e.pointerId === drag.id) end();
  }

  function onDown(e) {
    const grip = e.target.closest(".hw-grip");
    if (!grip || drag || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault();
    drag = { el: grip.closest(".hw"), grip, id: e.pointerId, x: e.clientX, y: e.clientY, started: false };
    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  }

  function onKey(e) {
    const grip = e.target.closest && e.target.closest(".hw-grip");
    if (!grip) return;
    const dir = e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : 0;
    if (!dir) return;
    e.preventDefault();
    e.stopPropagation();
    const el = grip.closest(".hw");
    const order = inFlow();
    const i = order.indexOf(el);
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    const before = snapshot();
    if (dir < 0) grid.insertBefore(el, order[j]);
    else grid.insertBefore(el, order[j].nextElementSibling);
    balance();
    flip(before);
    saveHomeOrder(grid);
    grip.focus({ preventScroll: true });
    el.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  }

  grid.addEventListener("pointerdown", onDown);
  grid.addEventListener("keydown", onKey);
  return () => {
    ro?.disconnect();
    grid.removeEventListener("pointerdown", onDown);
    grid.removeEventListener("keydown", onKey);
    if (drag) end();
    document.documentElement.classList.remove("is-dragging-widget");
  };
}

/* ---------- Customize sheet (<dialog id="home-edit">) ---------- */

let homeEditDirty = false;

function homeEditBodyHtml() {
  const layout = homeLayout();
  const rows = layout
    .map((e, i) => {
      const w = HOME_WIDGETS.find((x) => x.id === e.id);
      return `<li class="hw-pick${e.on ? " is-on" : ""}">
        <button type="button" class="hw-pick-main" role="switch" aria-checked="${e.on}" data-action="hw-toggle" data-key="${w.id}">
          <span class="switch${e.on ? " on" : ""}" aria-hidden="true"><span></span></span>
          <span class="set-row-text"><span class="set-row-label">${escapeHtml(w.title)} <span class="hw-pick-jp" lang="ja">${escapeHtml(w.jp)}</span></span><span class="set-row-desc">${escapeHtml(w.desc)}</span></span>
        </button>
        <span class="hw-pick-move">
          <button type="button" class="hw-icon-btn" data-action="hw-move" data-key="${w.id}" data-value="up" aria-label="Move ${escapeHtml(w.title)} up"${i === 0 ? " disabled" : ""}>${icon("up", 16)}</button>
          <button type="button" class="hw-icon-btn" data-action="hw-move" data-key="${w.id}" data-value="down" aria-label="Move ${escapeHtml(w.title)} down"${i === layout.length - 1 ? " disabled" : ""}>${icon("down", 16)}</button>
        </span>
      </li>`;
    })
    .join("");
  const goalSeg = segmentedHtml(
    "set-goal",
    [10, 20, 30, 50].map((n) => ({ value: String(n), label: String(n) })),
    String(state.dailyGoal),
    "Daily goal"
  );
  return `<form method="dialog" class="set-sheet">
    <header class="set-head">
      <h2 id="home-edit-title">Customize home <span lang="ja">ホーム</span></h2>
      <button class="icon-btn" value="close" aria-label="Done">${icon("x", 18)}</button>
    </header>
    <p class="set-intro">Turn on what you want to see. Change the order with the arrows here, or drag a card by its handle on Home.</p>
    <ul class="hw-pick-list">${rows}</ul>
    <div class="set-row"><span class="set-row-text"><span class="set-row-label">Daily goal</span><span class="set-row-desc">Items to study each day</span></span>${goalSeg}</div>
    <div class="set-actions">
      <button type="button" class="btn" data-action="hw-reset">${icon("replay", 16)} Reset to default</button>
      <button class="btn primary" value="close">Done</button>
    </div>
  </form>`;
}

function homeEditDialog() {
  return document.getElementById("home-edit");
}

function refreshHomeEdit() {
  const dlg = homeEditDialog();
  if (!dlg) return;
  const focusKey = focusKeyOf(document.activeElement);
  const scroll = dlg.scrollTop;
  dlg.innerHTML = homeEditBodyHtml();
  dlg.scrollTop = scroll;
  if (focusKey) {
    const match = [...dlg.querySelectorAll(`[data-action="${CSS.escape(focusKey.action)}"]`)].find(
      (e) => (focusKey.key === undefined || e.dataset.key === focusKey.key) && (focusKey.value === undefined || e.dataset.value === focusKey.value)
    );
    const target = match && !match.disabled ? match : dlg.querySelector(`[data-key="${focusKey.key}"]`);
    target?.focus({ preventScroll: true });
    /* Keep a row that was just moved in view (below the sticky header). */
    if (focusKey.action === "hw-move") target?.closest(".hw-pick")?.scrollIntoView({ block: "nearest" });
  }
}

function openHomeEdit() {
  const dlg = homeEditDialog();
  if (!dlg || dlg.open) return;
  settingsDialog()?.open && settingsDialog().close();
  dlg.innerHTML = homeEditBodyHtml();
  homeEditDirty = true;
  if (typeof dlg.showModal === "function") dlg.showModal();
  else dlg.setAttribute("open", "");
}

function updateHomeLayout(fn) {
  const layout = homeLayout();
  fn(layout);
  state.homeLayout = layout;
  homeEditDirty = true;
  saveState();
  refreshHomeEdit();
}

function setupHomeEditDialog() {
  const dlg = homeEditDialog();
  if (!dlg) return;
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener("close", () => {
    state.homeSetupDone = true;
    saveState();
    if (homeEditDirty && currentView?.section === "home") rerenderView();
    homeEditDirty = false;
  });
}

/** Remember the last study page for "Up next" → Continue. */
function noteLastStudy(route) {
  const [a, b] = route.parts;
  let label = null;
  if ((a === "kana" || a === "kanji") && b && b !== "drill") label = `Write ${b}`;
  else if (a === "kana" && b === "drill") label = "Kana typing drill";
  else if (a === "grammar" && b && grammarById(b)) label = `Grammar: ${grammarById(b).title}`;
  else if (a === "quiz" && b && QUIZ_KINDS[b] && b !== "review") label = `${QUIZ_KINDS[b].title} quiz`;
  if (!label) return;
  state.lastStudy = { href: `#${route.key}`, label, t: Date.now() };
}
