/* Stroke data loader + stroke geometry.
 *
 * src/data/strokes.json (kana + N5 kanji) and src/data/strokes-<level>.json
 * (N4 and up) are built by tools/build_strokes.py from KanjiVG
 * (https://kanjivg.tagaini.net, © Ulrich Apel, CC BY-SA 3.0). Coordinates
 * are KanjiVG's 109 × 109 box. Files load on demand and merge into one map.
 *
 * Exposes globals:
 *   loadStrokeData(levels?) -> Promise<void>   kana + N5, plus the given level(s)
 *                                               (default: the current level); idempotent
 *   loadStrokesForChars(chars) -> Promise<void> whatever those characters need
 *   loadPartsData()  -> Promise<void>     src/data/parts.json (tools/build_parts.py), once
 *   partsFor(ch)     -> { p?: [{ c, s, n?, sub?, also? }], in? } | null
 *   partName(c)      -> English name of a part, or ""
 *   expandRuns(runs) -> stroke indices from [[from, to], …]
 *   strokesFor(ch)   -> string[] | null   (SVG path "d" per stroke, in order)
 *   sampleStrokePath(d, n) -> [{x, y}]    (n points evenly spaced along the path)
 *   resamplePolyline(pts, n) -> [{x, y}]
 *   polylineLength(pts) -> number
 *   matchStroke(userPts, expectedPts) -> { dist, rev, start, end, lenRatio, expLen }
 */

const STROKE_BOX = 109;
const STROKE_DATA = {};
const strokeFileLoads = {};

function strokeFileFor(level) {
  return !level || level === "N5" ? "src/data/strokes.json" : `src/data/strokes-${String(level).toLowerCase()}.json`;
}

function loadStrokeFile(path) {
  if (!strokeFileLoads[path]) {
    strokeFileLoads[path] = fetch(path)
      .then((r) => {
        if (!r.ok) throw new Error(`${path} ${r.status}`);
        return r.json();
      })
      .then((json) => {
        Object.assign(STROKE_DATA, json.strokes || {});
      })
      .catch((err) => {
        delete strokeFileLoads[path];
        throw err;
      });
  }
  return strokeFileLoads[path];
}

function loadStrokeData(levels) {
  const list = levels === undefined ? [state.jlptLevel] : [].concat(levels);
  const files = new Set([strokeFileFor("N5"), ...list.filter(Boolean).map(strokeFileFor)]);
  return Promise.all([...files].map(loadStrokeFile)).then(() => {});
}

function loadStrokesForChars(chars) {
  const levels = new Set();
  [...chars].forEach((ch) => {
    const lv = kanjiLevelOf(ch);
    if (lv) levels.add(lv);
  });
  return loadStrokeData([...levels]);
}

/* Kanji parts: each kanji's building blocks (KanjiVG elements) with the strokes
 * each covers, other kanji sharing them, and the kanji that contain it. */
let PARTS_DATA = null;
let partsLoad = null;

function loadPartsData() {
  if (!partsLoad) {
    partsLoad = fetch("src/data/parts.json")
      .then((r) => {
        if (!r.ok) throw new Error(`parts.json ${r.status}`);
        return r.json();
      })
      .then((json) => {
        PARTS_DATA = json;
      })
      .catch((err) => {
        partsLoad = null;
        throw err;
      });
  }
  return partsLoad;
}

function partsFor(ch) {
  return PARTS_DATA?.kanji?.[ch] || null;
}

function partName(c) {
  return PARTS_DATA?.names?.[c] || "";
}

function expandRuns(runs) {
  const out = [];
  (runs || []).forEach(([a, b]) => {
    for (let i = a; i <= b; i++) out.push(i);
  });
  return out;
}

function strokesFor(ch) {
  return STROKE_DATA[ch] || null;
}

let measurePath = null;
function getMeasurePath() {
  if (measurePath && measurePath.isConnected) return measurePath;
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
  measurePath = document.createElementNS(NS, "path");
  svg.appendChild(measurePath);
  document.body.appendChild(svg);
  return measurePath;
}

