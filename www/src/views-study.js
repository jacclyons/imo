/* Character study page (kana or kanji): writing pad + info panel.
 * Routes: #/kana/<char>, #/kanji/<char>. */

let currentPad = null;

function studyList(kind, ch) {
  if (kind === "kanji") return levelKanji(kanjiLevelOf(ch)).map((k) => k.k);
  const script = kanaScriptOf(ch) || "hira";
  return kanaItems(script, ["basic", "dakuten"]).map((it) => it.jp);
}

function studyHref(kind, ch) {
  return `#/${kind}/${encodeURIComponent(ch)}`;
}

function strokeCountLabel(n) {
  return `${n} stroke${n === 1 ? "" : "s"} · `;
}

function kunHtml(r) {
  const { stem, okuri } = splitKunReading(r);
  return `<span class="reading-chip" lang="ja">${escapeHtml(stem)}${okuri ? `<span class="okuri">${escapeHtml(okuri)}</span>` : ""}</span>`;
}

/* The whole kanji, small, with one part's strokes drawn darker. */
function partFigureHtml(strokes, runs) {
  const on = new Set(expandRuns(runs));
  const paths = strokes
    .map((d, i) => `<path d="${escapeHtml(d)}"${on.has(i) ? ' class="on"' : ""}/>`)
    .join("");
  return `<svg class="part-fig" viewBox="0 0 ${STROKE_BOX} ${STROKE_BOX}" aria-hidden="true" focusable="false">${paths}</svg>`;
}

function kanjiLinksHtml(chars) {
  return [...chars]
    .map((c) => `<a class="part-link" href="#/kanji/${encodeURIComponent(c)}" lang="ja">${escapeHtml(c)}</a>`)
    .join("");
}

function partGlyphHtml(c) {
  const glyph = `<span lang="ja">${escapeHtml(c)}</span>`;
  return kanjiLevelOf(c)
    ? `<a class="part-glyph is-kanji" href="#/kanji/${encodeURIComponent(c)}" aria-label="${escapeHtml(c)}: open this kanji">${glyph}</a>`
    : `<span class="part-glyph">${glyph}</span>`;
}

/** Inner HTML of the Parts card, or "" when there's nothing to show. */
function partsCardHtml(ch, strokes) {
  const rec = partsFor(ch);
  if (!rec) return "";
  const rows = (rec.p || [])
    .map((p) => {
      const name = partName(p.c);
      const subs = (p.sub || [])
        .map((s) => `<span class="part-sub-item"><span lang="ja">${escapeHtml(s.c)}</span>${partName(s.c) ? ` ${escapeHtml(partName(s.c))}` : ""}</span>`)
        .join("");
      return `<li class="part-row">
        ${strokes ? partFigureHtml(strokes, p.s) : ""}
        <div class="part-main">
          <div class="part-head">
            ${partGlyphHtml(p.c)}
            ${name ? `<span class="part-name">${escapeHtml(name)}</span>` : ""}
            ${p.n ? `<span class="part-count">× ${p.n}</span>` : ""}
          </div>
          ${subs ? `<div class="part-sub"><span class="part-label">Made of</span>${subs}</div>` : ""}
          ${p.also ? `<div class="part-also"><span class="part-label">Also in</span>${kanjiLinksHtml(p.also)}</div>` : ""}
        </div>
      </li>`;
    })
    .join("");
  const inside = rec.in
    ? `<div class="part-also part-inside"><span class="part-label">${rows ? "Inside" : "Found inside"}</span>${kanjiLinksHtml(rec.in)}</div>`
    : "";
  if (!rows && !inside) return "";
  return `<h2 class="info-h">Parts</h2>
    ${rows ? `<ul class="part-list">${rows}</ul>` : `<p class="part-basic"><span lang="ja">${escapeHtml(ch)}</span> is a basic building block. Spot it in other kanji:</p>`}
    ${inside}`;
}

