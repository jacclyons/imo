/* Kana tables. Hiragana is the source of truth; katakana is derived with
 * toKatakana() from romaji.js.
 *
 * Exposes globals:
 *   KANA_TABLES.{basic,dakuten,yoon} -> { colLabels, rowLabels, cols }
 *     cols[c][r] = [kana, romaji] | null   (column-major, like a printed chart)
 *   kanaTable(name, script)   -> same shape with kana in the requested script
 *   kanaItems(script, groups) -> [{ jp, roma, script, group }]
 *   KANA_ROMA_ALIASES         -> extra romaji accepted when typing
 */

const KANA_TABLES = {
  basic: {
    colLabels: ["∅", "k", "s", "t", "n", "h", "m", "y", "r", "w"],
    rowLabels: ["a", "i", "u", "e", "o"],
    cols: [
      [["あ", "a"], ["い", "i"], ["う", "u"], ["え", "e"], ["お", "o"]],
      [["か", "ka"], ["き", "ki"], ["く", "ku"], ["け", "ke"], ["こ", "ko"]],
      [["さ", "sa"], ["し", "shi"], ["す", "su"], ["せ", "se"], ["そ", "so"]],
      [["た", "ta"], ["ち", "chi"], ["つ", "tsu"], ["て", "te"], ["と", "to"]],
      [["な", "na"], ["に", "ni"], ["ぬ", "nu"], ["ね", "ne"], ["の", "no"]],
      [["は", "ha"], ["ひ", "hi"], ["ふ", "fu"], ["へ", "he"], ["ほ", "ho"]],
      [["ま", "ma"], ["み", "mi"], ["む", "mu"], ["め", "me"], ["も", "mo"]],
      [["や", "ya"], null, ["ゆ", "yu"], null, ["よ", "yo"]],
      [["ら", "ra"], ["り", "ri"], ["る", "ru"], ["れ", "re"], ["ろ", "ro"]],
      [["わ", "wa"], null, null, null, ["を", "wo"]],
    ],
    extra: [["ん", "n"]],
  },
  dakuten: {
    colLabels: ["g", "z", "d", "b", "p"],
    rowLabels: ["a", "i", "u", "e", "o"],
    cols: [
      [["が", "ga"], ["ぎ", "gi"], ["ぐ", "gu"], ["げ", "ge"], ["ご", "go"]],
      [["ざ", "za"], ["じ", "ji"], ["ず", "zu"], ["ぜ", "ze"], ["ぞ", "zo"]],
      [["だ", "da"], ["ぢ", "ji"], ["づ", "zu"], ["で", "de"], ["ど", "do"]],
      [["ば", "ba"], ["び", "bi"], ["ぶ", "bu"], ["べ", "be"], ["ぼ", "bo"]],
      [["ぱ", "pa"], ["ぴ", "pi"], ["ぷ", "pu"], ["ぺ", "pe"], ["ぽ", "po"]],
    ],
    extra: [],
  },
  yoon: {
    colLabels: ["k", "s", "c", "n", "h", "m", "r", "g", "j", "b", "p"],
    rowLabels: ["ya", "yu", "yo"],
    cols: [
      [["きゃ", "kya"], ["きゅ", "kyu"], ["きょ", "kyo"]],
      [["しゃ", "sha"], ["しゅ", "shu"], ["しょ", "sho"]],
      [["ちゃ", "cha"], ["ちゅ", "chu"], ["ちょ", "cho"]],
      [["にゃ", "nya"], ["にゅ", "nyu"], ["にょ", "nyo"]],
      [["ひゃ", "hya"], ["ひゅ", "hyu"], ["ひょ", "hyo"]],
      [["みゃ", "mya"], ["みゅ", "myu"], ["みょ", "myo"]],
      [["りゃ", "rya"], ["りゅ", "ryu"], ["りょ", "ryo"]],
      [["ぎゃ", "gya"], ["ぎゅ", "gyu"], ["ぎょ", "gyo"]],
      [["じゃ", "ja"], ["じゅ", "ju"], ["じょ", "jo"]],
      [["びゃ", "bya"], ["びゅ", "byu"], ["びょ", "byo"]],
      [["ぴゃ", "pya"], ["ぴゅ", "pyu"], ["ぴょ", "pyo"]],
    ],
    extra: [],
  },
};

/** Typing-drill synonyms (Nihon-shiki / IME spellings) for each Hepburn romaji. */
const KANA_ROMA_ALIASES = {
  shi: ["si"], chi: ["ti"], tsu: ["tu"], fu: ["hu"], ji: ["zi", "di"], zu: ["du"],
  wo: ["o"], n: ["nn"], sha: ["sya"], shu: ["syu"], sho: ["syo"],
  cha: ["tya", "cya"], chu: ["tyu", "cyu"], cho: ["tyo", "cyo"],
  ja: ["zya", "jya"], ju: ["zyu", "jyu"], jo: ["zyo", "jyo"],
};

const KANA_GROUP_LABELS = { basic: "Basic", dakuten: "Dakuten ゛゜", yoon: "Combinations" };

function kanaTable(name, script) {
  const t = KANA_TABLES[name];
  const conv = script === "kata" ? toKatakana : (s) => s;
  const mapCell = (cell) => (cell ? [conv(cell[0]), cell[1]] : null);
  return {
    colLabels: t.colLabels,
    rowLabels: t.rowLabels,
    cols: t.cols.map((col) => col.map(mapCell)),
    extra: t.extra.map(mapCell),
  };
}

/**
 * Flat list of kana in chart order (column by column, like reciting あいうえお).
 * @param {"hira"|"kata"} script
 * @param {string[]} [groups] defaults to basic + dakuten (single-character kana)
 */
function kanaItems(script, groups) {
  const out = [];
  (groups || ["basic", "dakuten"]).forEach((group) => {
    const t = kanaTable(group, script);
    t.cols.forEach((col) =>
      col.forEach((cell) => {
        if (cell) out.push({ jp: cell[0], roma: cell[1], script, group });
      })
    );
    t.extra.forEach((cell) => out.push({ jp: cell[0], roma: cell[1], script, group }));
  });
  return out;
}

function kanaScriptOf(ch) {
  const cp = String(ch ?? "").codePointAt(0);
  if (cp >= 0x3040 && cp <= 0x309f) return "hira";
  if (cp >= 0x30a0 && cp <= 0x30ff) return "kata";
  return null;
}

function kanaItemFor(ch) {
  const script = kanaScriptOf(ch);
  if (!script) return null;
  return kanaItems(script, ["basic", "dakuten", "yoon"]).find((it) => it.jp === ch) || null;
}

function romajiMatchesExpected(expectedRoma, rawInput) {
  const n = String(rawInput ?? "").trim().toLowerCase();
  if (!n) return false;
  const exp = String(expectedRoma).trim().toLowerCase();
  if (n === exp) return true;
  return (KANA_ROMA_ALIASES[exp] || []).includes(n);
}