const sampleCache = new Map();
function sampleStrokePath(d, n) {
  const key = `${n}|${d}`;
  const hit = sampleCache.get(key);
  if (hit) return hit;
  const p = getMeasurePath();
  p.setAttribute("d", d);
  const len = p.getTotalLength();
  const pts = [];
  for (let i = 0; i < n; i++) {
    const pt = p.getPointAtLength((len * i) / (n - 1));
    pts.push({ x: pt.x, y: pt.y });
  }
  pts.len = len;
  sampleCache.set(key, pts);
  return pts;
}

function polylineLength(pts) {
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  return L;
}

function resamplePolyline(pts, n) {
  if (!pts.length) return [];
  if (pts.length === 1) return Array.from({ length: n }, () => ({ ...pts[0] }));
  const total = polylineLength(pts);
  if (total === 0) return Array.from({ length: n }, () => ({ ...pts[0] }));
  const step = total / (n - 1);
  const out = [{ ...pts[0] }];
  let acc = 0;
  let target = step;
  for (let i = 1; i < pts.length && out.length < n - 1; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const seg = Math.hypot(b.x - a.x, b.y - a.y);
    while (seg > 0 && acc + seg >= target && out.length < n - 1) {
      const t = (target - acc) / seg;
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      target += step;
    }
    acc += seg;
  }
  while (out.length < n) out.push({ ...pts[pts.length - 1] });
  return out;
}

function meanPointDistance(a, b, reversed) {
  let sum = 0;
  const n = a.length;
  for (let i = 0; i < n; i++) {
    const q = reversed ? b[n - 1 - i] : b[i];
    sum += Math.hypot(a[i].x - q.x, a[i].y - q.y);
  }
  return sum / n;
}

/** Moving-average smoothing (window 2k+1) to take hand jitter out of a drawn stroke. */
function smoothPolyline(pts, k) {
  const r = k ?? 2;
  if (pts.length < 2 * r + 1) return pts.slice();
  return pts.map((_, i) => {
    let sx = 0;
    let sy = 0;
    let n = 0;
    for (let j = Math.max(0, i - r); j <= Math.min(pts.length - 1, i + r); j++) {
      sx += pts[j].x;
      sy += pts[j].y;
      n += 1;
    }
    /* Keep the real end points so start/end checks stay honest. */
    if (i === 0 || i === pts.length - 1) return { ...pts[i] };
    return { x: sx / n, y: sy / n };
  });
}

function centroid(pts) {
  let x = 0;
  let y = 0;
  pts.forEach((p) => {
    x += p.x;
    y += p.y;
  });
  return { x: x / pts.length, y: y / pts.length };
}

/** Mean cosine between matching segment directions: 1 = same way, -1 = reversed. */
function directionScore(a, b) {
  let sum = 0;
  let n = 0;
  for (let i = 1; i < a.length; i++) {
    const ax = a[i].x - a[i - 1].x;
    const ay = a[i].y - a[i - 1].y;
    const bx = b[i].x - b[i - 1].x;
    const by = b[i].y - b[i - 1].y;
    const la = Math.hypot(ax, ay);
    const lb = Math.hypot(bx, by);
    if (la < 1e-6 || lb < 1e-6) continue;
    sum += (ax * bx + ay * by) / (la * lb);
    n += 1;
  }
  return n ? sum / n : 1;
}

/**
 * Compare a drawn stroke to the expected one (both already resampled to the
 * same number of points, in the 109-unit box).
 */
function matchStroke(userPts, expPts) {
  const n = expPts.length;
  const expLen = expPts.len ?? polylineLength(expPts);
  const userLen = polylineLength(userPts);
  return {
    dist: meanPointDistance(userPts, expPts, false),
    rev: meanPointDistance(userPts, expPts, true),
    start: Math.hypot(userPts[0].x - expPts[0].x, userPts[0].y - expPts[0].y),
    end: Math.hypot(userPts[n - 1].x - expPts[n - 1].x, userPts[n - 1].y - expPts[n - 1].y),
    lenRatio: expLen ? userLen / expLen : 1,
    dir: directionScore(userPts, expPts),
    expLen,
  };
}