function studyInfoKanji(k) {
  const group = kanjiGroupOf(k.k);
  const strokes = strokesFor(k.k);
  const on = k.on.split(/\s+/).filter(Boolean);
  const kun = k.kun.split(/\s+/).filter(Boolean);
  const onHtml = on.length
    ? on.map((r) => `<span class="reading-chip" lang="ja">${escapeHtml(toKatakana(r))}</span>`).join("")
    : `<span class="reading-none">none at ${escapeHtml(k.level)}</span>`;
  const kunHtmlStr = kun.length ? kun.map(kunHtml).join("") : `<span class="reading-none">none at ${escapeHtml(k.level)}</span>`;
  const examples = k.ex
    .map(
      ([w, r, en]) => `<li class="ex-row">
        <div class="ex-jp"><ruby lang="ja">${escapeHtml(w)}<rt>${escapeHtml(r)}</rt></ruby></div>
        <div class="ex-mid"><span class="ex-en">${escapeHtml(en)}</span>${state.showRomaji ? `<span class="ex-roma">${escapeHtml(kanaToRomaji(r))}</span>` : ""}</div>
        ${speakBtnHtml(w, false)}
      </li>`
    )
    .join("");
  return `<div class="info-card">
      <div class="info-hero">
        <span class="info-glyph" lang="ja">${escapeHtml(k.k)}</span>
        <div class="info-hero-text">
          <p class="info-meaning">${escapeHtml(k.m.join(", "))}</p>
          <p class="info-meta"><span id="info-strokes">${strokes ? strokeCountLabel(strokes.length) : ""}</span>${group ? escapeHtml(group.title) : ""}</p>
        </div>
        <span class="info-learned" id="info-learned"${isCharLearned("kanji", k.k) ? "" : " hidden"}>${icon("check", 14, 3)} Learned</span>
      </div>
      <dl class="readings">
        <div class="reading-row"><dt>On'yomi <span>音</span></dt><dd>${onHtml}</dd></div>
        <div class="reading-row"><dt>Kun'yomi <span>訓</span></dt><dd>${kunHtmlStr}</dd></div>
      </dl>
      <p class="reading-help">On'yomi come from Chinese and show up in compound words. Kun'yomi are native Japanese readings, often with kana endings (shown lighter).</p>
    </div>
    <div class="info-card" id="info-parts" hidden></div>
    ${examples ? `<div class="info-card">
      <h2 class="info-h">Example words</h2>
      <ul class="ex-list">${examples}</ul>
    </div>` : ""}
    ${group ? `<a class="btn info-quiz" href="#/quiz/kanji-meaning?g=${encodeURIComponent(group.id)}">${icon("target", 16)} Quiz “${escapeHtml(group.title)}”</a>` : ""}`;
}

function studyInfoKana(item) {
  const other = item.script === "kata" ? toHiragana(item.jp) : toKatakana(item.jp);
  const otherScript = item.script === "kata" ? "hira" : "kata";
  const words = vocabStartingWith(item.jp, 5);
  const wordsHtml = words.length
    ? `<ul class="ex-list">${words
        .map(
          (w) => `<li class="ex-row">
            <div class="ex-jp" lang="ja">${w.k ? rubyWordHtml(w.k, w.jp) : escapeHtml(w.jp)}</div>
            <div class="ex-mid"><span class="ex-en">${escapeHtml(w.en)}</span>${state.showRomaji ? `<span class="ex-roma">${escapeHtml(w.r)}</span>` : ""}</div>
            ${speakBtnHtml(w.jp, false)}
          </li>`
        )
        .join("")}</ul>`
    : `<p class="reading-none">No ${escapeHtml(state.jlptLevel)} words start with ${escapeHtml(item.jp)}.</p>`;
  return `<div class="info-card">
      <div class="info-hero">
        <span class="info-glyph" lang="ja">${escapeHtml(item.jp)}</span>
        <div class="info-hero-text">
          <p class="info-meaning info-roma">${escapeHtml(item.roma)}</p>
          <p class="info-meta">${kanaScriptName(item.script)} · ${escapeHtml(KANA_GROUP_LABELS[item.group])}</p>
        </div>
        <span class="info-learned" id="info-learned"${isCharLearned("kana", item.jp) ? "" : " hidden"}>${icon("check", 14, 3)} Learned</span>
      </div>
      <div class="info-actions">
        ${supportsTTS() ? `<button type="button" class="btn" data-action="speak" data-text="${escapeHtml(item.jp)}">${icon("speaker", 16)} Hear it</button>` : ""}
        <a class="btn" href="${studyHref("kana", other)}" data-script="${otherScript}"><span lang="ja">${escapeHtml(other)}</span> in ${kanaScriptName(otherScript)}</a>
      </div>
    </div>
    <div class="info-card">
      <h2 class="info-h">Words that start with <span lang="ja">${escapeHtml(item.jp)}</span></h2>
      ${wordsHtml}
    </div>`;
}

