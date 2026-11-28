/* JLPT N5 grammar lessons.
 *
 * Sentence markup (see renderJpSentence in views-grammar.js):
 *   - words are separated by single spaces (removed for Japanese display,
 *     kept for romaji word breaks; a lone は / へ token reads as wa / e)
 *   - {漢字|かんじ} = kanji with its reading (ruby furigana)
 *   - ___ = the blank in a practice question
 *
 * practice: { q, opts, a (index of the right option), en, why? }
 *
 * Exposes globals: GRAMMAR_N5, grammarById(id)
 */

const GRAMMAR_N5 = [
  {
    id: "wa-desu",
    title: "A は B です",
    meaning: "A is B",
    pattern: ["[A] は [B] です。"],
    notes: [
      "は marks the topic, the thing you're talking about. As a particle it's read \"wa\", not \"ha\".",
      "です ends a polite sentence, like \"is / am / are\".",
      "When the topic is obvious it's usually dropped: 学生です。 \"(I) am a student.\"",
    ],
    examples: [
      { jp: "{私|わたし} は {学生|がくせい} です 。", en: "I am a student." },
      { jp: "これ は {本|ほん} です 。", en: "This is a book." },
      { jp: "{田中|たなか} さん は {先生|せんせい} です 。", en: "Ms. Tanaka is a teacher." },
    ],
    practice: [
      { q: "{私|わたし} ___ {学生|がくせい} です 。", opts: ["は", "を", "に"], a: 0, en: "I am a student." },
      { q: "これ は ペン ___ 。", opts: ["です", "ます", "か"], a: 0, en: "This is a pen." },
      { q: "{山田|やまだ} さん ___ {医者|いしゃ} です 。", opts: ["は", "へ", "で"], a: 0, en: "Mr. Yamada is a doctor." },
    ],
  },
  {
    id: "ja-arimasen",
    title: "A は B じゃありません",
    meaning: "A is not B",
    pattern: ["[A] は [B] じゃありません。", "[A] は [B] ではありません。"],
    notes: [
      "The negative of です is じゃありません. ではありません means the same and sounds a little more formal.",
      "In everyday speech you'll also hear じゃないです.",
    ],
    examples: [
      { jp: "{私|わたし} は {学生|がくせい} じゃ ありません 。", en: "I am not a student." },
      { jp: "これ は {水|みず} では ありません 。", en: "This is not water." },
      { jp: "あれ は {私|わたし} の {車|くるま} じゃ ありません 。", en: "That (over there) isn't my car." },
    ],
    practice: [
      { q: "{私|わたし} は {先生|せんせい} ___ 。", opts: ["じゃありません", "ですか", "ました"], a: 0, en: "I am not a teacher." },
      { q: "これ は {水|みず} ___ 。", opts: ["ではありません", "がありません", "をしません"], a: 0, en: "This is not water." },
    ],
  },
  {
    id: "ka",
    title: "〜か",
    meaning: "Making questions",
    pattern: ["[sentence] か。"],
    notes: [
      "Add か to the end of a sentence to make it a question. The word order stays the same.",
      "In writing, か usually takes the place of a question mark: 学生ですか。",
      "Answer with はい (yes) or いいえ (no).",
    ],
    examples: [
      { jp: "{学生|がくせい} です か 。", en: "Are you a student?" },
      { jp: "はい 、 {学生|がくせい} です 。", en: "Yes, I'm a student." },
      { jp: "それ は {何|なん} です か 。", en: "What is that?" },
    ],
    practice: [
      { q: "{山田|やまだ} さん は {先生|せんせい} です ___ 。", opts: ["か", "を", "の"], a: 0, en: "Is Mr. Yamada a teacher?" },
      { q: "___ 、 {学生|がくせい} じゃ ありません 。", opts: ["いいえ", "はい", "これ"], a: 0, en: "No, I'm not a student." },
    ],
  },
  {
    id: "no",
    title: "A の B",
    meaning: "Linking nouns: my, of, 's",
    pattern: ["[A] の [B]"],
    notes: [
      "の joins two nouns. A の B means \"A's B\" or \"B of A\".",
      "It shows owners (私の本, my book), where something is from (日本の車, a Japanese car), or what kind (日本語の先生, a Japanese teacher).",
    ],
    examples: [
      { jp: "これ は {私|わたし} の {本|ほん} です 。", en: "This is my book." },
      { jp: "{日本語|にほんご} の {先生|せんせい} です 。", en: "(She) is a Japanese teacher." },
      { jp: "{友|とも}だち の かばん です 。", en: "It's my friend's bag." },
    ],
    practice: [
      { q: "これ は {私|わたし} ___ かさ です 。", opts: ["の", "は", "を"], a: 0, en: "This is my umbrella." },
      { q: "{日本語|にほんご} ___ {先生|せんせい} です 。", opts: ["の", "も", "か"], a: 0, en: "(He) is a Japanese teacher." },
    ],
  },
  {
    id: "mo",
    title: "〜も",
    meaning: "Also, too",
    pattern: ["[A] も [B] です。"],
    notes: [
      "も takes the place of は (or が / を) and means \"also / too\".",
      "In a negative sentence it means \"not … either\".",
    ],
    examples: [
      { jp: "{私|わたし} も {学生|がくせい} です 。", en: "I'm a student too." },
      { jp: "{田中|たなか} さん も {日本人|にほんじん} です 。", en: "Ms. Tanaka is Japanese too." },
      { jp: "{私|わたし} も {行|い}きません 。", en: "I'm not going either." },
    ],
    practice: [
      { q: "{私|わたし} ___ {学生|がくせい} です 。", opts: ["も", "の", "を"], a: 0, en: "I'm a student too." },
      { q: "{山田|やまだ} さん ___ {来|き}ません 。", opts: ["も", "を", "で"], a: 0, en: "Mr. Yamada isn't coming either." },
    ],
  },
  {
    id: "kore-sore-are",
    title: "これ・それ・あれ・どれ",
    meaning: "This, that, that over there, which",
    pattern: ["これ / それ / あれ / どれ", "この / その / あの / どの + [noun]"],
    notes: [
      "これ = this (near me), それ = that (near you), あれ = that (away from both of us), どれ = which?",
      "Right before a noun, use この・その・あの・どの: この本 (this book).",
    ],
    examples: [
      { jp: "これ は {何|なん} です か 。", en: "What is this?" },
      { jp: "それ は {私|わたし} の かさ です 。", en: "That's my umbrella." },
      { jp: "あの {人|ひと} は だれ です か 。", en: "Who is that person over there?" },
    ],
    practice: [
      { q: "___ {本|ほん} は {高|たか}い です 。", opts: ["この", "これ", "ここ"], a: 0, en: "This book is expensive.", why: "Before a noun, use この, not これ." },
      { q: "___ は {何|なん} です か 。", opts: ["あれ", "あの", "あそこ"], a: 0, en: "What is that over there?" },
    ],
  },
  {
    id: "koko-soko",
    title: "ここ・そこ・あそこ・どこ",
    meaning: "Here, there, over there, where",
    pattern: ["[thing] は ここ / そこ / あそこ です。", "[thing] は どこ ですか。"],
    notes: [
      "ここ = here, そこ = there (near you), あそこ = over there, どこ = where?",
      "Say where something is with は … です: トイレはあそこです。",
    ],
    examples: [
      { jp: "トイレ は どこ です か 。", en: "Where is the toilet?" },
      { jp: "{駅|えき} は あそこ です 。", en: "The station is over there." },
      { jp: "ここ は {学校|がっこう} です 。", en: "This (place) is a school." },
    ],
    practice: [
      { q: "{銀行|ぎんこう} は ___ です か 。", opts: ["どこ", "どれ", "だれ"], a: 0, en: "Where is the bank?" },
      { q: "{受付|うけつけ} は ___ です 。", opts: ["あそこ", "あれ", "あの"], a: 0, en: "Reception is over there." },
    ],
  },
  {
    id: "masu",
    title: "〜ます・〜ません",
    meaning: "Polite verbs: do / don't",
    pattern: ["[verb stem] ます。", "[verb stem] ません。"],
    notes: [
      "Polite verbs end in ます (positive) or ません (negative).",
      "The ます form covers habits and the future: 行きます = I go / I will go.",
      "The verb comes at the very end of the sentence.",
    ],
    examples: [
      { jp: "{毎日|まいにち} コーヒー を {飲|の}みます 。", en: "I drink coffee every day." },
      { jp: "{明日|あした} {学校|がっこう} に {行|い}きます 。", en: "I'll go to school tomorrow." },
      { jp: "{肉|にく} を {食|た}べません 。", en: "I don't eat meat." },
    ],
    practice: [
      { q: "{毎朝|まいあさ} {新聞|しんぶん} を {読|よ}み___ 。", opts: ["ます", "ません", "ました"], a: 0, en: "I read the newspaper every morning." },
      { q: "{土曜日|どようび} は {働|はたら}き___ 。", opts: ["ません", "ます", "でした"], a: 0, en: "I don't work on Saturdays." },
    ],
  },
  {
    id: "mashita",
    title: "〜ました・〜ませんでした",
    meaning: "Polite past: did / didn't",
    pattern: ["[verb stem] ました。", "[verb stem] ませんでした。"],
    notes: [
      "Past positive: ます → ました.",
      "Past negative: ません → ませんでした.",
    ],
    examples: [
      { jp: "{昨日|きのう} {映画|えいが} を {見|み}ました 。", en: "I watched a movie yesterday." },
      { jp: "{朝|あさ}ごはん を {食|た}べませんでした 。", en: "I didn't eat breakfast." },
      { jp: "{先週|せんしゅう} {京都|きょうと} に {行|い}きました 。", en: "I went to Kyoto last week." },
    ],
    practice: [
      { q: "{昨日|きのう} 、 {本|ほん} を {読|よ}み___ 。", opts: ["ました", "ます", "ません"], a: 0, en: "I read a book yesterday." },
      { q: "{昨日|きのう} は {勉強|べんきょう} し___ 。", opts: ["ませんでした", "ません", "ましょう"], a: 0, en: "I didn't study yesterday." },
    ],
  },
  {
    id: "o",
    title: "〜を",
    meaning: "The object of an action",
    pattern: ["[thing] を [verb]。"],
    notes: [
      "を (read \"o\") marks what the action is done to: what you eat, read, buy, watch.",
      "The kana を is used almost only for this particle.",
    ],
    examples: [
      { jp: "パン を {食|た}べます 。", en: "I eat bread." },
      { jp: "{日本語|にほんご} を {勉強|べんきょう} します 。", en: "I study Japanese." },
      { jp: "テレビ を {見|み}ます 。", en: "I watch TV." },
    ],
    practice: [
      { q: "{水|みず} ___ {飲|の}みます 。", opts: ["を", "に", "で"], a: 0, en: "I drink water." },
      { q: "{手紙|てがみ} ___ {書|か}きます 。", opts: ["を", "へ", "と"], a: 0, en: "I write a letter." },
    ],
  },
  {
    id: "ni-he",
    title: "〜に・〜へ",
    meaning: "Time and destination",
    pattern: ["[time] に [verb]。", "[place] に / へ 行きます。"],
    notes: [
      "に marks a specific time: 七時に (at seven), 日曜日に (on Sunday).",
      "Words like 今日, 明日 and 毎日 don't take に.",
      "に or へ (read \"e\") marks where you're going: 学校に行きます / 学校へ行きます.",
    ],
    examples: [
      { jp: "{七時|しちじ} に {起|お}きます 。", en: "I get up at seven." },
      { jp: "{日曜日|にちようび} に デパート へ {行|い}きます 。", en: "I'll go to the department store on Sunday." },
      { jp: "{来年|らいねん} 、 {日本|にほん} へ {行|い}きます 。", en: "I'll go to Japan next year." },
    ],
    practice: [
      { q: "{九時|くじ} ___ {寝|ね}ます 。", opts: ["に", "を", "が"], a: 0, en: "I go to bed at nine." },
      { q: "{学校|がっこう} ___ {行|い}きます 。", opts: ["へ", "を", "も"], a: 0, en: "I go to school." },
    ],
  },
  {
    id: "de",
    title: "〜で",
    meaning: "Where it happens, how you do it",
    pattern: ["[place] で [verb]。", "[tool / transport] で [verb]。"],
    notes: [
      "で marks where an action happens: 図書館で勉強します (I study at the library).",
      "で also marks the tool or transport: バスで行きます (go by bus), はしで食べます (eat with chopsticks).",
    ],
    examples: [
      { jp: "{図書館|としょかん} で {勉強|べんきょう} します 。", en: "I study at the library." },
      { jp: "{電車|でんしゃ} で {会社|かいしゃ} へ {行|い}きます 。", en: "I go to the office by train." },
      { jp: "はし で {食|た}べます 。", en: "I eat with chopsticks." },
    ],
    practice: [
      { q: "レストラン ___ {晩|ばん}ごはん を {食|た}べます 。", opts: ["で", "を", "へ"], a: 0, en: "I eat dinner at a restaurant." },
      { q: "バス ___ {行|い}きます 。", opts: ["で", "を", "は"], a: 0, en: "I go by bus." },
    ],
  },
  {
    id: "to",
    title: "〜と",
    meaning: "And, with",
    pattern: ["[A] と [B]", "[person] と [verb]。"],
    notes: [
      "と joins nouns into a complete list: パンとたまご (bread and eggs).",
      "と also means \"with\" someone: 友だちと行きます (I'll go with a friend).",
    ],
    examples: [
      { jp: "パン と たまご を {食|た}べます 。", en: "I eat bread and eggs." },
      { jp: "{友|とも}だち と {映画|えいが} を {見|み}ます 。", en: "I'll watch a movie with a friend." },
      { jp: "{母|はは} と {話|はな}しました 。", en: "I talked with my mother." },
    ],
    practice: [
      { q: "{家族|かぞく} ___ {旅行|りょこう} します 。", opts: ["と", "を", "の"], a: 0, en: "I travel with my family." },
      { q: "りんご ___ バナナ を {買|か}いました 。", opts: ["と", "で", "に"], a: 0, en: "I bought apples and bananas." },
    ],
  },
  {
    id: "arimasu-imasu",
    title: "あります・います",
    meaning: "There is / to have",
    pattern: ["[place] に [thing] が あります。", "[place] に [person/animal] が います。"],
    notes: [
      "あります is for things and plants. います is for people and animals.",
      "Mark the thing that exists with が and the place with に.",
    ],
    examples: [
      { jp: "{机|つくえ} の {上|うえ} に {本|ほん} が あります 。", en: "There is a book on the desk." },
      { jp: "{公園|こうえん} に {子|こ}ども が います 。", en: "There are children in the park." },
      { jp: "{犬|いぬ} が います か 。", en: "Do you have a dog?" },
    ],
    practice: [
      { q: "{部屋|へや} に ねこ が ___ 。", opts: ["います", "あります", "です"], a: 0, en: "There's a cat in the room.", why: "A cat is alive, so use います." },
      { q: "かばん の {中|なか} に {財布|さいふ} が ___ 。", opts: ["あります", "います", "いきます"], a: 0, en: "There's a wallet in the bag." },
    ],
  },
  {
    id: "i-adj",
    title: "い-adjectives",
    meaning: "高い, 大きい, おいしい …",
    pattern: ["[adj]い です。", "[adj]くない です。"],
    notes: [
      "い-adjectives end in い: 高い (expensive), 大きい (big), おいしい (tasty).",
      "Negative: drop the い and add くないです: 高い → 高くないです.",
      "いい (good) is irregular: よくないです.",
      "Before a noun, use the adjective as it is: 高い車 (an expensive car).",
    ],
    examples: [
      { jp: "この ケーキ は おいしい です 。", en: "This cake is delicious." },
      { jp: "{今日|きょう} は {寒|さむ}くない です 。", en: "It isn't cold today." },
      { jp: "{大|おお}きい {家|いえ} です 。", en: "It's a big house." },
    ],
    practice: [
      { q: "この {本|ほん} は {高|たか}___ です 。", opts: ["くない", "じゃない", "な"], a: 0, en: "This book isn't expensive." },
      { q: "{今日|きょう} は {天気|てんき} が ___ です 。", opts: ["いい", "いく", "いいな"], a: 0, en: "The weather is nice today." },
    ],
  },
  {
    id: "na-adj",
    title: "な-adjectives",
    meaning: "しずか, きれい, 元気 …",
    pattern: ["[adj] です。", "[adj] じゃありません。", "[adj] な [noun]"],
    notes: [
      "At the end of a sentence, な-adjectives work like nouns: しずかです, しずかじゃありません.",
      "Put な between the adjective and a noun: しずかな町 (a quiet town).",
      "きれい and 有名 look like they end in い, but they're な-adjectives.",
    ],
    examples: [
      { jp: "この {町|まち} は しずか です 。", en: "This town is quiet." },
      { jp: "きれい な {花|はな} です 。", en: "It's a pretty flower." },
      { jp: "{私|わたし} の {部屋|へや} は きれい じゃ ありません 。", en: "My room isn't clean." },
    ],
    practice: [
      { q: "{有名|ゆうめい} ___ {人|ひと} です 。", opts: ["な", "の", "い"], a: 0, en: "(She) is a famous person." },
      { q: "この {公園|こうえん} は しずか ___ 。", opts: ["じゃありません", "くないです", "ません"], a: 0, en: "This park isn't quiet." },
    ],
  },
  {
    id: "adj-past",
    title: "Past adjectives",
    meaning: "Was / wasn't",
    pattern: ["[adj]かった です。 / [adj]くなかった です。", "[な-adj] でした。 / [な-adj] じゃありませんでした。"],
    notes: [
      "い-adjectives: 高い → 高かったです (was expensive), 高くなかったです (wasn't expensive).",
      "いい → よかったです.",
      "な-adjectives and nouns: しずかでした, しずかじゃありませんでした.",
    ],
    examples: [
      { jp: "{旅行|りょこう} は {楽|たの}しかった です 。", en: "The trip was fun." },
      { jp: "{昨日|きのう} は {寒|さむ}くなかった です 。", en: "It wasn't cold yesterday." },
      { jp: "パーティー は にぎやか でした 。", en: "The party was lively." },
    ],
    practice: [
      { q: "テスト は {難|むずか}し___ です 。", opts: ["かった", "い", "くない"], a: 0, en: "The test was difficult." },
      { q: "{昨日|きのう} は ひま ___ 。", opts: ["でした", "かったです", "です"], a: 0, en: "I was free yesterday." },
    ],
  },
  {
    id: "tai",
    title: "〜たい",
    meaning: "Want to …",
    pattern: ["[verb stem] たい です。", "[verb stem] たくない です。"],
    notes: [
      "Take the ます form, drop ます and add たいです: 行きます → 行きたいです (I want to go).",
      "Negative: たくないです (I don't want to).",
      "Use it for your own wishes. Asking someone directly what they want can sound blunt.",
    ],
    examples: [
      { jp: "{日本|にほん} に {行|い}きたい です 。", en: "I want to go to Japan." },
      { jp: "{水|みず} が {飲|の}みたい です 。", en: "I want to drink some water." },
      { jp: "{今日|きょう} は {何|なに} も {食|た}べたくない です 。", en: "I don't want to eat anything today." },
    ],
    practice: [
      { q: "{新|あたら}しい {車|くるま} を {買|か}い___ です 。", opts: ["たい", "ます", "ました"], a: 0, en: "I want to buy a new car." },
      { q: "{今日|きょう} は {勉強|べんきょう} し___ です 。", opts: ["たくない", "たい", "ません"], a: 0, en: "I don't want to study today." },
    ],
  },
  {
    id: "mashou",
    title: "〜ましょう・〜ませんか",
    meaning: "Let's … / Won't you …?",
    pattern: ["[verb stem] ましょう。", "[verb stem] ませんか。", "[verb stem] ましょうか。"],
    notes: [
      "ましょう = \"let's\": 行きましょう (let's go).",
      "ませんか is a polite invitation, \"would you like to …?\": 一緒に行きませんか.",
      "ましょうか offers help or makes a suggestion: \"shall I / shall we …?\"",
    ],
    examples: [
      { jp: "{一緒|いっしょ} に {昼|ひる}ごはん を {食|た}べません か 。", en: "Would you like to have lunch together?" },
      { jp: "いい です ね 。 {食|た}べましょう 。", en: "Sounds good. Let's eat." },
      { jp: "{窓|まど} を {開|あ}けましょう か 。", en: "Shall I open the window?" },
    ],
    practice: [
      { q: "{一緒|いっしょ} に {帰|かえ}り___ 。", opts: ["ましょう", "ました", "ません"], a: 0, en: "Let's go home together." },
      { q: "{土曜日|どようび} に テニス を し___ 。", opts: ["ませんか", "ましょうか", "ませんでした"], a: 0, en: "Would you like to play tennis on Saturday?" },
    ],
  },
  {
    id: "te-kudasai",
    title: "〜てください",
    meaning: "Please do …",
    pattern: ["[verb て-form] ください。", "[verb ない-form] で ください。"],
    notes: [
      "A verb's て-form plus ください makes a polite request.",
      "Some て-forms: 食べる → 食べて, 見る → 見て, 書く → 書いて, 読む → 読んで, 行く → 行って, する → して, 来る → 来て.",
      "To ask someone not to do something: ないでください.",
    ],
    examples: [
      { jp: "ちょっと {待|ま}って ください 。", en: "Please wait a moment." },
      { jp: "ここ に {名前|なまえ} を {書|か}いて ください 。", en: "Please write your name here." },
      { jp: "{写真|しゃしん} を とらない で ください 。", en: "Please don't take photos." },
    ],
    practice: [
      { q: "もう {一度|いちど} {言|い}って ___ 。", opts: ["ください", "ます", "ましょう"], a: 0, en: "Please say it again." },
      { q: "この {本|ほん} を {読|よ}___ ください 。", opts: ["んで", "いて", "って"], a: 0, en: "Please read this book.", why: "読む → 読んで (む verbs take んで)." },
    ],
  },
  {
    id: "te-imasu",
    title: "〜ています",
    meaning: "Is doing / ongoing state",
    pattern: ["[verb て-form] います。"],
    notes: [
      "て-form + います describes something happening right now: 今、食べています (I'm eating now).",
      "It also describes an ongoing state: 東京に住んでいます (I live in Tokyo).",
    ],
    examples: [
      { jp: "{今|いま} 、 {雨|あめ} が {降|ふ}って います 。", en: "It's raining now." },
      { jp: "{田中|たなか} さん は {本|ほん} を {読|よ}んで います 。", en: "Mr. Tanaka is reading a book." },
      { jp: "{私|わたし} は {大阪|おおさか} に {住|す}んで います 。", en: "I live in Osaka." },
    ],
    practice: [
      { q: "{弟|おとうと} は {今|いま} テレビ を {見|み}て ___ 。", opts: ["います", "あります", "ください"], a: 0, en: "My little brother is watching TV now." },
      { q: "{母|はは} は {今|いま} {料理|りょうり} を し___ います 。", opts: ["て", "た", "ます"], a: 0, en: "My mother is cooking right now." },
    ],
  },
  {
    id: "kara-ga",
    title: "〜から・〜が",
    meaning: "Because …, but …",
    pattern: ["[reason] から、[result]。", "[sentence 1] が、[sentence 2]。"],
    notes: [
      "から after a reason means \"because / so\": 寒いですから、窓を閉めます.",
      "が between two sentences means \"but\": 高いですが、おいしいです.",
      "Both attach to the end of the first part.",
    ],
    examples: [
      { jp: "{時間|じかん} が ありません から 、 タクシー で {行|い}きます 。", en: "I don't have time, so I'll take a taxi." },
      { jp: "この {店|みせ} は {高|たか}い です が 、 おいしい です 。", en: "This place is expensive, but it's good." },
      { jp: "{暑|あつ}い です から 、 {窓|まど} を {開|あ}けます 。", en: "It's hot, so I'll open the window." },
    ],
    practice: [
      { q: "{頭|あたま} が {痛|いた}い です ___ 、 {休|やす}みます 。", opts: ["から", "が", "と"], a: 0, en: "My head hurts, so I'll rest." },
      { q: "{日本語|にほんご} は {難|むずか}しい です ___ 、 {面白|おもしろ}い です 。", opts: ["が", "から", "を"], a: 0, en: "Japanese is hard, but interesting." },
    ],
  },
  {
    id: "yori",
    title: "A は B より 〜",
    meaning: "Comparing two things",
    pattern: ["[A] は [B] より [adj] です。", "[A] と [B] と どちらが [adj] ですか。"],
    notes: [
      "A は B より [adjective] です means \"A is more [adjective] than B\".",
      "Ask which with AとBとどちらが～ですか, and answer with Aのほうが～です.",
    ],
    examples: [
      { jp: "{東京|とうきょう} は {大阪|おおさか} より {大|おお}きい です 。", en: "Tokyo is bigger than Osaka." },
      { jp: "{電車|でんしゃ} と バス と どちら が {速|はや}い です か 。", en: "Which is faster, the train or the bus?" },
      { jp: "{電車|でんしゃ} の ほう が {速|はや}い です 。", en: "The train is faster." },
    ],
    practice: [
      { q: "{今日|きょう} は {昨日|きのう} ___ {暑|あつ}い です 。", opts: ["より", "ほう", "から"], a: 0, en: "Today is hotter than yesterday." },
      { q: "コーヒー と {紅茶|こうちゃ} と ___ が {好|す}き です か 。", opts: ["どちら", "どこ", "だれ"], a: 0, en: "Which do you like better, coffee or tea?" },
    ],
  },
  {
    id: "suki",
    title: "〜が好き・〜が上手",
    meaning: "Likes and skills",
    pattern: ["[thing] が 好き です。", "[thing] が 上手 です。"],
    notes: [
      "Likes, dislikes and skills mark their object with が, not を: すしが好きです.",
      "好き (like), きらい (dislike), 上手 (good at) and 下手 (bad at) are な-adjectives.",
      "大好き means \"really like / love\".",
    ],
    examples: [
      { jp: "{私|わたし} は {音楽|おんがく} が {好|す}き です 。", en: "I like music." },
      { jp: "{兄|あに} は {料理|りょうり} が {上手|じょうず} です 。", en: "My older brother is good at cooking." },
      { jp: "{野菜|やさい} が あまり {好|す}き じゃ ありません 。", en: "I don't really like vegetables." },
    ],
    practice: [
      { q: "{私|わたし} は {犬|いぬ} ___ {好|す}き です 。", opts: ["が", "を", "に"], a: 0, en: "I like dogs." },
      { q: "{父|ちち} は テニス が ___ です 。", opts: ["上手", "上手い", "上手な"], a: 0, en: "My father is good at tennis." },
    ],
  },
];

const GRAMMAR_BY_ID = Object.fromEntries(GRAMMAR_N5.map((g) => [g.id, g]));

function grammarById(id) {
  return GRAMMAR_BY_ID[id] || null;
}
