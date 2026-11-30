#!/usr/bin/env bash
# Builds Yaki's app frames (www/img/yaki/*.webp) from the full-size drawings in yaki/.
#
# Every frame gets the same crop: a 2:3 box around everything drawn in any
# frame (poses too), so he doesn't jump when he switches frames or poses. Each is then scaled to 400×600
# (sharp up to 200px tall on a 3× screen) and saved as WebP.
#
# Run after adding or redrawing a frame: npm run yaki
# Needs ImageMagick: brew install imagemagick
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=yaki
OUT=www/img/yaki
W=400
H=600
PAD=16 # clear space around him, in source pixels
# The rise, the idle pair, then single-frame poses (quizzes, results, empty states).
FRAMES=(0-base 1 2 3 4 5 6 7 8 9 10 main main-alt happy starstruck surprised sweat shock dizzy)

for f in "${FRAMES[@]}"; do
  [ -f "$SRC/$f.png" ] || { echo "Missing $SRC/$f.png" >&2; exit 1; }
done

# The union of every frame's drawn pixels: left top right bottom.
read -r x0 y0 x1 y1 < <(
  for f in "${FRAMES[@]}"; do magick "$SRC/$f.png" -format '%@\n' info:; done |
    awk -F'[x+]' '{ l = $3; t = $4; r = $3 + $1; b = $4 + $2
      if (NR == 1 || l < x0) x0 = l; if (NR == 1 || t < y0) y0 = t
      if (r > x1) x1 = r; if (b > y1) y1 = b }
      END { print x0, y0, x1, y1 }'
)

# Grow it to 2:3 around its middle.
read -r cw ch cx cy < <(awk -v x0="$x0" -v y0="$y0" -v x1="$x1" -v y1="$y1" -v pad="$PAD" -v W="$W" -v H="$H" 'BEGIN {
  w = x1 - x0 + 2 * pad; h = y1 - y0 + 2 * pad
  if (w * H > h * W) h = w * H / W; else w = h * W / H
  w = int(w + 0.5); h = int(h + 0.5)
  print w, h, int((x0 + x1 - w) / 2), int((y0 + y1 - h) / 2) }')

mkdir -p "$OUT"
for f in "${FRAMES[@]}"; do
  # -extent with an offset crops, and pads with transparency past the canvas edge.
  magick "$SRC/$f.png" -background none -extent "${cw}x${ch}+${cx}+${cy}" \
    -resize "${W}x${H}!" -quality 90 -define webp:alpha-quality=100 -define webp:method=6 "$OUT/$f.webp"
done

echo "Cropped ${cw}×${ch} at +${cx}+${cy}, scaled to ${W}×${H}:"
du -ch "$OUT"/*.webp | tail -1
