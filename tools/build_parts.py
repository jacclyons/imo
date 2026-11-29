#!/usr/bin/env python3
"""Build www/src/data/parts.json: each kanji's building blocks, from KanjiVG.

Usage: python3 -I tools/build_parts.py <kanjivg-svg-dir> <chars-file> <kanji.json> <out.json>

  <kanjivg-svg-dir>  KanjiVG's kanji/ folder (<5-digit hex codepoint>.svg)
  <chars-file>       the app's kanji, every level, in level order (N5 first)
  <kanji.json>       github.com/davidluzgouveia/kanji-data (KANJIDIC meanings),
                     used for parts that are kanji in their own right

KanjiVG groups each kanji's strokes into named elements (kvg:element). For
every kanji we keep the top-level elements as its parts and one level of
sub-parts under each, with the 0-based stroke indices each covers so the app
can highlight them. Unnamed groups are flattened into their named children;
an element KanjiVG splits into pieces (kvg:part) is merged back together.
A part drawn more than once is one entry with a count `n`. `also` lists other
app kanji that contain the same part anywhere inside; `in` lists the app kanji
that contain this kanji itself. Parts with no name below or in KANJIDIC are
shown as just the shape.

Output stays under KanjiVG's licence: (c) Ulrich Apel, CC BY-SA 3.0.
"""
import json
import re
import sys
import xml.etree.ElementTree as ET

KVG = "{http://kanjivg.tagaini.net}"
SVG = "{http://www.w3.org/2000/svg}"

