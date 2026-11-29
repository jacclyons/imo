# Yaki's frames

Yaki is imo's garden eel. These files are built from the full-size drawings in
`yaki/` at the repo root, so don't edit them by hand. After you add or redraw a
frame, run:

```
npm run yaki
```

`tools/build_yaki.sh` crops every frame to the same 2:3 box (everything drawn in
any frame, plus a small margin), scales it to 400×600 and saves it as WebP.
It needs ImageMagick (`brew install imagemagick`).

## Drawing

- 1410×2048 PNG with a transparent background, like the frames so far.
- Keep the burrow in the same place in every frame, so he doesn't jump.

## Frames

`src/yaki.js` plays them.

```
0-base      the empty burrow
1 … 10      coming up out of it (the rise, about 1.5 seconds)
main        standing, idle
main-alt    idle in-between: he alternates main and main-alt
```

The welcome tour shows the rise on its first card, then the idle loop on the
other cards and in the bubble. With Reduce Motion on, he stands still on `main`.

## Later

Poses to draw some day. Each would be one more frame here and a line in `yaki.js`.

```
quiz-correct         small happy sway
quiz-wrong           ducked halfway down, sheepish
results-perfect      満点, sparkles
results-keep-going   determined
state-empty          asleep, curled at the burrow
state-error          tied in a knot
milestone-streak     hachimaki headband
milestone-level-done sakura petal or graduation cap
```
