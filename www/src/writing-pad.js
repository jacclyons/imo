/* WritingPad — stroke-order practice on an SVG canvas (Apple Pencil, finger
 * or mouse). Depends on strokes.js.
 *
 *   const pad = new WritingPad(hostEl, {
 *     mode: "watch" | "trace" | "write",
 *     showNumbers: false,
 *     snapStrokes: true,   // false keeps the writer's own strokes instead of the clean ones
 *     onStatus({ index, total, tone, message }),  // tone: info | ok | bad | done
 *     onComplete({ mistakes, hints, total }),  // hints: strokes shown since the last reset
 *   });
 *   pad.setCharacter("日", strokesFor("日"));
 *   pad.play(); pad.hint(); pad.reset(); pad.setMode("write"); pad.destroy();
 *   pad.showDone();   // the whole character, finished, with drawing off (writing quizzes)
 *
 * Modes
 *   watch — animates the strokes in order; drawing is off.
 *   trace — faint full character underneath, the next stroke's start is marked.
 *   write — blank square; after two misses on a stroke the stroke is hinted.
 *
 * Each finished stroke is resampled and compared with the expected KanjiVG
 * stroke (mean point distance, start/end distance, length ratio). A good match
 * snaps to the clean stroke (or, with snapStrokes off, keeps the writer's own); a reversed match reports the wrong direction; a
 * match with a later stroke reports the stroke order.
 *
 * Palm rejection: after the first Apple Pencil ("pen") stroke, finger
 * touches on the pad are ignored, and only one pointer draws at a time.
 */

const WP_NS = "http://www.w3.org/2000/svg";
const WP_SAMPLES = 32;

function wpEl(name, attrs, parent) {
  const el = document.createElementNS(WP_NS, name);
  if (attrs) Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  if (parent) parent.appendChild(el);
  return el;
}

function wpReducedMotion() {
  return !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
}

class WritingPad {
  constructor(host, opts) {
    const o = opts || {};
    this.host = host;
    this.mode = o.mode || "trace";
    this.showNumbers = !!o.showNumbers;
    this.snapStrokes = o.snapStrokes !== false;
    this.onStatus = o.onStatus || (() => {});
    this.onComplete = o.onComplete || (() => {});
    this.strokes = [];
    this.samples = [];
    this.index = 0;
    this.mistakes = 0;
    this.missesHere = 0;
    this.hints = 0;
    this.done = false;
    this.penSeen = false;
    this.activeId = null;
    this.points = [];
    this.rafPending = false;
    this.animations = [];
    this.timers = [];
    this.build();
  }

  build() {
    this.host.classList.add("wp");
    this.host.innerHTML = "";
    const svg = wpEl("svg", {
      viewBox: `0 0 ${STROKE_BOX} ${STROKE_BOX}`,
      class: "wp-svg",
      role: "img",
      "aria-label": "Writing area",
    });
    const guides = wpEl("g", { class: "wp-guides", "aria-hidden": "true" }, svg);
    wpEl("line", { x1: 54.5, y1: 4, x2: 54.5, y2: 105 }, guides);
    wpEl("line", { x1: 4, y1: 54.5, x2: 105, y2: 54.5 }, guides);
    this.gGhost = wpEl("g", { class: "wp-ghost", "aria-hidden": "true" }, svg);
    this.gDone = wpEl("g", { class: "wp-done" }, svg);
    this.gAnim = wpEl("g", { class: "wp-anim", "aria-hidden": "true" }, svg);
    this.gHint = wpEl("g", { class: "wp-hint", "aria-hidden": "true" }, svg);
    this.gNums = wpEl("g", { class: "wp-nums", "aria-hidden": "true" }, svg);
    this.gMiss = wpEl("g", { class: "wp-miss", "aria-hidden": "true" }, svg);
    this.live = wpEl("path", { class: "wp-live", d: "" }, svg);
    this.svg = svg;
    this.host.appendChild(svg);

    this.handlers = {
      down: (e) => this.onDown(e),
      move: (e) => this.onMove(e),
      up: (e) => this.onUp(e),
      cancel: (e) => this.onCancel(e),
    };
    svg.addEventListener("pointerdown", this.handlers.down);
    svg.addEventListener("pointermove", this.handlers.move);
    svg.addEventListener("pointerup", this.handlers.up);
    svg.addEventListener("pointercancel", this.handlers.cancel);
    svg.addEventListener("lostpointercapture", this.handlers.cancel);
    /* iOS: stop the long-press magnifier / callout and any scroll that slips past touch-action. */
    this.preventTouch = (e) => {
      if (this.mode !== "watch") e.preventDefault();
    };
    svg.addEventListener("touchstart", this.preventTouch, { passive: false });
    svg.addEventListener("touchmove", this.preventTouch, { passive: false });
  }

