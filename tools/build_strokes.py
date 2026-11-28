#!/usr/bin/env python3
"""Build www/src/data/strokes.json from a folder of KanjiVG SVG files.

Usage: python3 -I tools/build_strokes.py <kanjivg-svg-dir> <chars-file> <out.json>

<chars-file> is UTF-8 text; every non-space character in it is looked up as
<kanjivg-svg-dir>/<5-digit lowercase hex codepoint>.svg.

Only the stroke path data (the `d` attribute of each kvg:...-sN path, in
stroke order) is kept. KanjiVG is (c) Ulrich Apel, CC BY-SA 3.0
(https://kanjivg.tagaini.net); the output stays under that licence.
"""
import json
import re
import sys

PATH_RE = re.compile(r'<path\s+id="kvg:([0-9a-f]{5})-s(\d+)"[^>]*?\sd="([^"]+)"', re.S)
SAFE_D = re.compile(r'^[MmCcSsLlHhVvQqTtZz0-9eE.,\-\s]+$')


def strokes_for(svg_text, code):
    found = []
    for m in PATH_RE.finditer(svg_text):
        if m.group(1) != code:
            continue
        d = " ".join(m.group(3).split())
        if not SAFE_D.match(d):
            raise ValueError(f"unexpected characters in path data for {code}")
        found.append((int(m.group(2)), d))
    found.sort()
    nums = [n for n, _ in found]
    if nums != list(range(1, len(nums) + 1)):
        raise ValueError(f"stroke numbers not contiguous for {code}: {nums}")
    return [d for _, d in found]


def main():
    svg_dir, chars_file, out_path = sys.argv[1:4]
    chars = [c for c in open(chars_file, encoding="utf-8").read() if not c.isspace()]
    out = {}
    for ch in dict.fromkeys(chars):
        code = "%05x" % ord(ch)
        with open(f"{svg_dir}/{code}.svg", encoding="utf-8") as f:
            strokes = strokes_for(f.read(), code)
        if not strokes:
            raise ValueError(f"no strokes for {ch}")
        out[ch] = strokes
    payload = {
        "source": "KanjiVG (https://kanjivg.tagaini.net), (c) Ulrich Apel, CC BY-SA 3.0",
        "viewBox": 109,
        "strokes": out,
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(out)} characters, {sum(len(v) for v in out.values())} strokes -> {out_path}")


if __name__ == "__main__":
    main()