function viewStudy(kind, ch) {
  const kanji = kind === "kanji" ? kanjiByChar(ch) : null;
  const kana = kind === "kana" ? kanaItemFor(ch) : null;
  if ((kind === "kanji" && !kanji) || (kind === "kana" && (!kana || kana.group === "yoon"))) {
    return viewNotFound(kind === "kanji" ? "#/kanji" : "#/kana");
  }
  if (kana) state.kanaScript = kana.script;
  const list = studyList(kind, ch);
  const pos = list.indexOf(ch);
  const prev = list[(pos - 1 + list.length) % list.length];
  const next = list[(pos + 1) % list.length];
  const backHref = kind === "kanji" ? "#/kanji" : "#/kana";
  const backLabel = kind === "kanji" ? "Kanji" : "Kana";
  const modeSeg = segmentedHtml(
    "write-mode",
    [
      { value: "watch", label: "Watch", icon: "eye" },
      { value: "trace", label: "Trace", icon: "pencil" },
      { value: "write", label: "Write", icon: "sparkles" },
    ],
    state.writeMode,
    "Practice mode"
  );
  const info = kanji ? studyInfoKanji(kanji) : studyInfoKana(kana);
  return {
    section: kind,
    title: `${ch} · ${backLabel}`,
    html: `<div class="page study-page" data-kind="${kind}">
      <div class="study-top">
        <a class="back-link" href="${backHref}">${icon("left", 18)}<span>${backLabel}</span></a>
        <div class="study-nav">
          <a class="icon-btn" href="${studyHref(kind, prev)}" aria-label="Previous: ${escapeHtml(prev)}" data-nav-key="prev">${icon("left", 20)}</a>
          <span class="study-pos">${pos + 1} / ${list.length}</span>
          <a class="icon-btn" href="${studyHref(kind, next)}" aria-label="Next: ${escapeHtml(next)}" data-nav-key="next">${icon("right", 20)}</a>
        </div>
      </div>
      <div class="study-grid">
        <section class="study-pad-card" aria-label="Writing practice">
          <div class="pad-toolbar">
            ${modeSeg}
            <div class="pad-tools">
              ${supportsTTS() ? `<button type="button" class="icon-btn" data-action="speak" data-text="${escapeHtml(ch)}" aria-label="Hear ${escapeHtml(ch)} (S)" title="Hear it (S)">${icon("speaker", 18)}</button>` : ""}
              <button type="button" class="icon-btn" data-action="pad-play" aria-label="Show stroke order (R)" title="Show stroke order (R)">${icon("play", 18)}</button>
              <button type="button" class="icon-btn" data-action="pad-hint" aria-label="Hint for the next stroke (H)" title="Hint (H)">${icon("bulb", 18)}</button>
              <button type="button" class="icon-btn" data-action="pad-clear" aria-label="Start over (C)" title="Start over (C)">${icon("replay", 18)}</button>
              <button type="button" class="icon-btn${state.showStrokeNumbers ? " on" : ""}" data-action="pad-numbers" aria-pressed="${state.showStrokeNumbers}" aria-label="Show stroke numbers" title="Stroke numbers">${icon("hash", 18)}</button>
            </div>
          </div>
          <div class="pad-host" id="pad-host"><div class="pad-loading">Loading strokes…</div></div>
          <div class="pad-status" id="pad-status" role="status" aria-live="polite"></div>
          <div class="pad-done" id="pad-done" hidden>
            <div class="pad-done-actions">
              <button type="button" class="btn" data-action="pad-again">${icon("replay", 16)} Again</button>
              <button type="button" class="btn" data-action="pad-mode-write" id="pad-try-write">${icon("sparkles", 16)} From memory</button>
              <a class="btn primary" href="${studyHref(kind, next)}">Next <span lang="ja">${escapeHtml(next)}</span> ${icon("arrowRight", 16)}</a>
            </div>
          </div>
        </section>
        <aside class="study-info">${info}</aside>
      </div>
    </div>`,
    mount(root) {
      if (kind === "kana" && supportsTTS()) speak(ch);
      const host = root.querySelector("#pad-host");
      const statusEl = root.querySelector("#pad-status");
      const doneEl = root.querySelector("#pad-done");
      if (kind === "kanji") {
        Promise.all([loadStrokesForChars([ch]), loadPartsData()])
          .then(() => {
            const card = root.querySelector("#info-parts");
            if (!card || !card.isConnected) return;
            const html = partsCardHtml(ch, strokesFor(ch));
            card.innerHTML = html;
            card.hidden = !html;
          })
          .catch((err) => console.warn("Kanji parts unavailable", err));
      }
      loadStrokesForChars([ch])
        .then(() => {
          if (!host.isConnected) return;
          const strokes = strokesFor(ch);
          if (!strokes) {
            host.innerHTML = `<div class="pad-loading">No stroke data for ${escapeHtml(ch)}.</div>`;
            return;
          }
          const countEl = root.querySelector("#info-strokes");
          if (countEl) countEl.textContent = strokeCountLabel(strokes.length);
          currentPad = new WritingPad(host, {
            mode: state.writeMode,
            showNumbers: state.showStrokeNumbers,
            snapStrokes: state.snapStrokes,
            onStatus({ tone, message }) {
              statusEl.textContent = message;
              statusEl.dataset.tone = tone;
              if (tone !== "done") doneEl.hidden = true;
            },
            onComplete({ mistakes, total }) {
              const firstTime = recordWriting(ch, mistakes);
              if (firstTime || mistakes <= 1) bumpToday();
              saveState();
              const learned = isCharLearned(kind, ch);
              const badge = document.getElementById("info-learned");
              if (badge) badge.hidden = !learned;
              root.querySelector("#pad-try-write").hidden = state.writeMode === "write";
              doneEl.hidden = false;
            },
          });
          currentPad.setCharacter(ch, strokes);
          if (state.writeMode === "watch") currentPad.play();
        })
        .catch((err) => {
          console.error(err);
          host.innerHTML = `<div class="pad-loading">Couldn't load stroke data. Check your connection and try again.</div>`;
        });
    },
    unmount() {
      currentPad?.destroy();
      currentPad = null;
    },
    prefetch() {
      return kanji ? kanji.ex.map((e) => e[0]) : vocabStartingWith(ch, 5).map((w) => w.jp);
    },
  };
}
