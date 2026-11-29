/* Sentence markup used by grammar lessons (see grammar-n5.js header):
 *   "{私|わたし} は {学生|がくせい} です 。"
 * Spaces separate words; {kanji|reading} adds furigana; ___ is a blank.
 *
 * Exposes globals:
 *   jpPlain(markup)            -> "私は学生です。"        (display / TTS text)
 *   jpReading(markup)          -> "わたし は がくせい です 。" (kana, spaced)
 *   jpRomaji(markup)           -> "watashi wa gakusei desu."
 *   jpHtml(markup, opts)       -> escaped HTML with <ruby> furigana and blank slot
 *       opts.furigana (default true), opts.blank (HTML for ___), opts.fill (text for ___)
 */

const JP_RUBY_RE = /\{([^|{}]+)\|([^|{}]+)\}/g;

function jpPlain(markup, fill) {
  return String(markup ?? "")
    .replace(JP_RUBY_RE, "$1")
    .replace(/___/g, fill ?? "＿＿")
    .replace(/ /g, "");
}

function jpReading(markup, fill) {
  return String(markup ?? "")
    .replace(JP_RUBY_RE, "$2")
    .replace(/___/g, fill ?? "")
    .trim();
}

function jpRomaji(markup, fill) {
  /* A kanji read は or へ on its own ({歯|は}) is a word, not the particle wa / e:
   * pass its reading as katakana, which kanaToRomaji reads as plain "ha" / "he". */
  const m = String(markup ?? "").replace(/\{([^|{}]+)\|([はへ])\}/g, (_, base, r) => `{${base}|${r === "は" ? "ハ" : "ヘ"}}`);
  return kanaToRomaji(jpReading(m, fill));
}

function jpHtml(markup, opts) {
  const o = opts || {};
  const furigana = o.furigana !== false;
  const esc = typeof escapeHtml === "function" ? escapeHtml : (s) => String(s);
  let out = "";
  const src = String(markup ?? "").replace(/ /g, "");
  let last = 0;
  const parts = [];
  src.replace(JP_RUBY_RE, (m, base, reading, idx) => {
    parts.push({ text: src.slice(last, idx) });
    parts.push({ base, reading });
    last = idx + m.length;
    return m;
  });
  parts.push({ text: src.slice(last) });
  parts.forEach((p) => {
    if (p.base) {
      out += furigana
        ? `<ruby>${esc(p.base)}<rt>${esc(p.reading)}</rt></ruby>`
        : esc(p.base);
      return;
    }
    const segs = p.text.split("___");
    segs.forEach((seg, i) => {
      out += esc(seg);
      if (i < segs.length - 1) {
        out += o.fill != null
          ? `<span class="jp-blank is-filled">${esc(o.fill)}</span>`
          : (o.blank ?? `<span class="jp-blank" aria-label="blank"></span>`);
      }
    });
  });
  return out;
}
