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

/* The imo wordmark (assets/imo-typeface.svg), one color via currentColor. Sized in em, so it
   follows the text around it; the visible word is hidden from screen readers, which read the label. */
const WORDMARK_PATHS = [
  "M227.017,1135.34C220.962,1137.36 216.925,1138.37 214.907,1138.37C209.861,1138.37 204.563,1136.6 199.012,1133.07C193.462,1129.54 189.173,1125.25 186.145,1120.2C102.382,957.722 60.501,785.655 60.501,604C60.501,555.559 63.528,506.614 69.584,457.163C70.593,449.09 74.125,442.025 80.18,435.97C86.235,429.915 93.804,426.888 102.887,426.888L214.907,431.429L320.872,435.97C329.955,435.97 337.776,439.502 344.336,446.567C350.895,453.631 353.671,461.705 352.662,470.787C348.625,507.118 346.606,546.981 346.606,590.376C346.606,746.801 379.91,887.078 446.516,1011.21C449.544,1015.25 451.058,1020.29 451.058,1026.35C451.058,1039.47 443.993,1049.05 429.865,1055.11L345.093,1088.41C294.633,1109.61 255.275,1125.25 227.017,1135.34ZM30.225,180.14C30.225,130.69 47.886,88.304 83.208,52.982C118.529,17.661 160.915,-0 210.366,-0C259.816,-0 302.202,17.661 337.524,52.982C372.845,88.304 390.506,130.69 390.506,180.14C390.506,229.591 373.098,271.977 338.281,307.298C303.463,342.62 260.825,360.281 210.366,360.281C160.915,360.281 118.529,342.62 83.208,307.298C47.886,271.977 30.225,229.591 30.225,180.14Z",
  "M1114.71,1118.45L960.304,1115.43C949.203,1115.43 940.625,1111.89 934.569,1104.83C928.514,1097.77 925.991,1087.17 927.001,1073.04C932.046,1034.69 938.354,973.131 945.923,888.359C953.492,803.587 957.276,750.1 957.276,727.898C957.276,718.815 953.744,714.274 946.68,714.274C940.625,714.274 936.588,717.301 934.569,723.357C926.496,741.522 915.395,784.16 901.266,851.272C887.137,918.383 878.559,958.498 875.532,971.617C858.376,1052.35 849.797,1091.71 849.797,1089.69C845.761,1106.85 835.164,1115.43 818.008,1115.43L521.306,1118.45C512.223,1118.45 504.402,1115.93 497.842,1110.89C491.283,1105.84 488.003,1098.78 488.003,1089.69C488.003,1034.19 477.406,935.287 456.213,792.991C435.02,650.695 416.855,552.803 401.717,499.316C399.699,491.243 401.969,483.169 408.529,475.096C415.089,467.022 423.414,462.481 433.506,461.472L516.765,449.361L671.171,429.682L674.198,429.682C683.281,429.682 691.355,432.205 698.419,437.251C705.483,442.297 709.52,448.857 710.529,456.93L716.584,534.133C716.584,538.17 718.603,540.189 722.639,540.189C726.676,540.189 729.704,538.675 731.722,535.647C770.071,489.224 811.701,451.884 856.609,423.627C901.518,395.37 943.652,381.241 983.011,381.241C1049.62,381.241 1113.2,423.627 1173.75,508.399C1178.79,514.454 1183.34,517.482 1187.37,517.482C1192.42,517.482 1197.97,514.454 1204.02,508.399C1247.42,465.004 1288.54,430.187 1327.4,403.948C1366.25,377.709 1405.86,364.589 1446.23,364.589C1465.4,364.589 1483.57,368.122 1500.73,375.186C1548.16,394.361 1582.97,421.609 1605.18,456.93C1627.38,492.252 1641.26,529.592 1646.81,568.95C1652.36,608.309 1657.15,668.86 1661.19,750.605L1677.84,1109.37L1677.84,1110.89C1677.84,1118.96 1674.31,1125.77 1667.24,1131.32C1660.18,1136.87 1652.61,1139.14 1644.54,1138.13L1559.76,1133.59C1449.76,1128.55 1388.7,1125.52 1376.6,1124.51C1368.52,1124.51 1361.46,1121.48 1355.4,1115.43C1349.35,1109.37 1346.32,1101.8 1346.32,1092.72L1346.32,1018.55C1346.32,885.332 1344.3,792.991 1340.26,741.522C1340.26,736.476 1338.75,732.692 1335.72,730.169C1332.69,727.646 1329.67,726.384 1326.64,726.384C1322.6,726.384 1319.07,727.898 1316.04,730.926C1313.02,733.953 1311.5,737.99 1311.5,743.036C1308.47,772.302 1304.94,857.074 1300.91,997.352C1299.9,1013.5 1299.39,1029.39 1299.39,1045.04C1299.39,1060.68 1298.89,1075.56 1297.88,1089.69C1297.88,1098.78 1294.35,1106.09 1287.28,1111.64C1280.22,1117.19 1271.64,1119.97 1261.55,1119.97L1114.71,1118.45Z",
  "M2034.45,1138.37C1963.94,1138.37 1902.76,1118.92 1850.91,1080.04C1799.07,1041.15 1759.4,990.604 1731.93,928.387C1704.45,866.171 1690.71,799.807 1690.71,729.296C1690.71,661.895 1702.89,599.42 1727.26,541.87C1751.63,484.32 1787.4,438.436 1834.58,404.217C1881.76,369.998 1938.02,352.888 2003.34,352.888C2092.52,352.888 2168.22,388.663 2230.43,460.211C2263.62,499.615 2289.28,548.091 2307.43,605.641C2325.57,663.191 2334.64,721.519 2334.64,780.624C2334.64,844.914 2322.98,904.279 2299.65,958.718C2276.32,1013.16 2242.1,1056.71 2196.99,1089.37C2151.89,1122.04 2097.7,1138.37 2034.45,1138.37ZM1980.01,651.526C1984.16,680.56 1988.83,715.038 1994.01,754.96C1999.2,794.882 2002.83,830.397 2004.9,861.505C2005.94,871.874 2009.05,879.911 2014.23,885.614C2019.42,891.317 2025.64,894.169 2032.9,894.169C2041.19,894.169 2048.19,890.799 2053.89,884.058C2059.6,877.318 2061.93,868.245 2060.89,856.839C2052.6,773.884 2044.3,703.891 2036.01,646.86C2034.97,635.453 2031.6,626.38 2025.9,619.64C2020.19,612.9 2013.71,609.53 2006.46,609.53C1999.2,609.53 1992.72,613.418 1987.01,621.195C1981.31,628.972 1978.98,639.083 1980.01,651.526Z",
];
function wordmarkHtml(className) {
  return `<span class="wordmark${className ? " " + className : ""}"><span class="sr-only">imo</span><svg viewBox="20 -10 2325 1159" fill="currentColor" aria-hidden="true" focusable="false">${WORDMARK_PATHS.map((d) => `<path d="${d}"/>`).join("")}</svg></span>`;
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
