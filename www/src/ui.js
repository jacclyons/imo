/* Shared UI helpers for the views (HTML-string builders, Lucide icons).
 * Depends on state.js (escapeHtml, supportsTTS). */

const ICON_PATHS = {
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  puzzle: '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  speaker: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  replay: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  hash: '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  grip: '<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  shuffle: '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  list: '<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',
  headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  keyboard: '<path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>',
  type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',
  sprout: '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  /* Lucide circle-letter-a / circle-letter-b: the A and B in grammar patterns. */
  letterA: '<path d="M15 14H9"/><circle cx="12" cy="12" r="10"/><path d="m8 16 3.453-7.648a.6.6 0 0 1 1.094 0L16 16"/>',
  letterB: '<path d="M9 12h4.846a2.24 2.24 0 011.523.586 2 2 0 01.001 2.828 2.24 2.24 0 01-1.524.586H9.5a.5.5 0 01-.5-.5v-7a.5.5 0 01.5-.5H13a2 2 0 010 4"/><circle cx="12" cy="12" r="10"/>',
};

/* Grammar placeholders A and B are drawn as circle-letter icons sized to the text.
 * abHtml(text) escapes text and swaps [A] / [B] (patterns, notes). With bare, a
 * standalone A or B counts too: used for titles like "A は B です", where a Latin
 * capital can only be a placeholder, so English notes ("A cat is alive") stay text. */
const AB_BRACKET_RE = /\[([AB])\]/g;
const AB_BARE_RE = /\[([AB])\]|(^|[^\w'’])([AB])(?![\w'’])/g;

function abIconHtml(letter) {
  return `<span class="ab-icon" role="img" aria-label="${letter}">${icon(letter === "A" ? "letterA" : "letterB", "1em")}</span>`;
}

function abHtml(text, bare) {
  const src = String(text ?? "");
  let out = "";
  let last = 0;
  for (const m of src.matchAll(bare ? AB_BARE_RE : AB_BRACKET_RE)) {
    const pre = m[2] || "";
    out += escapeHtml(src.slice(last, m.index + pre.length)) + abIconHtml(m[1] || m[3]);
    last = m.index + m[0].length;
  }
  return out + escapeHtml(src.slice(last));
}

/** A grammar lesson's title / meaning as HTML, with A and B as icons. The meaning
 *  ("A is B") only gets them when the title has them. */
function gramTitleHtml(lesson) {
  return abHtml(lesson?.title, true);
}
function gramMeaningHtml(lesson) {
  const has = /(^|[^\w'’])[AB](?![\w'’])/.test(String(lesson?.title || ""));
  return abHtml(lesson?.meaning, has);
}