# Names for parts that are radical forms rather than kanji, or whose KANJIDIC
# meaning reads badly as a part. Standard Kangxi radical names.
PART_NAMES = {
    "亻": "person", "人": "person", "𠆢": "person (roof)", "儿": "legs", "入": "enter",
    "氵": "water", "冫": "ice", "扌": "hand", "忄": "heart", "⺗": "heart",
    "礻": "altar", "衤": "clothing", "⻖": "hill / village", "阝": "hill / village",
    "刂": "knife", "⺈": "knife", "攵": "strike", "夂": "go slowly", "辶": "walk", "⻌": "walk", "⻍": "walk",
    "廴": "long stride", "彳": "step", "宀": "roof", "冖": "cover", "亠": "lid",
    "广": "slanted roof", "厂": "cliff", "尸": "corpse / body", "疒": "sickness",
    "癶": "footsteps", "罒": "net", "⺲": "net", "耂": "old", "⺹": "old", "爫": "claw", "⺤": "claw",
    "灬": "fire", "⺣": "fire", "艹": "grass", "⺾": "grass", "⺮": "bamboo", "𥫗": "bamboo",
    "糸": "thread", "糹": "thread", "纟": "thread", "言": "say", "訁": "say", "讠": "say",
    "金": "gold / metal", "釒": "metal", "飠": "eat", "𩙿": "eat", "食": "eat",
    "犭": "dog", "牜": "cow", "⺧": "cow", "王": "king / jewel", "⺩": "jewel", "𤣩": "jewel",
    "月": "moon / flesh", "⺼": "flesh", "冂": "border", "凵": "open box", "匚": "box",
    "勹": "wrap", "匕": "spoon", "卜": "divination", "厶": "private", "丷": "horns",
    "⺌": "small", "⺍": "small", "龸": "crown", "⺊": "divination", "⺕": "snout", "彑": "snout",
    "丶": "dot", "丿": "slash", "乚": "hook", "乙": "second", "亅": "hook", "丨": "line",
    "一": "one", "二": "two", "十": "ten / cross", "口": "mouth", "囗": "enclosure",
    "土": "earth", "士": "samurai", "夕": "evening", "大": "big", "女": "woman", "子": "child",
    "寸": "inch", "小": "small", "山": "mountain", "川": "river", "巛": "river", "工": "craft",
    "己": "self", "巾": "cloth", "干": "dry", "幺": "short thread", "弓": "bow", "彡": "hair / ornament",
    "心": "heart", "戈": "halberd", "戸": "door", "手": "hand", "支": "branch", "文": "pattern",
    "斤": "axe", "方": "direction", "日": "sun / day", "曰": "say", "木": "tree", "欠": "yawn",
    "止": "stop", "歹": "death", "殳": "weapon", "毋": "mother", "比": "compare", "毛": "fur",
    "氏": "clan", "气": "steam", "水": "water", "火": "fire", "爪": "claw", "父": "father",
    "片": "slice", "牛": "cow", "犬": "dog", "玄": "dark", "瓦": "tile", "甘": "sweet",
    "生": "life", "用": "use", "田": "rice field", "疋": "bolt of cloth", "白": "white",
    "皮": "skin", "皿": "dish", "目": "eye", "矛": "spear", "矢": "arrow", "石": "stone",
    "示": "altar", "禾": "grain", "穴": "hole", "立": "stand", "米": "rice", "羊": "sheep",
    "⺶": "sheep", "⺷": "sheep", "羽": "feather", "老": "old", "而": "and", "耳": "ear", "聿": "brush",
    "肉": "meat", "臣": "retainer", "自": "self", "至": "arrive", "臼": "mortar", "舌": "tongue",
    "舟": "boat", "艮": "stopping", "色": "color", "虫": "insect", "血": "blood", "行": "go",
    "衣": "clothing", "西": "west", "覀": "cover", "襾": "cover", "見": "see", "角": "horn",
    "貝": "shell / money", "赤": "red", "走": "run", "足": "foot", "⻊": "foot", "身": "body",
    "車": "car / wheel", "辛": "bitter", "辰": "dragon", "酉": "sake jar", "里": "village",
    "門": "gate", "隹": "small bird", "雨": "rain", "⻗": "rain", "青": "blue", "非": "wrong",
    "面": "face", "革": "leather", "音": "sound", "頁": "head", "風": "wind", "飛": "fly",
    "首": "neck", "香": "fragrance", "馬": "horse", "骨": "bone", "高": "tall", "鬼": "demon",
    "魚": "fish", "鳥": "bird", "黒": "black", "八": "eight", "儿": "legs", "几": "table",
    "力": "power", "又": "again", "厶": "private", "久": "long time", "也": "also", "丁": "street",
    "𠂇": "left hand", "龰": "foot", "龶": "life", "七": "seven", "九": "nine", "乂": "mow", "ヨ": "snout", "⺀": "two dots", "𠂉": "gun", "龷": "two hands",
    "廾": "two hands", "井": "well", "中": "middle", "央": "center", "化": "change", "今": "now",
    "令": "orders", "兄": "older brother", "兑": "exchange", "共": "together", "其": "that",
    "円": "circle / yen", "冬": "winter", "列": "row", "勿": "not", "化": "change", "北": "north",
    "古": "old", "台": "stand", "司": "official", "各": "each", "合": "fit", "吉": "good luck",
    "向": "facing", "吾": "I (old)", "員": "member", "周": "around", "咅": "spit", "垂": "hang",
    "寺": "temple", "尚": "esteem", "己": "self", "旦": "dawn", "早": "early", "昔": "long ago",
    "者": "someone", "是": "just so", "未": "not yet", "末": "end", "東": "east", "果": "fruit",
    "此": "this", "求": "request", "由": "reason", "甲": "shell", "申": "say humbly", "免": "excuse",
    "勺": "ladle", "乍": "suddenly", "丙": "third", "并": "side by side", "曽": "formerly", "官": "official",
    "主": "master", "反": "against", "反": "against", "亡": "die", "斉": "equal", "童": "child",
    "里": "village", "重": "heavy", "首": "neck", "隹": "small bird", "黄": "yellow",
}

STROKE_RE = re.compile(r"-s(\d+)$")


def norm(el):
    """Name for an element: a variant form keeps its own glyph."""
    return el.get(KVG + "element")


def strokes_in(g):
    out = []
    for p in g.iter(SVG + "path"):
        m = STROKE_RE.search(p.get("id", ""))
        if m:
            out.append(int(m.group(1)) - 1)
    return sorted(out)


def named_children(g):
    """Direct named groups under g, flattening unnamed groups. Loose paths are skipped."""
    out = []
    for child in g:
        if child.tag != SVG + "g":
            continue
        if norm(child):
            out.append(child)
        else:
            out.extend(named_children(child))
    return out


def merge_parts(groups):
    """Join split elements (kvg:part) into one entry, kept at the first piece's place."""
    merged, seen = [], {}
    for g in groups:
        name = norm(g)
        key = (name, g.get(KVG + "number")) if g.get(KVG + "part") else None
        if key and key in seen:
            seen[key]["s"] = sorted(set(seen[key]["s"]) | set(strokes_in(g)))
            seen[key]["_els"].append(g)
            continue
        entry = {"c": name, "s": strokes_in(g), "_els": [g]}
        if key:
            seen[key] = entry
        merged.append(entry)
    return merged


