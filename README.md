# imo

A Japanese study app for every JLPT level, from N5 (beginner) to N1
(advanced), built for iPad and Apple Pencil. It also works on iPhone and in
desktop browsers. Each level is its own course with that level's kanji,
words and grammar. Pick one from the level button at the top of the sidebar
or top bar, or in Settings. Your progress in each level is kept separately.

| Level | | Kanji | Words | Grammar lessons |
|---|---|---|---|---|
| N5 | Beginner | 79 | 692 | 24 |
| N4 | Elementary | 166 | 667 | 40 |
| N3 | Intermediate | 367 | 2,133 | 46 |
| N2 | Upper intermediate | 367 | 1,793 | 40 |
| N1 | Advanced | 1,232 | 2,696 | 40 |

- **Kana**: hiragana and katakana charts (basic, dakuten, combinations),
  stroke-order writing practice, a romaji typing drill and quizzes. Kana are
  part of the N5 course.
- **Kanji**: each level's kanji in study sets, each with meanings, on/kun
  readings, example words, its parts and stroke-order writing practice. N5
  and N4 group kanji by theme; from N3 on, sets of about 20 go from most to
  least common. A few N1 kanji that appear almost only in given names (玲,
  舜 …) have no example words.
- **Vocabulary**: each level's words as a searchable list or flashcards. From
  N4 on, words show their kanji spelling with furigana. N5 and N4 sort words
  by theme; from N3 on, they're in numbered sets by part of speech (Nouns 1,
  Verbs 1 …), most common first.
- **Grammar**: lessons with patterns, example sentences (furigana, romaji,
  audio) and a short check at the end; from N4 on they're grouped into units.
- **Quiz**: rounds of 10, 20 or all across kana, listening, kanji meanings and
  readings, vocabulary and grammar, weighted towards what you miss. Writing
  quizzes have you draw hiragana, katakana or kanji from memory on the writing
  pad, prompted by romaji or a meaning, or by sound alone.

Progress, streaks and settings are saved in `localStorage`. Dark/light mode,
keyboard shortcuts and text-to-speech pronunciation are built in. On first
launch a welcome tour, led by Yaki the garden eel, teaches you his name (焼き),
asks for your name and level and shows you around.

## Run it

There's no build step, but the app loads its data with `fetch`, so serve
`www/` over http rather than opening the file directly:

```
npm run web               # http://localhost:5173
# or: python3 -m http.server 8000 --directory www
```

### Neural pronunciation (Microsoft Edge TTS via [rany2/edge-tts](https://github.com/rany2/edge-tts))

The static app uses browser `speechSynthesis` by default. For sharper Japanese neural voices, run the bundled Python bridge, then tell the web app where it lives:

1. Install deps once (into `tts-server/.venv`, since Homebrew Python blocks system-wide `pip install`):

   ```
   npm run tts:setup
   ```

2. **`www/index.html`** already sets `window.__IMO_EDGE_TTS_BASE` to `http://127.0.0.1:8787/api` **only when** the page is on `localhost` / `127.0.0.1` / `::1` **port 5173**. You can override with DevTools Console or your own snippet when needed.

3. From the repo root, serve the web app **and** the local TTS bridge together:

   ```
   npm run dev
   ```

   Visit `http://localhost:5173`. The pronunciation buttons use `/api/tts` (MP3) when the bridge is reachable, and fall back to `speechSynthesis` if not.

Alternatively run `npm run web` and `npm run tts` in two terminals, or run the full deployment layout with `vercel dev` (see below).

Optional environment variables for `tts-server/server.py`: `IMO_TTS_PORT`, `IMO_TTS_HOST`, `IMO_TTS_VOICE` (example: `ja-JP-NanamiNeural` or `ja-JP-KeitaNeural`), `IMO_TTS_CORS` (comma-separated origins; the local bridge defaults to `*`, the deployed service sends no CORS headers unless this is set).

