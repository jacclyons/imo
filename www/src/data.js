/* Vocabulary category metadata.
 * Loaded as a classic <script> so it works without module support.
 * Exposes globals:
 *   - CATEGORY_META: static category labels / accent colors (UI uses Lucide icons, not emoji)
 *   - CATEGORY_FALLBACK: fallback category key for unknown CSV categories
 *   - CANONICAL_ORDER: stable category ordering
 *   - DATA / ORDER: runtime-populated vocabulary dataset (from CSV loader)
 */

const CATEGORY_META = {
  greetings: { label: "Greetings", color: "#74C0FC" },
  numbers: { label: "Numbers 1–10", color: "#63E6BE" },
  colors: { label: "Colors", color: "#C5A3F0" },
  animals: { label: "Animals", color: "#FFD166" },
  food: { label: "Food", color: "#FF8C69" },
  body: { label: "Body Parts", color: "#FFB7C5" },
  days: { label: "Days of the Week", color: "#FFA94D" },
  family: { label: "Family", color: "#F783AC" },
  classroom: { label: "Classroom", color: "#4DABF7" },
  weather: { label: "Weather", color: "#339AF0" },
  seasons: { label: "Seasons & Nature", color: "#A9E34B" },
  transport: { label: "Transport", color: "#FF6B6B" },
  clothes: { label: "Clothes", color: "#E599F7" },
  sports: { label: "Sports", color: "#51CF66" },
  hobbies: { label: "Hobbies", color: "#FCC419" },
  house: { label: "Around the House", color: "#F59F00" },
  emotions: { label: "Feelings", color: "#FF8787" },
  months: { label: "Months", color: "#20C997" },
  jobs: { label: "Jobs", color: "#12B886" },
  instruments: { label: "Instruments", color: "#F06595" },
  insects: { label: "Insects & Bugs", color: "#82C91E" },
  japanesefood: { label: "Japanese Dishes", color: "#E8590C" },
  places: { label: "Places", color: "#7950F2" },
  adjectives: { label: "Adjectives", color: "#F76707" },
  verbs: { label: "Action Words", color: "#E03131" },
  /* N4 and up */
  people: { label: "People", color: "#F783AC" },
  health: { label: "Health", color: "#FA5252" },
  time: { label: "Time & Plans", color: "#FFA94D" },
  school: { label: "School & Study", color: "#4DABF7" },
  work: { label: "Work & Business", color: "#12B886" },
  shopping: { label: "Shopping & Money", color: "#FAB005" },
  talk: { label: "Talking & Ideas", color: "#22B8CF" },
  society: { label: "Society & the World", color: "#7950F2" },
  things: { label: "Things & Tech", color: "#868E96" },
  keigo: { label: "Polite Speech", color: "#BE4BDB" },
  adverbs: { label: "Adverbs & Linking Words", color: "#20C997" },
  patterns: { label: "Grammar Words", color: "#5C7CFA" },
  amounts: { label: "Numbers & Amounts", color: "#63E6BE" },
};

const CATEGORY_FALLBACK = "classroom";

const CANONICAL_ORDER = [
  "greetings", "numbers", "colors", "animals", "food", "body", "days",
  "family", "classroom", "weather", "seasons", "transport", "clothes",
  "sports", "hobbies", "house", "emotions", "months", "jobs", "instruments",
  "insects", "japanesefood", "places", "adjectives", "verbs",
  "people", "health", "time", "school", "work", "shopping", "talk", "society",
  "things", "keigo", "amounts", "patterns", "adverbs",
];

/* Bigger levels group words into numbered sets by part of speech instead of
 * themes: CSV category "noun-3" → "Nouns 3". */
const CATEGORY_SETS = {
  noun: { label: "Nouns", color: "#4DABF7" },
  verb: { label: "Verbs", color: "#E03131" },
  iadj: { label: "い-adjectives", color: "#F76707" },
  naadj: { label: "な-adjectives", color: "#FCC419" },
  adverb: { label: "Adverbs", color: "#20C997" },
  expr: { label: "Expressions", color: "#7950F2" },
  other: { label: "Other words", color: "#868E96" },
};
const CATEGORY_SET_ORDER = Object.keys(CATEGORY_SETS);

function parseCategorySet(key) {
  const m = /^([a-z]+)-(\d+)$/.exec(String(key || ""));
  return m && CATEGORY_SETS[m[1]] ? { base: m[1], n: Number(m[2]) } : null;
}

function categorySetMeta(key) {
  const p = parseCategorySet(key);
  if (!p) return null;
  return { label: `${CATEGORY_SETS[p.base].label} ${p.n}`, color: CATEGORY_SETS[p.base].color };
}

/** Sort order for categories that aren't in CANONICAL_ORDER: sets by part of speech, then number. */
function categorySetCompare(a, b) {
  const pa = parseCategorySet(a);
  const pb = parseCategorySet(b);
  if (pa && pb) return CATEGORY_SET_ORDER.indexOf(pa.base) - CATEGORY_SET_ORDER.indexOf(pb.base) || pa.n - pb.n;
  if (pa || pb) return pa ? 1 : -1;
  return a.localeCompare(b);
}

let DATA = {};
let ORDER = [];
