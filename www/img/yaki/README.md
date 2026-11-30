# Yaki's frames

Yaki is imo's garden eel. These files are built from the full-size drawings in
`yaki/` at the repo root, so don't edit them by hand. After you add or redraw a
frame, run:

```
npm run yaki
```

`tools/build_yaki.sh` crops every frame to the same 2:3 box (everything drawn in
any frame or pose, plus a small margin), scales it to 400×600 and saves it as
WebP. A new file in `yaki/` also needs adding to `FRAMES` in that script.
It needs ImageMagick (`brew install imagemagick`).

## Drawing

- 1410×2048 PNG with a transparent background, like the frames so far.
- Keep the burrow in the same place and size in every frame, so he doesn't jump.
  (`dizzy.png` was drawn zoomed in; it was scaled to 75.2% and moved so its
  burrow sits on the others.)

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

## Poses

One frame each. A pose pops up out of the burrow once instead of idling
(`yakiHtml({ pose })`; `YAKI_POSES`, `yakiAnswerPose` and `yakiScorePose` in
yaki.js).

```
happy        eyes ^^, blushing   right quiz answer; round over 60%
starstruck   star eyes, drool    perfect round; every 5th right answer in a row
surprised    mouth open          round 40–60% (an "eh" face, so never for a win)
sweat        sweat drop          wrong quiz answer; no words match a search
shock        blue gloom, shaking 3rd wrong answer in a row
dizzy        squashed, seeing stars  round under 40%; page not found; load error
```

Rounds are quiz results, the end of a grammar lesson's practice and the end of
the kana typing drill.

## Later

Poses to draw some day. Each would be one more frame here and a line in `yaki.js`.

```
state-empty          asleep, curled at the burrow
milestone-streak     hachimaki headband
milestone-level-done sakura petal or graduation cap
```
