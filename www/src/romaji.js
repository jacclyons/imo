/* Kana helpers: hiragana <-> katakana and kana -> romaji (wāpuro-style
 * Hepburn: long vowels are spelled the way the kana are, e.g. とうきょう →
 * toukyou, コーヒー → koohii, so beginners can map letters back to kana).
 *
 * Exposes globals:
 *   toHiragana(str), toKatakana(str), isKanaChar(ch), kanaToRomaji(str)
 *
 * kanaToRomaji treats space-separated tokens "は" / "へ" as particles
 * (wa / e). Grammar sentences are authored with spaces between words for
 * exactly this reason; Japanese display strips the spaces.
 */

const ROMAJI_WORD_EXCEPTIONS = {
  "こんにちは": "konnichiwa",
  "こんばんは": "konbanwa",
  "では": "dewa",
  "それでは": "soredewa",
  "じゃあ": "jaa",
};

const KANA_ROMAJI_DIGRAPHS = {
  きゃ: "kya", きゅ: "kyu", きょ: "kyo",
  しゃ: "sha", しゅ: "shu", しょ: "sho", しぇ: "she",
  ちゃ: "cha", ちゅ: "chu", ちょ: "cho", ちぇ: "che",
  にゃ: "nya", にゅ: "nyu", にょ: "nyo",
  ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo",
  みゃ: "mya", みゅ: "myu", みょ: "myo",
  りゃ: "rya", りゅ: "ryu", りょ: "ryo",
  ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo",
  じゃ: "ja", じゅ: "ju", じょ: "jo", じぇ: "je",
  ぢゃ: "ja", ぢゅ: "ju", ぢょ: "jo",
  びゃ: "bya", びゅ: "byu", びょ: "byo",
  ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo",
  /* Katakana-only combinations (written here in hiragana after toHiragana). */
  ふぁ: "fa", ふぃ: "fi", ふぇ: "fe", ふぉ: "fo",
  てぃ: "ti", でぃ: "di", とぅ: "tu", どぅ: "du",
  うぃ: "wi", うぇ: "we", うぉ: "wo",
  ゔぁ: "va", ゔぃ: "vi", ゔぇ: "ve", ゔぉ: "vo",
};

const KANA_ROMAJI_SINGLE = {
  あ: "a", い: "i", う: "u", え: "e", お: "o",
  か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko",
  さ: "sa", し: "shi", す: "su", せ: "se", そ: "so",
  た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to",
  な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no",
  は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho",
  ま: "ma", み: "mi", む: "mu", め: "me", も: "mo",
  や: "ya", ゆ: "yu", よ: "yo",
  ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro",
  わ: "wa", ゐ: "wi", ゑ: "we", を: "o", ん: "n",
  が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go",
  ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo",
  だ: "da", ぢ: "ji", づ: "zu", で: "de", ど: "do",
  ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo",
  ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po",
  ゔ: "vu",
  ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o",
  ゃ: "ya", ゅ: "yu", ょ: "yo", ゎ: "wa",
};

const ROMAJI_PUNCT = { "、": ", ", "。": ". ", "？": "? ", "！": "! ", "・": " ", "　": " ", "〜": "~", "（": "(", "）": ")" };

function toHiragana(str) {
  let out = "";
  for (const ch of String(str ?? "")) {
    const cp = ch.codePointAt(0);
    out += cp >= 0x30a1 && cp <= 0x30f6 ? String.fromCodePoint(cp - 0x60) : ch;
  }
  return out;
}

function toKatakana(str) {
  let out = "";
  for (const ch of String(str ?? "")) {
    const cp = ch.codePointAt(0);
    out += cp >= 0x3041 && cp <= 0x3096 ? String.fromCodePoint(cp + 0x60) : ch;
  }
  return out;
}

function isKanaChar(ch) {
  const cp = String(ch ?? "").codePointAt(0);
  return (cp >= 0x3041 && cp <= 0x309f) || (cp >= 0x30a0 && cp <= 0x30ff);
}

function kanaWordToRomaji(word) {
  if (ROMAJI_WORD_EXCEPTIONS[word]) return ROMAJI_WORD_EXCEPTIONS[word];
  const h = toHiragana(word);
  if (ROMAJI_WORD_EXCEPTIONS[h]) return ROMAJI_WORD_EXCEPTIONS[h];
  const chars = [...h];
  let out = "";
  let geminate = false;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const pair = ch + (chars[i + 1] || "");
    let syl = KANA_ROMAJI_DIGRAPHS[pair];
    if (syl) {
      i += 1;
    } else if (ch === "っ") {
      geminate = true;
      continue;
    } else if (ch === "ー") {
      const lastVowel = out.match(/[aeiou](?=[^aeiou]*$)/);
      out += lastVowel ? lastVowel[0] : "-";
      continue;
    } else {
      syl = KANA_ROMAJI_SINGLE[ch];
    }
    if (syl === undefined) {
      out += ROMAJI_PUNCT[ch] ?? ch;
      geminate = false;
      continue;
    }
    if (geminate) {
      out += syl.startsWith("ch") ? "t" : syl[0];
      geminate = false;
    }
    if (ch === "ん") {
      const next = chars[i + 1] || "";
      const nextRoma = KANA_ROMAJI_SINGLE[next] || "";
      out += /^[aeiouy]/.test(nextRoma) ? "n'" : "n";
      continue;
    }
    out += syl;
  }
  if (geminate) out += "'";
  return out;
}

/**
 * @param {string} str kana (hiragana and/or katakana), optionally space-separated words
 * @returns {string} romaji
 */
function kanaToRomaji(str) {
  const s = String(str ?? "").trim();
  if (!s) return "";
  if (ROMAJI_WORD_EXCEPTIONS[s]) return ROMAJI_WORD_EXCEPTIONS[s];
  return s
    .split(/[ 　]+/)
    .map((tok) => {
      if (tok === "は") return "wa";
      if (tok === "へ") return "e";
      if (tok === "を") return "o";
      return kanaWordToRomaji(tok);
    })
    .join(" ")
    .replace(/\s+([,.?!])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
}