function icon(name, size, strokeWidth) {
  const s = size || 18;
  return `<svg class="lucide" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth || 2.2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;
}

/* The imo brandmark (the sweet potato from imo-mark.svg), one color via currentColor. */
const BRANDMARK_PATHS = [
  "M988.861,167.778L988.863,167.796C986.338,224.162 978.384,309.386 954.965,402.18C937.984,391.763 920.373,381.98 902.256,373.079C900.741,372.385 899.163,371.816 897.584,371.375C895.817,370.68 893.986,370.049 892.156,369.418C836.858,351.112 778.404,379.014 730.619,425.474C681.887,472.816 638.52,544.398 610.618,628.734C582.717,712.998 574.763,796.324 585.62,863.425C586.062,866.139 586.567,868.854 587.072,871.568C568.449,879.837 549.639,887.286 530.764,894.04L481.842,909.884C359.382,945.612 241.028,952.556 169.066,952.619C142.617,952.682 122.605,931.787 123.805,905.338C129.671,773.844 165.077,493.437 347.701,318.65C530.325,143.79 811.985,120.686 943.6,120.497C970.112,120.497 990.06,141.329 988.861,167.778Z",
  "M981.475,478.926C1121.11,584.281 1214.34,736.533 1256.63,816.331C1267.43,836.72 1261.62,859.508 1243.75,871.186C1172.23,918.024 1018.21,996.236 808.501,977.804C820.558,969.345 832.3,959.561 843.41,948.766C892.142,901.359 935.509,829.776 963.411,745.506C991.312,661.235 999.202,577.847 988.408,510.815C986.641,499.894 984.305,489.227 981.465,478.936L981.475,478.926ZM764.374,460.242L764.374,460.257C807.424,418.406 847.509,405.717 876.925,415.502C906.341,425.224 930.96,459.31 940.492,518.522C949.897,576.463 943.396,651.833 917.388,730.298C891.443,808.697 851.675,873.084 809.634,913.988C766.583,955.84 726.499,968.465 697.083,958.744C667.667,949.022 643.048,914.935 633.453,855.661C624.111,797.705 630.612,722.397 656.62,643.933C682.564,565.471 722.269,501.146 764.374,460.242Z",
];
function brandmark(size) {
  const s = size || 22;
  return `<svg class="brandmark" width="${s}" height="${s}" viewBox="113 -30 1160 1160" fill="currentColor" aria-hidden="true">${BRANDMARK_PATHS.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
}

/* Kept for the vocab views (render.js) and older markup. */
function lucide(inner, size) {
  return `<svg class="lucide" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

function speakBtnHtml(text, large, label) {
  if (!supportsTTS()) return "";
  const t = escapeHtml(text);
  return `<button class="speak-btn${large ? " speak-btn-lg" : ""}" type="button" data-action="speak" data-text="${t}" aria-label="${escapeHtml(label || `Play pronunciation for ${text}`)}">${icon("speaker", large ? 18 : 14, 2.4)}</button>`;
}

function progressBarHtml(done, total, label) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return `<div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}" aria-label="${escapeHtml(label || "Progress")}">
    <div class="pbar-fill" style="width:${pct}%"></div>
  </div>`;
}

/** Segmented control. options: [{ value, label, icon? }] */
function segmentedHtml(name, options, value, ariaLabel) {
  return `<div class="seg" role="radiogroup" aria-label="${escapeHtml(ariaLabel || name)}">${options
    .map((o) => {
      const on = o.value === value;
      return `<button type="button" class="seg-btn${on ? " on" : ""}" role="radio" aria-checked="${on}" data-action="seg" data-seg="${escapeHtml(name)}" data-value="${escapeHtml(o.value)}">${o.icon ? icon(o.icon, 16) : ""}<span>${escapeHtml(o.label)}</span></button>`;
    })
    .join("")}</div>`;
}

/** Toggle chip (reuses .chip styles). */
function toggleChipHtml(action, on, labelOn, labelOff, iconName) {
  return `<button type="button" class="chip${on ? " on" : ""}" data-action="${escapeHtml(action)}" aria-pressed="${on}">${iconName ? icon(iconName, 15) : ""}<span>${escapeHtml(on ? labelOn : labelOff || labelOn)}</span></button>`;
}

function pageHeadHtml({ title, titleHtml, jp, sub, back, actions }) {
  const backHtml = back
    ? `<a class="back-link" href="${escapeHtml(back.href)}">${icon("left", 18)}<span>${escapeHtml(back.label)}</span></a>`
    : "";
  return `<header class="page-head">
    ${backHtml}
    <div class="page-head-row">
      <div class="page-head-text">
        <h1 class="page-title">${titleHtml || escapeHtml(title)}${jp ? ` <span class="page-title-jp" lang="ja">${escapeHtml(jp)}</span>` : ""}</h1>
        ${sub ? `<p class="page-sub">${sub}</p>` : ""}
      </div>
      ${actions ? `<div class="page-actions">${actions}</div>` : ""}
    </div>
  </header>`;
}

function shuffled(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Weighted sample without replacement. */
function weightedSample(items, n, weightOf) {
  const pool = items.map((it) => ({ it, w: Math.max(0.0001, weightOf(it)) }));
  const out = [];
  while (pool.length && out.length < n) {
    const total = pool.reduce((s, p) => s + p.w, 0);
    let r = Math.random() * total;
    let idx = 0;
    for (; idx < pool.length - 1; idx++) {
      r -= pool[idx].w;
      if (r <= 0) break;
    }
    out.push(pool.splice(idx, 1)[0].it);
  }
  return out;
}

function prefersReducedMotion() {
  return !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
}