def all_elements(g):
    return {norm(e) for e in g.iter(SVG + "g") if norm(e)}


def compress(idx):
    """[0,1,2,5] -> [[0,2],[5,5]] keeps the JSON small."""
    runs = []
    for i in idx:
        if runs and i == runs[-1][1] + 1:
            runs[-1][1] = i
        else:
            runs.append([i, i])
    return runs


def parse(svg_dir, ch):
    code = "%05x" % ord(ch)
    root = ET.parse(f"{svg_dir}/{code}.svg").getroot()
    top = next(g for g in root.iter(SVG + "g") if g.get("id") == f"kvg:{code}")
    total = len(strokes_in(top))
    level = top
    # A kanji drawn as one named element (e.g. 学's whole shape) has nothing to break down;
    # descend through single wrappers until there are 2+ parts.
    parts = merge_parts(named_children(level))
    while len(parts) == 1 and len(parts[0]["s"]) == total:
        parts = merge_parts([c for e in parts[0]["_els"] for c in named_children(e)])
    parts = [p for p in parts if p["c"] != ch and p["s"]]
    if len(parts) < 2 and not (len(parts) == 1 and len(parts[0]["s"]) < total):
        return None, all_elements(top) - {ch}
    # The same part drawn more than once (三 = 一 x3, 林 = 木 x2) becomes one entry with a count.
    joined = []
    for p in parts:
        twin = next((q for q in joined if q["c"] == p["c"]), None)
        if twin:
            twin["s"] = sorted(set(twin["s"]) | set(p["s"]))
            twin["n"] = twin.get("n", 1) + 1
            twin["_els"] += p["_els"]
        else:
            joined.append(dict(p))
    parts = joined
    out = []
    for p in parts:
        subs = merge_parts([c for e in p["_els"] for c in named_children(e)])
        subs = [s for s in subs if len(s["s"]) > 1 and s["c"] != p["c"] and len(s["s"]) < len(p["s"])]
        item = {"c": p["c"], "s": compress(p["s"])}
        if p.get("n"):
            item["n"] = p["n"]
        if len(subs) >= 1:
            item["sub"] = [{"c": s["c"], "s": compress(s["s"])} for s in subs]
        out.append(item)
    return out, all_elements(top) - {ch}


def main():
    svg_dir, chars_file, dict_file, out_path = sys.argv[1:5]
    chars = list(dict.fromkeys(c for c in open(chars_file, encoding="utf-8").read() if not c.isspace()))
    kd = json.load(open(dict_file, encoding="utf-8"))
    found, contains = {}, {}
    for ch in chars:
        parts, elements = parse(svg_dir, ch)
        contains[ch] = elements
        if parts:
            found[ch] = parts
    kanji, used = {}, set()
    for ch in chars:
        rec = {}
        parts = found.get(ch)
        if parts:
            for p in parts:
                used.add(p["c"])
                also = [o for o in chars if o not in (ch, p["c"]) and p["c"] in contains[o]]
                if also:
                    p["also"] = "".join(also[:8])
                for s in p.get("sub", []):
                    used.add(s["c"])
            rec["p"] = parts
        inside = [o for o in chars if o != ch and ch in contains[o]]
        if inside:
            rec["in"] = "".join(inside[:12])
        if rec:
            kanji[ch] = rec
    names, missing = {}, []
    for c in sorted(used):
        if c in PART_NAMES:
            names[c] = PART_NAMES[c]
        elif c in kd and kd[c].get("meanings"):
            names[c] = kd[c]["meanings"][0].lower()
        else:
            missing.append(c)  # shown without a name
    payload = {
        "source": "KanjiVG (https://kanjivg.tagaini.net), (c) Ulrich Apel, CC BY-SA 3.0; part names from KANJIDIC (EDRDG, CC BY-SA 4.0)",
        "names": names,
        "kanji": kanji,
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(kanji)} of {len(chars)} kanji broken down, {len(names)} part names -> {out_path}")
    if missing:
        print("no name (shown as the shape only):", " ".join(missing))


if __name__ == "__main__":
    main()