**Note:** The bridge calls Microsoft’s undocumented Edge-read-aloud service; availability can change.

On the web, **neural audio is cached in memory** (LRU) and **prefetched** for likely next words (dictionary rows, visible cards/quiz pool, kana chart / drill) on idle to cut tap-to-sound delay.

### Production (imojapanese.com)

The live site is **[https://imojapanese.com](https://imojapanese.com)** (also served at learnimo.vercel.app).

Browser `speechSynthesis` still works as a fallback everywhere.

The project deploys as **[Vercel services](https://vercel.com/docs/services)** defined in `vercel.json`:

| Service | Root | What it is | Public path |
|---|---|---|---|
| `web` | `www/` | Static app (no build step) | `/(.*)` (catch-all) |
| `tts` | `tts-server/` | FastAPI edge-tts bridge (`server.py`) | `/api/(.*)` |

**Neural Edge TTS** is **`GET /api/tts?text=…`** (MP3), plus `GET /api/health`. The `tts` service receives the full `/api/...` path, so its routes are mounted under `/api`. On any http(s) page except the `:5173` local bridge setup, the SPA calls **`[origin]/api/tts`** automatically. The browser calls `tts` directly over its public route; no service calls another, so there are no bindings.

**The apps** load from `capacitor://localhost` (iOS) and `https://localhost` (Android), which have no `/api`, so they call **`https://www.imojapanese.com/api/tts`** (`IMO_APP_TTS_BASE` in `state.js`; `www.` because the bare domain redirects, and a redirect without CORS headers blocks the request). The allowed origin comes from the URL, not the request: plain URLs send `Access-Control-Allow-Origin: capacitor://localhost`, and the Android app adds `&app=android` to get `https://localhost`. It isn't picked per request because Vercel's CDN caches clips by URL for a day, and a copy cached from a website visit must still work in the iOS app. Offline, the apps fall back to the device's own Japanese voice: Web Speech on iOS, and on Android (whose web view has no Web Speech) the system text-to-speech engine, through `@capacitor-community/text-to-speech`.

Deploy from the **repository root** (where `vercel.json` lives). To run the same layout locally:

```
vercel dev
```

**Do not** ship `window.__IMO_EDGE_TTS_BASE = "http://127.0.0.1:8787/api"` to production, or every visitor’s browser calls **localhost on their own device**. This repo’s snippet only sets that base on loopback port 5173.

## File structure

```
imo/
├── vercel.json       Vercel services: `web` (www/) + `tts` (tts-server/)
├── www/
│   ├── index.html        App shell (sidebar / tab bar), loads CSS + JS in order
│   ├── styles.css        Tokens + shared components (chips, cards, charts, buttons)
│   ├── app.css           iPad shell, writing pad, kanji / grammar / quiz screens
│   ├── img/yaki/         Yaki's animation frames and poses, built from yaki/ (see its README)
│   └── src/
│       ├── data.js           Vocabulary category metadata
│       ├── romaji.js         Kana → romaji, hiragana ⇄ katakana
│       ├── vocab-csv.js      Loads <level>-Vocab.csv into DATA / ORDER
│       ├── state.js          App state, localStorage, TTS
│       ├── progress.js       Per-item quiz stats, writing results, grammar, streak
│       ├── jp-text.js        Sentence markup → furigana HTML / romaji / plain text
│       ├── kana-data.js      Kana tables (basic, dakuten, combinations)
│       ├── levels.js         Level registry: each level's kanji + grammar, loaded on demand
│       ├── kanji-n5.js       N5 kanji: meanings, readings, example words, study sets
│       ├── grammar-n5.js     N5 grammar lessons + practice questions
│       ├── kanji-n4.js … kanji-n1.js       Kanji for N4 and up (loaded when first needed)
│       ├── grammar-n4.js … grammar-n1.js   Grammar for N4 and up, in units (loaded when first needed)
│       ├── strokes.js        Loads the stroke files, stroke geometry + matching
│       ├── writing-pad.js    Stroke-order writing pad (Pencil / touch / mouse)
│       ├── ui.js             Icons and small HTML helpers
│       ├── yaki.js           Yaki the garden eel: his rise, idle loop and reaction poses
│       ├── views-*.js        One file per screen (home, kana, study, kanji, vocab, grammar, quiz)
│       ├── welcome.js        First-launch welcome tour
│       ├── app.js            Hash router, events, keyboard shortcuts, bootstrap
│       ├── jlpt-manifest.json  Which levels the app offers
│       ├── N5-Vocab.csv … N1-Vocab.csv   Vocabulary per level
│       └── data/
│           ├── strokes.json       KanjiVG stroke paths for all kana and the N5 kanji
│           ├── strokes-n4.json … strokes-n1.json   … for each level from N4 on
│           ├── parts.json         Each kanji's parts (from KanjiVG), for the Parts card
│           └── levels-index.json  Every level's kanji, lesson ids and word count (generated)
├── yaki/             Yaki's full-size drawings (1410×2048 PNG), one per frame or pose
├── tools/
│   ├── build_yaki.sh     Builds www/img/yaki/ from yaki/ (`npm run yaki`, needs ImageMagick)
│   ├── app-data.js       Loads the app's data files for the tools below
│   ├── build_strokes.py  Builds a stroke file from KanjiVG SVG files
│   ├── build_parts.py    Builds data/parts.json (kanji parts) from KanjiVG
│   ├── build_level_index.js  Rebuilds data/levels-index.json
│   ├── check_kanji.js    Checks kanji files against KANJIDIC, JMdict and the stroke files
│   ├── check_vocab.js    Checks vocab CSVs (readings, categories, duplicates, JMdict)
│   └── check_grammar.js  Checks grammar sentence markup (furigana, blanks, romaji, ids)
├── tts-server/       FastAPI edge-tts bridge: GET /api/tts (`tts` service; also `npm run tts`)
└── README.md
```

The JS files are plain `<script>` tags (not ES modules), so there's no bundler.
Load order matters and is fixed in `index.html`.

## Sections

Navigation is hash based (`#/kanji/日`, `#/grammar/wa-desu`, `#/quiz/vocab` …),
so links and the back button work everywhere, including inside Capacitor.

- **Home**: a greeting (set your name in Settings) and widgets you choose with
  **Customize**: Up next, level readiness, This week, Needs review (with a review
  quiz), Study areas, Daily goal, Kanji / Word of the day, Quiz accuracy,
  Recently written, Kana map, Kanji map and a year-long Activity heatmap.
- **Welcome tour**: shown once per device on first launch. Yaki comes up out
  of his burrow to say hi and teaches your first word, his name: 焼き (grilled),
  as in たこ焼き and 焼き鳥, with each food to tap and hear. Then he asks your
  name and level, dims the screen around each part of the navigation in turn
  and opens that section behind it. While testing,
  Settings → Testing → **Replay the welcome tour** shows it again (turn off
  `SHOW_TESTER_TOOLS` in `welcome.js` for the App Store), and `?welcome` in the
  URL starts it in a browser.
- **Yaki's reactions**: he pops up beside every quiz answer (happy when you're
  right, sweating when you're not, starstruck every fifth right answer in a row,
  in shock on the third miss in a row), and on quiz results, the end of grammar
  practice, the end of the kana drill and empty screens, picked by score.
- **Settings** (gear in the sidebar, dock or phone top bar): your name, theme
  (light / dark / auto), navigation on bigger screens (a macOS-style dock,
  the default on iPad, or a sidebar, the default on desktop), dock size,
  romaji / furigana / stroke numbers, quiz
  length, home widgets, keyboard shortcuts and the data credits (Legal).
- **Kana** (`#/kana`): charts for either script. Tap a kana to open its
  writing page. Also has the typing drill and links to the quizzes.
- **Writing pages** (`#/kana/あ`, `#/kanji/日`): **Watch** animates the stroke
  order, **Trace** draws over a faint guide, **Write** is from memory (a hint
  appears after two misses). Each stroke is checked for position, shape and
  direction, and for being drawn in the right order. Once an Apple Pencil
  touches the pad, finger touches on it are ignored (palm rejection).
- **Level picker** (tap the level, e.g. "JLPT N5", in the sidebar or top bar,
  or Settings → Level): switches every section to that level. Progress in
  each level is kept. A link into another level (a kanji, lesson or kanji set) opens there
  without switching.
- **Kanji** (`#/kanji`): the level's kanji in study sets, with quizzes per set. A
  kanji (or kana) counts as learned once you write it with at most one miss,
  or answer it right in quizzes at least three times more than you miss it.
- **Vocabulary** (`#/vocab`): list (with search) or flashcards by category.
- **Grammar** (`#/grammar`): lessons in order. A lesson is marked done when you
  finish its check.
- **Quiz** (`#/quiz`): pick a kind, or the daily mix. After a right answer
  the next question comes up by itself (a bar fills the Next button while you
  wait, or tap it to go straight on); after a wrong one it waits for you.
- **Writing quizzes** (`#/quiz/write-hiragana`, `write-katakana`, `write-kanji`,
  in the Quiz page's Writing section, on the Kana and Kanji pages and as a
  **Write** chip on each kanji set): draw the answer on the pad. **See it**
  shows the romaji (kana) or the meaning and readings (kanji); **Audio only**
  (`?listen=1`, when there's a voice) plays the kana, or for kanji an example
  word, shown with that kanji blank and the word's meaning so words that sound
  alike (県 / 券) can be told apart. ぢ and づ are left out (their romaji are
  the same as じ and ず), and を in Audio only (it sounds like お). An answer is
  right if it's drawn without a hint and with at most one miss per four
  strokes (at least one). **Hint** and the automatic hint after two misses on
  a stroke make it a miss, **Start over** keeps the misses so far, and
  **Show me** gives up and plays the stroke order. Finished drawings also
  count as writing practice.

## Keyboard shortcuts

- `1`–`6`: Home, Kana, Kanji, Vocabulary, Grammar, Quiz
- Writing pages: `←` / `→` previous / next, `R` show stroke order, `H` hint, `C` start over
- Quiz: `A`–`D` or `1`–`4` pick an answer, `Enter` / `→` next, `Esc` end the round
- Writing quiz: `H` hint, `C` start over, `S` hear it again, `R` stroke order (once answered)
- Vocabulary: `/` search, `Enter` / `Space` flip the focused card

## Data and credits

- Stroke order: [KanjiVG](https://kanjivg.tagaini.net) © Ulrich Apel,
  [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
  `www/src/data/strokes.json` is derived from it and shares that licence. To
  rebuild it, download the KanjiVG SVGs and run
  `python3 tools/build_strokes.py <svg-dir> <chars.txt> www/src/data/strokes.json`.
  `www/src/data/parts.json` (kanji parts) comes from KanjiVG's element groups too:
  `python3 tools/build_parts.py <svg-dir> <all-levels-chars.txt> <kanji.json> www/src/data/parts.json`,
  where `<kanji.json>` is kanji-data's KANJIDIC export (for part names).
- Kanji readings and meanings: a learner-sized subset of
  [KANJIDIC](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project) (EDRDG,
  CC BY-SA 4.0). `node tools/check_kanji.js <kanji.json>` checks every reading
  against [kanji-data](https://github.com/davidluzgouveia/kanji-data)'s KANJIDIC export.
- JLPT kanji and word lists: [Jonathan Waller's JLPT resources](http://www.tanos.co.uk/jlpt/);
  N4 to N1 words via [open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks) (MIT).
  From N3 on, each word's part of speech (for the numbered sets) comes from JMdict.
- Word readings and kanji example words are checked against
  [JMdict](https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project)
  (EDRDG, CC BY-SA 4.0), using [jmdict-simplified](https://github.com/scriptin/jmdict-simplified)'s JSON.
- Grammar lessons and example sentences are written for this app.
  `node tools/check_grammar.js` validates their markup.

## Level files

Every level is the same set of files; nothing in the views is level-specific.
To change or rebuild one (shown here for N2):

1. **Kanji**: `www/src/kanji-n2.js`, in the format of `kanji-n3.js`, ending with
   `registerLevel("N2", { kanji: KANJI_N2, groups: KANJI_GROUPS_N2 })`. Set ids
   start with `n2-`. Examples should use only kanji from that level or easier.
   From N3 on, kanji are in KANJIDIC frequency order, split into sets of about 20.
   `check_kanji.js` lists the few documented exceptions (name-only N1 kanji
   with no examples, and the like).
2. **Strokes**: put the level's kanji in a text file and run
   `python3 -I tools/build_strokes.py <kanjivg>/kanji chars.txt www/src/data/strokes-n2.json`.
   Then rebuild the parts file with every level's kanji (N5 first) so the new
   kanji get a Parts card: `python3 -I tools/build_parts.py <kanjivg>/kanji all-chars.txt <kanji.json> www/src/data/parts.json`.
3. **Words**: `www/src/N2-Vocab.csv` with columns `kanji,japanese,english,Categories`.
   Categories are keys from `data.js`, or numbered sets like `noun-3` for big lists
   (from N3 on: sets of up to 70, by JMdict part of speech, most common first).
4. **Grammar**: `www/src/grammar-n2.js` with ids starting `n2-` and a `unit` per lesson,
   ending with `registerLevel("N2", { grammar: GRAMMAR_N2 })`.
5. Check and index it; `www/src/jlpt-manifest.json` lists the levels the app offers:

```bash
node tools/check_kanji.js <kanji.json> N2 --jmdict <jmdict-eng.json>
node tools/check_vocab.js N2 --jmdict <jmdict-eng.json>
node tools/check_grammar.js N2
node tools/build_level_index.js
```

`<kanji.json>` is [kanji-data](https://github.com/davidluzgouveia/kanji-data)'s
`kanji.json`; `<jmdict-eng.json>` is from a
[jmdict-simplified release](https://github.com/scriptin/jmdict-simplified/releases).

## Performance notes

The app was tuned for low-end machines and Firefox specifically:

- Card flips do **not** rebuild the grid — only the affected card's classes
  are toggled in place. Full re-renders are reserved for category switches,
  mode changes, search, and filter/shuffle toggles.
- `backdrop-filter` is only used on the phone top bar and tab bar, because
  each blurred surface forces a separate compositor layer.
- The writing pad redraws the live stroke at most once per animation frame
  and reads Apple Pencil's coalesced events, so fast strokes stay smooth.
- The body uses a static gradient — no animated drift, no dot-grid pseudo —
  which kept Firefox repainting continuously.
- The progress bar fill animates only when `width` changes (no infinite
  shimmer keyframe).
- Cards use `contain: layout paint` so flipping one card cannot invalidate
  layout/paint of its siblings.
- All animations honor `prefers-reduced-motion`.

## Mobile (Capacitor)

The app is wrapped with Capacitor for iOS and Android while keeping the static web flow.
The Xcode target is universal (iPhone + iPad); iPad supports every
orientation and split view, iPhone is portrait only. Web assets live under `www/`.

### One-time setup

```bash
npm install
npx cap sync
```

### Run locally

```bash
npm run web        # static preview at http://localhost:5173
npm run dev        # same + Edge TTS bridge (needs tts-server deps + window.__IMO_EDGE_TTS_BASE)
npm run ios        # opens Xcode project
npm run android    # opens Android Studio
```

In Xcode, choose a simulator/device and press Run.

### Android

The Android project is in `android/` (package `com.jacklyons.imo`). Run it from
Android Studio, or build from the command line with JDK 21. Gradle 8.14
doesn't run on Java 25, which Android Studio bundles:

```bash
cd android
JAVA_HOME=$(/usr/libexec/java_home -v 21) ./gradlew assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

What differs from iOS:

- **Back button and gesture** (`native.js`): works like Esc. An open sheet
  closes, the welcome tour steps back, and otherwise the page goes back. With
  nothing to go back to, the app moves to the background.
- **Google sign-in** comes back through the `com.jacklyons.imo` URL scheme,
  registered in `AndroidManifest.xml`.
- **Offline audio** uses the system text-to-speech engine, which needs
  Japanese voice data. Google's engine downloads it the first time it speaks
  Japanese online.
- The tablet layout defaults to the sidebar; the dock default is iPad-only
  (`window.__imoIsIPad` in `index.html`).

There is no Google Play release script yet.

### After editing web files

Any time you change files in `www/`, re-sync native projects:

```bash
npx cap sync
```

## Releasing to TestFlight

Uses an App Store Connect API key (App Manager role), so no Xcode sign-in or
2FA prompts. One-time setup: put the key at
`~/.appstoreconnect/private_keys/AuthKey_<KEY_ID>.p8`, copy `.asc.env.example`
to `.asc.env` and fill in the Key ID and Issuer ID.

```
npm run asc:check   # confirm the key works and list recent builds
npm run release     # cap sync, archive, upload (build number bumps itself)
npm run feedback    # TestFlight screenshot and crash feedback, newest first
npm run feedback -- --download   # also save screenshots and crash logs to feedback/
```

## Accounts and sync (Supabase)

Off until `www/src/supabase-config.js` has a URL and anon key. Then Settings
gets an **Account** section: sign in with an emailed code or Google.

How data moves (`www/src/sync.js`):

- The first device to sign in uploads what it has.
- A device that has its own progress, joining an account that already has some,
  asks once: **Combine with my account** (keeps everything from both) or **Use
  my account only** (replaces this device's progress).
- After that, progress (quiz counts, writing, grammar, streak days) is merged:
  higher counts win, sets are unioned, so nothing is lost or counted twice.
  Settings and learned words follow whichever device changed them last.
  Navigation style, dock size, today's count and whether the welcome tour
  has been seen stay per device.
- Syncing is automatic. Changes push a few seconds after they happen and when
  the app goes to the background; the account is pulled on launch and when the
  app comes back after 30 seconds or more. If the pull changed anything, the
  page reloads, but only on a list screen: mid-quiz or mid-lesson it waits until
  you leave. The Account section shows **Try again** only after a sync failed.
  `node tools/check_sync.js` checks the merge rules.

### Setup

1. Create a Supabase project. In **SQL**, run `supabase/schema.sql`.
2. Put the project URL and anon key (Project Settings → API) in
   `www/src/supabase-config.js`.
3. **Authentication → URL Configuration → Redirect URLs**: add
   `https://imojapanese.com`, `https://learnimo.vercel.app`, `http://localhost:5173` and
   `com.jacklyons.imo://auth-callback`.
4. **Email**: Authentication → Providers → Email on. So the email carries a
   code instead of a link, edit **Email Templates → Magic Link** to include
   `{{ .Token }}`. Supabase's built-in mailer is rate-limited; add your own
   SMTP before real users.
5. **Google**: create an OAuth client (Web) in Google Cloud, with
   `https://<project>.supabase.co/auth/v1/callback` as a redirect URI, and paste
   its ID and secret into Supabase's Google provider.
6. `npx cap sync ios`. The app's URL scheme (`com.jacklyons.imo`) is already
   in `Info.plist`, and `@capacitor/app` / `@capacitor/browser` handle the return
   from Google.
