/* Yaki (やき), imo's garden eel. He leads the welcome tour (welcome.js) and
 * reacts in quizzes, practice and empty screens with a pose.
 *
 * He's hand-drawn, frame by frame. The full-size drawings are in yaki/ at the
 * repo root; tools/build_yaki.sh (npm run yaki) crops them all to the same 2:3
 * box and saves the app's copies as img/yaki/<frame>.webp.
 *
 *   rise  0-base (the empty burrow), 1 … 10, then he idles
 *   idle  main and main-alt, back and forth
 *   poses one frame each (YAKI_POSES), picked by yakiAnswerPose / yakiScorePose
 *
 * yakiHtml() draws him and animateYaki(root) starts every Yaki under root.
 * Each one stops by itself once it leaves the page or is hidden. A pose
 * doesn't animate; it just pops up out of the burrow once.
 */

const YAKI_NAME = "Yaki";

/** The rise, as [frame, ms on screen]. The empty burrow holds a moment, and
 *  frame 3 (eyes just over the sand) holds for a peek. */
const YAKI_RISE = [
  ["0-base", 500], ["1", 90], ["2", 90], ["3", 260], ["4", 80], ["5", 70],
  ["6", 70], ["7", 70], ["8", 70], ["9", 70], ["10", 80],
];
const YAKI_IDLE = ["main", "main-alt"];
/** How long each idle frame stays up, in ms. */
const YAKI_IDLE_MS = 500;

/**
 * One-frame poses:
 *   happy       a right answer; a round over 60% right
 *   starstruck  a perfect round, every fifth right answer in a row
 *   surprised   a so-so round, 40–60% right (an "eh" face, never for a win)
 *   sweat       a wrong answer; no search results
 *   shock       the third wrong answer in a row
 *   dizzy       a round under 40% right; a page that isn't there
 */
const YAKI_POSES = ["happy", "starstruck", "surprised", "sweat", "shock", "dizzy"];

function yakiSrc(frame) {
  return `img/yaki/${frame}.webp`;
}

function yakiStill() {
  return !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/** Fetch every frame early (during the launch animation) so the rise doesn't stall. */
function preloadYaki() {
  [...YAKI_RISE.map(([f]) => f), ...YAKI_IDLE].forEach((f) => {
    new Image().src = yakiSrc(f);
  });
}

/** Fetch and decode the poses (once, when the app is idle) so none pops in late. */
let yakiPosesWarm = false;
function preloadYakiPoses() {
  if (yakiPosesWarm) return;
  yakiPosesWarm = true;
  YAKI_POSES.forEach((f) => {
    const img = new Image();
    img.src = yakiSrc(f);
    img.decode?.().catch(() => {});
  });
}

/**
 * Yaki's reaction to a quiz answer.
 * @param {boolean} ok the answer was right
 * @param {number} streak answers in a row with this same result, this one included
 */
function yakiAnswerPose(ok, streak) {
  if (ok) return streak >= 5 && streak % 5 === 0 ? "starstruck" : "happy";
  return streak >= 3 ? "shock" : "sweat";
}

/** Yaki's reaction to a finished round, from the percent right (0–100). */
function yakiScorePose(pct) {
  if (pct >= 100) return "starstruck";
  if (pct > 60) return "happy";
  if (pct >= 40) return "surprised";
  return "dizzy";
}

/**
 * Yaki, standing in his burrow.
 * @param {{ height?: number, rise?: boolean, pose?: string, label?: string, className?: string }} [opts]
 *   height in CSS px (he's 2:3); rise = come up out of the burrow first;
 *   pose = one of YAKI_POSES instead of idling (it pops up once);
 *   label = alt text (omit when he's decoration next to text that says it all);
 *   className = extra classes for placing him.
 *   With reduced motion he just stands there.
 */
function yakiHtml(opts = {}) {
  const pose = YAKI_POSES.includes(opts.pose) ? opts.pose : "";
  const rise = !pose && !!opts.rise;
  let frames;
  if (pose) frames = [pose];
  else if (yakiStill()) frames = ["main"];
  else frames = [...(rise ? YAKI_RISE.map(([f]) => f) : []), ...YAKI_IDLE];
  const a11y = opts.label ? `role="img" aria-label="${escapeHtml(opts.label)}"` : `aria-hidden="true"`;
  const imgs = frames
    .map((f, i) => `<img src="${yakiSrc(f)}" alt="" draggable="false" data-frame="${f}"${i === 0 ? ` class="is-on"` : ""}>`)
    .join("");
  const cls = ["yaki", pose ? "is-pose" : "", opts.className || ""].filter(Boolean).join(" ");
  return `<span class="${cls}" data-yaki="${pose ? "pose" : rise ? "rise" : "idle"}" style="--yaki-h:${opts.height || 150}px" ${a11y}>${imgs}</span>`;
}

/** Start every Yaki under `root` that isn't playing yet. */
function animateYaki(root = document) {
  root.querySelectorAll(".yaki:not([data-playing])").forEach(playYaki);
}

function playYaki(el) {
  const imgs = new Map([...el.querySelectorAll("img")].map((img) => [img.dataset.frame, img]));
  if (imgs.size < 2) return;
  el.dataset.playing = "";
  let on = el.querySelector("img.is-on");
  const show = (frame) => {
    const img = imgs.get(frame);
    if (!img || img === on) return;
    img.classList.add("is-on");
    on?.classList.remove("is-on");
    on = img;
  };
  const steps = el.dataset.yaki === "rise" ? YAKI_RISE : [];
  let i = 0;
  let idle = 0;
  const tick = () => {
    if (!el.isConnected || !el.getClientRects().length) {
      delete el.dataset.playing;
      return;
    }
    if (i < steps.length) {
      const [frame, ms] = steps[i++];
      show(frame);
      setTimeout(tick, ms);
      return;
    }
    show(YAKI_IDLE[idle++ % YAKI_IDLE.length]);
    setTimeout(tick, YAKI_IDLE_MS);
  };
  /* Wait for every frame, so none pops in late. */
  Promise.all([...imgs.values()].map((img) => img.decode().catch(() => {}))).then(tick);
}