  destroy() {
    this.stopAnimations();
    const svg = this.svg;
    if (!svg) return;
    svg.removeEventListener("pointerdown", this.handlers.down);
    svg.removeEventListener("pointermove", this.handlers.move);
    svg.removeEventListener("pointerup", this.handlers.up);
    svg.removeEventListener("pointercancel", this.handlers.cancel);
    svg.removeEventListener("lostpointercapture", this.handlers.cancel);
    svg.removeEventListener("touchstart", this.preventTouch);
    svg.removeEventListener("touchmove", this.preventTouch);
    this.svg = null;
  }

  setCharacter(ch, strokes) {
    this.char = ch;
    this.strokes = Array.isArray(strokes) ? strokes : [];
    this.samples = this.strokes.map((d) => sampleStrokePath(d, WP_SAMPLES));
    this.svg.setAttribute("aria-label", `Writing area for ${ch}, ${this.strokes.length} strokes`);
    this.reset();
  }

  setMode(mode) {
    this.mode = mode;
    this.reset();
    if (mode === "watch") this.play();
  }

  setSnapStrokes(on) {
    this.snapStrokes = !!on;
  }

  setShowNumbers(on) {
    this.showNumbers = !!on;
    this.renderNumbers();
  }

  /* ---------- rendering ---------- */

  reset() {
    this.stopAnimations();
    this.index = 0;
    this.mistakes = 0;
    this.missesHere = 0;
    this.hints = 0;
    this.done = false;
    this.points = [];
    this.activeId = null;
    this.offset = { x: 0, y: 0 };
    this.offsetSamples = [];
    this.live.setAttribute("d", "");
    this.gDone.innerHTML = "";
    this.gHint.innerHTML = "";
    this.gMiss.innerHTML = "";
    this.gAnim.innerHTML = "";
    this.host.classList.remove("wp-complete");
    this.host.dataset.mode = this.mode;
    this.renderGhost();
    this.renderNumbers();
    this.renderNextMarker();
    this.status("info", this.introMessage());
  }

  introMessage() {
    const n = this.strokes.length;
    if (!n) return "No stroke data for this character.";
    if (this.mode === "watch") return `${n} stroke${n === 1 ? "" : "s"}. Watch the order, then try Trace or Write.`;
    if (this.mode === "trace") return `Trace stroke 1 of ${n}. Start at the dot.`;
    return `Write it from memory: ${n} stroke${n === 1 ? "" : "s"}.`;
  }

  renderGhost() {
    this.gGhost.innerHTML = "";
    if (this.mode === "write") return;
    this.strokes.forEach((d, i) => wpEl("path", { d, "data-i": i }, this.gGhost));
  }

  renderNumbers() {
    this.gNums.innerHTML = "";
    this.samples.forEach((pts, i) => {
      const visible = this.showNumbers || (this.mode === "trace" && !this.done && i === this.index);
      if (!visible) return;
      const p0 = pts[0];
      const p1 = pts[Math.min(3, pts.length - 1)];
      let dx = p1.x - p0.x;
      let dy = p1.y - p0.y;
      const L = Math.hypot(dx, dy) || 1;
      dx /= L;
      dy /= L;
      /* Sit just behind the start point, nudged to the left/up side. */
      const x = Math.min(103, Math.max(6, p0.x - dx * 7 - dy * 3));
      const y = Math.min(105, Math.max(8, p0.y - dy * 7 + dx * 3 + 2));
      const t = wpEl("text", { x: x.toFixed(1), y: y.toFixed(1), "data-i": i }, this.gNums);
      t.textContent = String(i + 1);
    });
  }

  renderNextMarker() {
    this.gHint.querySelectorAll(".wp-start").forEach((n) => n.remove());
    if (this.done || this.mode !== "trace") return;
    const pts = this.samples[this.index];
    if (!pts) return;
    this.gGhost.querySelectorAll("path").forEach((p) =>
      p.classList.toggle("is-next", Number(p.dataset.i) === this.index)
    );
    wpEl("circle", { cx: pts[0].x, cy: pts[0].y, r: 3.4, class: "wp-start" }, this.gHint);
  }

  /** The writer's accepted stroke, as drawn (lightly smoothed), when snapping is off. */
  addOwnStroke(i, rawPts) {
    const pts = smoothPolyline(resamplePolyline(rawPts, 64), 1);
    return wpEl("path", { d: this.polyD(pts), "data-i": i, class: "wp-own" }, this.gDone);
  }

  addDoneStroke(i, animate) {
    const p = wpEl("path", { d: this.strokes[i], "data-i": i }, this.gDone);
    if (animate && !wpReducedMotion() && typeof p.animate === "function") {
      const L = this.samples[i].len || 50;
      p.style.strokeDasharray = `${L}`;
      p.animate([{ strokeDashoffset: L * 0.55 }, { strokeDashoffset: 0 }], {
        duration: 140,
        easing: "ease-out",
        fill: "forwards",
      });
    }
    return p;
  }

  flashMiss(pts) {
    const d = this.polyD(pts);
    const p = wpEl("path", { d }, this.gMiss);
    const t = window.setTimeout(() => p.remove(), wpReducedMotion() ? 250 : 650);
    this.timers.push(t);
  }

  polyD(pts) {
    if (!pts.length) return "";
    let d = `M${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
    if (pts.length === 1) return `${d}l0.01 0`;
    for (let i = 1; i < pts.length; i++) d += `L${pts[i].x.toFixed(2)} ${pts[i].y.toFixed(2)}`;
    return d;
  }

  status(tone, message) {
    this.onStatus({ index: this.index, total: this.strokes.length, tone, message, mistakes: this.mistakes });
  }

  /* ---------- animation ---------- */

  stopAnimations() {
    this.animations.forEach((a) => a.cancel?.());
    this.animations = [];
    this.timers.forEach((t) => window.clearTimeout(t));
    this.timers = [];
    if (this.gAnim) {
      this.gAnim.innerHTML = "";
      this.gAnim.classList.remove("is-fading");
    }
  }

  animateStroke(i, layer, delay, cls) {
    const L = this.samples[i].len || 50;
    const p = wpEl("path", { d: this.strokes[i], class: cls || "" }, layer);
    const dur = wpReducedMotion() ? 1 : Math.max(260, Math.min(760, L * 9));
    if (typeof p.animate !== "function") return { p, end: delay };
    p.style.strokeDasharray = `${L} ${L}`;
    p.style.strokeDashoffset = `${L}`;
    const a = p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], {
      duration: dur,
      delay,
      easing: "cubic-bezier(0.4, 0, 0.2, 1)",
      fill: "forwards",
    });
    this.animations.push(a);
    return { p, end: delay + dur };
  }

  /** Animate every stroke in order (Watch mode, or the replay button). */
  play() {
    if (!this.strokes.length) return;
    this.stopAnimations();
    if (this.mode !== "watch") {
      this.reset();
    }
    this.gDone.innerHTML = "";
    let t = 120;
    this.strokes.forEach((_, i) => {
      const { end } = this.animateStroke(i, this.gAnim, t, "wp-anim-stroke");
      const tid = window.setTimeout(() => this.status("info", `Stroke ${i + 1} of ${this.strokes.length}`), t);
      this.timers.push(tid);
      t = end + (wpReducedMotion() ? 0 : 160);
    });
    const done = window.setTimeout(() => {
      if (this.mode === "watch") {
        this.status("info", this.introMessage());
        return;
      }
      /* Trace / Write: the demo was a reminder, clear it so drawing starts fresh. */
      this.gAnim.classList.add("is-fading");
      const clear = window.setTimeout(() => {
        this.gAnim.innerHTML = "";
        this.gAnim.classList.remove("is-fading");
        this.status("info", this.introMessage());
      }, 450);
      this.timers.push(clear);
    }, t + 500);
    this.timers.push(done);
  }

  /** Show the next stroke (or the first one before any drawing). */
  hint() {
    if (this.done || !this.strokes.length || this.mode === "watch") return;
    this.hints += 1;
    this.gHint.querySelectorAll(".wp-hint-stroke").forEach((n) => n.remove());
    const { p, end } = this.animateStroke(this.index, this.gHint, 0, "wp-hint-stroke");
    const pts = this.samples[this.index];
    const dot = wpEl("circle", { cx: pts[0].x, cy: pts[0].y, r: 3.4, class: "wp-start wp-hint-dot" }, this.gHint);
    const tid = window.setTimeout(() => {
      p.classList.add("is-fading");
      dot.classList.add("is-fading");
      const rm = window.setTimeout(() => {
        p.remove();
        dot.remove();
        this.renderNextMarker();
      }, 600);
      this.timers.push(rm);
    }, end + 700);
    this.timers.push(tid);
    this.status("info", `Stroke ${this.index + 1}: start at the dot and follow the line.`);
  }

  /* ---------- input ---------- */

  toLocal(e) {
    const r = this.rect || this.svg.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * STROKE_BOX,
      y: ((e.clientY - r.top) / r.height) * STROKE_BOX,
    };
  }

  onDown(e) {
    if (this.mode === "watch" || this.done || !this.strokes.length) return;
    if (e.pointerType === "pen") this.penSeen = true;
    if (this.penSeen && e.pointerType === "touch") return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (this.activeId !== null) return;
    e.preventDefault();
    this.activeId = e.pointerId;
    try {
      this.svg.setPointerCapture(e.pointerId);
    } catch (_) {
      /* capture is best-effort */
    }
    this.rect = this.svg.getBoundingClientRect();
    this.points = [this.toLocal(e)];
    this.live.setAttribute("d", this.polyD(this.points));
    this.host.classList.add("is-drawing");
  }

  onMove(e) {
    if (e.pointerId !== this.activeId) return;
    e.preventDefault();
    const evs = typeof e.getCoalescedEvents === "function" ? e.getCoalescedEvents() : null;
    (evs && evs.length ? evs : [e]).forEach((ev) => {
      const p = this.toLocal(ev);
      const last = this.points[this.points.length - 1];
      if (!last || Math.hypot(p.x - last.x, p.y - last.y) > 0.35) this.points.push(p);
    });
    if (!this.rafPending) {
      this.rafPending = true;
      requestAnimationFrame(() => {
        this.rafPending = false;
        this.live.setAttribute("d", this.polyD(this.points));
      });
    }
  }

  onCancel(e) {
    if (e.pointerId !== this.activeId) return;
    this.activeId = null;
    this.points = [];
    this.live.setAttribute("d", "");
    this.host.classList.remove("is-drawing");
  }

  onUp(e) {
    if (e.pointerId !== this.activeId) return;
    e.preventDefault();
    this.activeId = null;
    this.host.classList.remove("is-drawing");
    try {
      this.svg.releasePointerCapture(e.pointerId);
    } catch (_) {
      /* already released */
    }
    const pts = this.points;
    this.points = [];
    this.live.setAttribute("d", "");
    this.evaluate(pts);
  }

  /* ---------- grading ---------- */

  tolerance(expLen) {
    return Math.max(10, Math.min(18, 8 + expLen * 0.12));
  }

  isMatch(m) {
    const tol = this.tolerance(m.expLen);
    /* Direction only means something once a stroke is longer than a dot. The
     * rev test catches V-shaped strokes, whose reversed segments still point
     * roughly the same way. */
    if (m.expLen > 8 && (m.dir < 0.3 || m.rev < m.dist * 0.6)) return false;
    const lenOk = m.expLen < 12 ? m.lenRatio < 3.5 : m.lenRatio > 0.45 && m.lenRatio < 2.4;
    return m.dist < tol && m.start < tol * 1.7 && m.end < tol * 1.7 && lenOk;
  }

  /**
   * Grade a drawn stroke against the expected one without changing state.
   * The writer's running offset (how far their strokes sit from the model,
   * learned from strokes already accepted) is removed first, so a character
   * written a little off-center still separates close parallel strokes.
   * @returns {{ ok: boolean, m: object, other: number, user: object[] }}
   */
  judge(rawPts) {
    const exp = this.samples[this.index];
    const smooth = smoothPolyline(resamplePolyline(rawPts, 64), 2);
    const drawn = resamplePolyline(smooth, WP_SAMPLES);
    const off = this.offset || { x: 0, y: 0 };
    const user = drawn.map((p) => ({ x: p.x - off.x, y: p.y - off.y }));
    const m = matchStroke(user, exp);
    let other = -1;
    let otherDist = Infinity;
    this.samples.forEach((s, j) => {
      if (j === this.index) return;
      const mj = matchStroke(user, s);
      if (this.isMatch(mj) && mj.dist < otherDist) {
        other = j;
        otherDist = mj.dist;
      }
    });
    /* Until one stroke is accepted we don't know where the writer is placing the
     * character, so only reject for a competitor that fits clearly better. */
    const first = !this.offsetSamples?.length;
    const beaten = other >= 0 && (first ? otherDist < m.dist * 0.5 : otherDist + 2.5 < m.dist);
    let ok = this.isMatch(m) && !beaten;
    if (!ok && first && !(other >= 0 && otherDist < 3)) {
      /* First stroke written off-center: judge its shape and direction with the
       * position re-centered, as long as the shift is moderate. */
      const cu = centroid(user);
      const ce = centroid(exp);
      const dx = cu.x - ce.x;
      const dy = cu.y - ce.y;
      if (Math.hypot(dx, dy) < 16) {
        const aligned = matchStroke(user.map((p) => ({ x: p.x - dx, y: p.y - dy })), exp);
        ok = this.isMatch(aligned);
      }
    }
    return { ok, m, other: ok ? -1 : other, drawn };
  }

  evaluate(rawPts) {
    if (this.done) return;
    const exp = this.samples[this.index];
    if (!exp) return;
    /* Ignore accidental taps unless the expected stroke is a dot. */
    if (polylineLength(rawPts) < 1.2 && (exp.len || 0) > 6) return;

    const { ok, m, other, drawn } = this.judge(rawPts);
    if (ok) {
      this.learnOffset(drawn, exp);
      this.accept(rawPts);
      return;
    }

    this.mistakes += 1;
    this.missesHere += 1;
    this.flashMiss(rawPts);

    const tol = this.tolerance(m.expLen);
    const n = this.index + 1;
    let message;
    if (m.expLen > 8 && (m.dir < -0.3 || m.rev < m.dist * 0.6) && m.rev < tol * 1.2) {
      message = `Right stroke, wrong direction. Start from the other end.`;
    } else if (other > this.index) {
      message = `That's stroke ${other + 1}. Draw stroke ${n} first.`;
    } else if (other >= 0) {
      message = `Stroke ${other + 1} is already done. Now stroke ${n}.`;
    } else if (m.start >= tol * 1.7) {
      message = `Stroke ${n} starts somewhere else. Try again.`;
    } else if (m.expLen >= 12 && m.lenRatio <= 0.45) {
      message = `Keep going. Stroke ${n} is longer.`;
    } else {
      message = `Not quite. Try stroke ${n} again.`;
    }
    this.status("bad", message);
    if (this.mode === "write" && this.missesHere >= 2) this.hint();
    else if (this.mode === "trace" && this.missesHere >= 3) this.hint();
  }

  /** Average offset between the writer's accepted strokes and the model (clamped). */
  learnOffset(drawn, exp) {
    const a = centroid(drawn);
    const b = centroid(exp);
    this.offsetSamples = this.offsetSamples || [];
    this.offsetSamples.push({ x: a.x - b.x, y: a.y - b.y });
    const sx = this.offsetSamples.reduce((s, o) => s + o.x, 0) / this.offsetSamples.length;
    const sy = this.offsetSamples.reduce((s, o) => s + o.y, 0) / this.offsetSamples.length;
    const clamp = (v) => Math.max(-14, Math.min(14, v));
    this.offset = { x: clamp(sx), y: clamp(sy) };
  }

  accept(rawPts) {
    this.gHint.querySelectorAll(".wp-hint-stroke, .wp-hint-dot").forEach((n) => n.remove());
    if (this.snapStrokes || !rawPts?.length) this.addDoneStroke(this.index, true);
    else this.addOwnStroke(this.index, rawPts);
    this.index += 1;
    this.missesHere = 0;
    window.nativeHaptics?.();
    if (this.index >= this.strokes.length) {
      this.finish();
      return;
    }
    this.renderNumbers();
    this.renderNextMarker();
    this.status("ok", `Nice! Stroke ${this.index + 1} of ${this.strokes.length}.`);
  }

  finish() {
    this.done = true;
    this.gHint.innerHTML = "";
    this.gGhost.querySelectorAll("path").forEach((p) => p.classList.remove("is-next"));
    this.renderNumbers();
    this.host.classList.add("wp-complete");
    const total = this.strokes.length;
    const msg =
      this.mistakes === 0
        ? `Perfect! All ${total} stroke${total === 1 ? "" : "s"} in order. 🎉`
        : `Done, with ${this.mistakes} miss${this.mistakes === 1 ? "" : "es"}. Once more for a clean run?`;
    this.status("done", msg);
    this.onComplete({ mistakes: this.mistakes, hints: this.hints, total });
  }

  /** The whole character as finished (in the done color), with drawing off. */
  showDone() {
    this.mode = "watch";
    this.reset();
    this.gGhost.innerHTML = "";
    this.strokes.forEach((_, i) => this.addDoneStroke(i, false));
    this.index = this.strokes.length;
    this.done = true;
    this.renderNumbers();
    this.host.classList.add("wp-complete");
  }
}
