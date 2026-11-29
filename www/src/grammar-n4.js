/* JLPT N4 grammar lessons. Same format and sentence markup as grammar-n5.js,
 * plus `unit`, which groups lessons on the list page.
 *
 * Loaded on demand by levels.js. Exposes globals: GRAMMAR_N4.
 * tools/check_grammar.js validates the markup.
 */

const GRAMMAR_N4 = [
  /* ---------- Plain speech & verb forms ---------- */
  {
    id: "n4-plain-form",
    unit: "Plain speech & verb forms",
    title: "Plain form (〜る・〜ない・〜た)",
    meaning: "Casual verb forms",
    pattern: ["[dictionary form] 食べる", "[ない-form] 食べない", "[た-form] 食べた", "[なかった-form] 食べなかった"],
    notes: [
      "Plain forms are for friends and family, and for the inside of longer sentences: 食べます → 食べる, 食べません → 食べない, 食べました → 食べた, 食べませんでした → 食べなかった.",
      "る-verbs (食べる, 見る) drop る and add ない or た. う-verbs change their last sound: 書く → 書かない / 書いた, 飲む → 飲まない / 飲んだ, 買う → 買わない / 買った.",
      "Irregular: する → しない / した, 来る → 来ない (こない) / 来た (きた), ある → ない.",
      "です in casual speech: 学生だ (or just 学生), 学生じゃない, 学生だった.",
    ],
    examples: [
      { jp: "{明日|あした} {学校|がっこう} {行|い}く ？", en: "Are you going to school tomorrow?" },
      { jp: "{昨日|きのう} は {何|なに} も {食|た}べなかった 。", en: "I didn't eat anything yesterday." },
      { jp: "この {映画|えいが} 、 もう {見|み}た ？", en: "Have you seen this movie yet?" },
    ],
    practice: [
      { q: "{毎朝|まいあさ} コーヒー を {飲|の}___ 。", opts: ["む", "まない", "んだ"], a: 0, en: "I drink coffee every morning." },
      { q: "{昨日|きのう} は {学校|がっこう} に {行|い}か___ 。", opts: ["なかった", "ない", "った"], a: 0, en: "I didn't go to school yesterday." },
      { q: "{日曜日|にちようび} 、 {何|なに} ___ ？", opts: ["した", "しない", "する"], a: 0, en: "What did you do on Sunday?" },
    ],
  },
  {
    id: "n4-potential",
    unit: "Plain speech & verb forms",
    title: "〜られる・〜える (potential)",
    meaning: "Can do …",
    pattern: ["[る-verb] → られる (食べられる)", "[う-verb] → え-sound + る (書ける, 飲める)", "[thing] が [potential verb]"],
    notes: [
      "る-verbs: 食べる → 食べられる, 見る → 見られる. In speech many people drop the ら: 見れる.",
      "う-verbs: move the last sound to the え row and add る: 書く → 書ける, 話す → 話せる, 泳ぐ → 泳げる, 買う → 買える.",
      "する → できる, 来る → 来られる (こられる).",
      "The thing you can do usually takes が instead of を: 日本語が話せます.",
    ],
    examples: [
      { jp: "{私|わたし} は {漢字|かんじ} が {少|すこ}し {読|よ}めます 。", en: "I can read a few kanji." },
      { jp: "ここ から {富士山|ふじさん} が {見|み}られます 。", en: "You can see Mt. Fuji from here." },
      { jp: "{弟|おとうと} は まだ {泳|およ}げない 。", en: "My little brother can't swim yet." },
    ],
    practice: [
      { q: "{英語|えいご} が {話|はな}___ か 。", opts: ["せます", "します", "さます"], a: 0, en: "Can you speak English?" },
      { q: "{明日|あした} {来|こ}___ か 。", opts: ["られます", "ります", "させます"], a: 0, en: "Can you come tomorrow?" },
      { q: "ピアノ が ___ 。", opts: ["できます", "します", "されます"], a: 0, en: "I can play the piano.", why: "する becomes できる." },
    ],
  },
  {
    id: "n4-volitional",
    unit: "Plain speech & verb forms",
    title: "〜よう・〜おう (volitional)",
    meaning: "Let's … / I think I'll …",
    pattern: ["[る-verb] → よう (食べよう)", "[う-verb] → お-sound + う (行こう, 飲もう)", "[volitional] と 思って います。"],
    notes: [
      "The volitional is the casual version of ましょう: 行きましょう → 行こう (let's go).",
      "る-verbs: 食べる → 食べよう. う-verbs move the last sound to the お row and add う: 書く → 書こう, 待つ → 待とう, 帰る → 帰ろう. する → しよう, 来る → 来よう (こよう).",
      "Volitional + と思っています says what you're planning: 来年、日本へ行こうと思っています (I'm thinking of going to Japan next year).",
    ],
    examples: [
      { jp: "{疲|つか}れた ね 。 ちょっと {休|やす}もう 。", en: "That was tiring. Let's take a short break." },
      { jp: "{週末|しゅうまつ} は {映画|えいが} を {見|み}よう と {思|おも}って います 。", en: "I'm thinking of seeing a movie this weekend." },
      { jp: "{一緒|いっしょ} に {帰|かえ}ろう 。", en: "Let's go home together." },
    ],
    practice: [
      { q: "{駅|えき} まで {歩|ある}___ 。", opts: ["こう", "きます", "かない"], a: 0, en: "Let's walk to the station." },
      { q: "{夏休|なつやす}み に {旅行|りょこう} ___ と {思|おも}って います 。", opts: ["しよう", "します", "しろう"], a: 0, en: "I'm thinking of taking a trip over summer vacation." },
    ],
  },
  {
    id: "n4-tsumori",
    unit: "Plain speech & verb forms",
    title: "〜つもりです",
    meaning: "Plan to / intend to …",
    pattern: ["[dictionary form] つもり です。", "[ない-form] つもり です。"],
    notes: [
      "つもり says what you've decided to do: 来年、結婚するつもりです (I plan to get married next year).",
      "For something you've decided not to do: ないつもりです.",
      "It sounds more decided than volitional + と思っています.",
    ],
    examples: [
      { jp: "{来年|らいねん} {日本|にほん} で {働|はたら}く つもり です 。", en: "I plan to work in Japan next year." },
      { jp: "{今日|きょう} は どこ に も {行|い}かない つもり です 。", en: "I'm not planning to go anywhere today." },
      { jp: "{夏休|なつやす}み に {何|なに} を する つもり です か 。", en: "What are you planning to do over summer vacation?" },
    ],
    practice: [
      { q: "{明日|あした} は {早|はや}く {起|お}きる ___ です 。", opts: ["つもり", "ため", "ながら"], a: 0, en: "I plan to get up early tomorrow." },
      { q: "もう タバコ は {吸|す}わ___ つもり です 。", opts: ["ない", "なくて", "ないで"], a: 0, en: "I don't intend to smoke anymore." },
    ],
  },

  /* ---------- Experiences & sequences ---------- */
  {
    id: "n4-ta-koto",
    unit: "Experiences & sequences",
    title: "〜たことがある",
    meaning: "Have done … before",
    pattern: ["[た-form] こと が あります。", "[た-form] こと が ありません。"],
    notes: [
      "Talks about experiences: 日本に行ったことがあります (I've been to Japan).",
      "Negative: 〜たことがありません (I've never …).",
      "Ask about experiences with 〜たことがありますか.",
    ],
    examples: [
      { jp: "{私|わたし} は {富士山|ふじさん} に {登|のぼ}った こと が あります 。", en: "I've climbed Mt. Fuji." },
      { jp: "{納豆|なっとう} を {食|た}べた こと が あります か 。", en: "Have you ever eaten natto?" },
      { jp: "{一度|いちど} も {飛行機|ひこうき} に {乗|の}った こと が ありません 。", en: "I've never once been on a plane." },
    ],
    practice: [
      { q: "{着物|きもの} を {着|き}た こと ___ あります 。", opts: ["が", "を", "に"], a: 0, en: "I've worn a kimono." },
      { q: "{京都|きょうと} に {行|い}___ こと が あります か 。", opts: ["った", "く", "って"], a: 0, en: "Have you ever been to Kyoto?" },
    ],
  },
  {
    id: "n4-tari",
    unit: "Experiences & sequences",
    title: "〜たり〜たりする",
    meaning: "Do things like … and …",
    pattern: ["[た-form] り [た-form] り します。"],
    notes: [
      "Lists a few example actions and hints there were others: 週末は掃除したり洗濯したりします.",
      "Make it from the た-form + り: 読んだり, 見たり, 行ったり.",
      "The sentence ends with する in the tense you need: 〜たりしました (did things like …).",
    ],
    examples: [
      { jp: "{休|やす}み の {日|ひ} は {本|ほん} を {読|よ}んだり {音楽|おんがく} を {聞|き}いたり します 。", en: "On my days off I read, listen to music and so on." },
      { jp: "{京都|きょうと} で お{寺|てら} を {見|み}たり {写真|しゃしん} を {撮|と}ったり しました 。", en: "In Kyoto we visited temples, took photos and so on." },
      { jp: "{子|こ}ども たち は {走|はし}ったり {歌|うた}ったり して います 。", en: "The kids are running around and singing." },
    ],
    practice: [
      { q: "{昨日|きのう} は {買|か}い{物|もの} を したり {料理|りょうり} を ___ しました 。", opts: ["したり", "して", "する"], a: 0, en: "Yesterday I did some shopping, some cooking and so on." },
      { q: "{夜|よる} は テレビ を {見|み}___ {本|ほん} を {読|よ}んだり します 。", opts: ["たり", "て", "ながら"], a: 0, en: "In the evenings I watch TV, read and so on." },
    ],
  },
  {
    id: "n4-nagara",
    unit: "Experiences & sequences",
    title: "〜ながら",
    meaning: "While …ing",
    pattern: ["[ます-stem] ながら [main action]"],
    notes: [
      "Two things one person does at the same time: 音楽を聞きながら勉強します (I study while listening to music).",
      "Take the ます form and swap ます for ながら: 歩きます → 歩きながら.",
      "The main action comes last; the ながら action is in the background.",
    ],
    examples: [
      { jp: "{音楽|おんがく} を {聞|き}きながら {勉強|べんきょう} します 。", en: "I study while listening to music." },
      { jp: "{歩|ある}きながら {電話|でんわ} を しない で ください 。", en: "Please don't talk on the phone while walking." },
      { jp: "{父|ちち} は いつも テレビ を {見|み}ながら ご{飯|はん} を {食|た}べます 。", en: "My father always eats while watching TV." },
    ],
    practice: [
      { q: "コーヒー を {飲|の}み___ {新聞|しんぶん} を {読|よ}みます 。", opts: ["ながら", "たり", "てから"], a: 0, en: "I read the paper while drinking coffee." },
      { q: "{歌|うた} を {歌|うた}い___ {料理|りょうり} を します 。", opts: ["ながら", "ます", "た"], a: 0, en: "I cook while singing." },
    ],
  },
  {
    id: "n4-mae-ato",
    unit: "Experiences & sequences",
    title: "〜前に・〜てから・〜た後で",
    meaning: "Before / after …",
    pattern: ["[dictionary form] 前 に", "[て-form] から", "[た-form] 後 で", "[noun] の 前 に / [noun] の 後 で"],
    notes: [
      "前に (before) always takes the dictionary form, even about the past: 寝る前に歯をみがきます.",
      "てから (after doing) stresses doing one thing first: 手を洗ってから食べます.",
      "た後で (after) is a little looser about the order: 授業が終わった後で、図書館に行きました.",
      "With nouns: 食事の前に, 仕事の後で.",
    ],
    examples: [
      { jp: "{寝|ね}る {前|まえ} に {歯|は} を みがきます 。", en: "I brush my teeth before going to bed." },
      { jp: "{手|て} を {洗|あら}って から {食|た}べて ください 。", en: "Please wash your hands before eating." },
      { jp: "{仕事|しごと} の {後|あと} で {友|とも}だち と {飲|の}み に {行|い}きました 。", en: "After work I went for a drink with friends." },
    ],
    practice: [
      { q: "{日本|にほん} に {来|く}る ___ {日本語|にほんご} を {勉強|べんきょう} しました 。", opts: ["まえに", "あとで", "てから"], a: 0, en: "I studied Japanese before coming to Japan." },
      { q: "{宿題|しゅくだい} を ___ から {遊|あそ}びます 。", opts: ["して", "した", "する"], a: 0, en: "I'll play after I do my homework." },
      { q: "{映画|えいが} を {見|み}た ___ 、 {晩|ばん}ご{飯|はん} を {食|た}べました 。", opts: ["あとで", "まえに", "ながら"], a: 0, en: "After the movie, we had dinner." },
    ],
  },

  /* ---------- Permission & rules ---------- */
  {
    id: "n4-temo-ii",
    unit: "Permission & rules",
    title: "〜てもいい・〜なくてもいい",
    meaning: "May … / don't have to …",
    pattern: ["[て-form] も いい です。", "[て-form] も いい です か。", "[ない-form → なくて] も いい です。"],
    notes: [
      "て-form + もいいです gives permission: 写真を撮ってもいいです (you may take photos).",
      "Ask for permission with 〜てもいいですか: 窓を開けてもいいですか.",
      "なくてもいいです: you don't have to: 明日は来なくてもいいです.",
    ],
    examples: [
      { jp: "ここ に {座|すわ}って も いい です か 。", en: "May I sit here?" },
      { jp: "この ペン を {使|つか}って も いい です よ 。", en: "You can use this pen." },
      { jp: "{土曜日|どようび} は {学校|がっこう} に {行|い}かなくて も いい です 。", en: "I don't have to go to school on Saturday." },
    ],
    practice: [
      { q: "トイレ に {行|い}って ___ いい です か 。", opts: ["も", "は", "を"], a: 0, en: "May I go to the restroom?" },
      { q: "{急|いそ}が___ も いい です よ 。", opts: ["なくて", "ないで", "なく"], a: 0, en: "You don't have to hurry." },
    ],
  },
  {
    id: "n4-tewa-ikenai",
    unit: "Permission & rules",
    title: "〜てはいけない",
    meaning: "Must not …",
    pattern: ["[て-form] は いけません。", "(casual) 〜ちゃだめ / 〜じゃだめ"],
    notes: [
      "て-form + はいけません forbids something: ここでタバコを吸ってはいけません.",
      "It's strong, so it's for rules, parents and teachers. To ask nicely, use ないでください.",
      "In casual speech てはいけない often becomes ちゃいけない or ちゃだめ.",
    ],
    examples: [
      { jp: "{美術館|びじゅつかん} で {写真|しゃしん} を {撮|と}って は いけません 。", en: "You must not take photos in the museum." },
      { jp: "ここ に {車|くるま} を {止|と}めて は いけません 。", en: "You mustn't park here." },
      { jp: "{授業中|じゅぎょうちゅう} に {寝|ね}て は いけません よ 。", en: "You mustn't sleep in class." },
    ],
    practice: [
      { q: "{図書館|としょかん} で {話|はな}して ___ いけません 。", opts: ["は", "が", "も"], a: 0, en: "You must not talk in the library." },
      { q: "この {水|みず} を {飲|の}___ は いけません 。", opts: ["んで", "んだ", "む"], a: 0, en: "You must not drink this water." },
    ],
  },
  {
    id: "n4-nakereba",
    unit: "Permission & rules",
    title: "〜なければならない",
    meaning: "Must / have to …",
    pattern: ["[ない-form → なければ] なりません。", "[ない-form → なくて] は いけません。", "(casual) 〜なきゃ / 〜なくちゃ"],
    notes: [
      "Drop the い of the ない-form and add ければなりません: 行かない → 行かなければなりません (I have to go).",
      "なくてはいけません means the same; なければなりません sounds a little more formal.",
      "Casual: 行かなきゃ, 行かなくちゃ.",
    ],
    examples: [
      { jp: "{明日|あした} は {早|はや}く {起|お}きなければ なりません 。", en: "I have to get up early tomorrow." },
      { jp: "{薬|くすり} を {飲|の}まなくて は いけません 。", en: "I have to take my medicine." },
      { jp: "もう {帰|かえ}らなきゃ 。", en: "I've got to go home now." },
    ],
    practice: [
      { q: "{毎日|まいにち} {漢字|かんじ} を {勉強|べんきょう} し___ なりません 。", opts: ["なければ", "なくて", "ないで"], a: 0, en: "I have to study kanji every day." },
      { q: "{宿題|しゅくだい} を {出|だ}さ___ は いけません 。", opts: ["なくて", "なければ", "ないで"], a: 0, en: "I have to hand in my homework." },
    ],
  },

  /* ---------- て-form helpers ---------- */
  {
    id: "n4-te-shimau",
    unit: "て-form helpers",
    title: "〜てしまう",
    meaning: "Finish … / end up …ing",
    pattern: ["[て-form] しまいました。", "(casual) 〜ちゃった / 〜じゃった"],
    notes: [
      "Something is completely done: 本を全部読んでしまいました (I've finished the whole book).",
      "Often it adds regret, something that happened by accident: 財布をなくしてしまいました (I lost my wallet).",
      "Casual: 〜てしまった → 〜ちゃった, 〜でしまった → 〜じゃった: 忘れちゃった.",
    ],
    examples: [
      { jp: "{電車|でんしゃ} に {傘|かさ} を {忘|わす}れて しまいました 。", en: "I left my umbrella on the train." },
      { jp: "ケーキ を {全部|ぜんぶ} {食|た}べて しまった 。", en: "I ate the whole cake." },
      { jp: "{宿題|しゅくだい} は もう やって しまいました 。", en: "I've already finished my homework." },
    ],
    practice: [
      { q: "{寝坊|ねぼう} して {学校|がっこう} に {遅|おく}れて ___ 。", opts: ["しまいました", "おきました", "みました"], a: 0, en: "I overslept and ended up late for school." },
      { q: "{大切|たいせつ} な コップ を {割|わ}って しま___ 。", opts: ["った", "う", "おう"], a: 0, en: "I broke my favorite glass." },
    ],
  },
  {
    id: "n4-te-oku",
    unit: "て-form helpers",
    title: "〜ておく",
    meaning: "Do in advance / leave as is",
    pattern: ["[て-form] おきます。", "(casual) 〜とく / 〜どく"],
    notes: [
      "Doing something now so you're ready later: 旅行の前にホテルを予約しておきます.",
      "It can also mean leaving something as it is: 窓を開けておいてください (please leave the window open).",
      "Casual: しておく → しとく, 読んでおく → 読んどく.",
    ],
    examples: [
      { jp: "{旅行|りょこう} の {前|まえ} に ホテル を {予約|よやく} して おきます 。", en: "I'll book a hotel before the trip." },
      { jp: "{会議|かいぎ} の {資料|しりょう} を コピー して おきました 。", en: "I copied the documents for the meeting ahead of time." },
      { jp: "{暑|あつ}い から 、 {窓|まど} を {開|あ}けて おいて ください 。", en: "It's hot, so please leave the window open." },
    ],
    practice: [
      { q: "パーティー の {前|まえ} に {飲|の}み{物|もの} を {買|か}って ___ 。", opts: ["おきます", "しまいます", "みます"], a: 0, en: "I'll buy drinks before the party." },
      { q: "{使|つか}った {後|あと} は {片付|かたづ}けて お___ ください 。", opts: ["いて", "いた", "く"], a: 0, en: "Please put it away after you use it." },
    ],
  },
  {
    id: "n4-te-miru",
    unit: "て-form helpers",
    title: "〜てみる",
    meaning: "Try …ing (and see)",
    pattern: ["[て-form] みます。", "[て-form] みたい です。"],
    notes: [
      "To do something and see how it goes: この服を着てみます (I'll try this on).",
      "〜てみたいです: you'd like to try something: 一度、富士山に登ってみたいです.",
    ],
    examples: [
      { jp: "この {靴|くつ} 、 {履|は}いて みて も いい です か 。", en: "Can I try these shoes on?" },
      { jp: "{新|あたら}しい ラーメン {屋|や} に {行|い}って みました 。", en: "I tried out the new ramen place." },
      { jp: "いつか {一人|ひとり} で {旅行|りょこう} して みたい です 。", en: "Someday I'd like to try traveling alone." },
    ],
    practice: [
      { q: "おいしい です よ 。 {食|た}べて ___ ください 。", opts: ["みて", "おいて", "しまって"], a: 0, en: "It's good. Try some!" },
      { q: "{一度|いちど} {着物|きもの} を {着|き}て み___ です 。", opts: ["たい", "ます", "ない"], a: 0, en: "I'd like to try wearing a kimono once." },
    ],
  },
  {
    id: "n4-te-aru",
    unit: "て-form helpers",
    title: "〜てある",
    meaning: "Has been done (on purpose)",
    pattern: ["[thing] が [て-form of a verb with an object] あります。"],
    notes: [
      "A state someone left on purpose: 窓が開けてあります (the window has been opened).",
      "It uses verbs that take an object (開ける, 書く, 置く); the object becomes the subject with が.",
      "Compare: 窓が開いています just says the window is open; 開けてあります says someone opened it for a reason.",
    ],
    examples: [
      { jp: "{黒板|こくばん} に {名前|なまえ} が {書|か}いて あります 。", en: "Names have been written on the blackboard." },
      { jp: "{机|つくえ} の {上|うえ} に {花|はな} が {飾|かざ}って あります 。", en: "Flowers have been set out on the desk." },
      { jp: "ビール は もう {冷|ひ}やして あります よ 。", en: "The beer's already been chilled." },
    ],
    practice: [
      { q: "{壁|かべ} に カレンダー が はって ___ 。", opts: ["あります", "います", "おきます"], a: 0, en: "A calendar has been put up on the wall." },
      { q: "テーブル に お{皿|さら} が {並|なら}べて ___ 。", opts: ["あります", "います", "みます"], a: 0, en: "The plates have been set out on the table." },
    ],
  },

  /* ---------- Giving & receiving ---------- */
  {
    id: "n4-ageru",
    unit: "Giving & receiving",
    title: "あげる・くれる・もらう",
    meaning: "Giving and receiving",
    pattern: ["[giver] は [receiver] に [thing] を あげます。", "[giver] が [私] に [thing] を くれます。", "[receiver] は [giver] に / から [thing] を もらいます。"],
    notes: [
      "あげる: give to someone else: 私は友だちにプレゼントをあげました.",
      "くれる: someone gives to me (or my family, my group): 友だちが私に本をくれました.",
      "もらう: receive, told from the receiver's side: 私は友だちに本をもらいました.",
      "Polite forms: さしあげる (humble give), くださる (they give me), いただく (humble receive).",
    ],
    examples: [
      { jp: "{私|わたし} は {妹|いもうと} に {誕生日|たんじょうび} プレゼント を あげました 。", en: "I gave my little sister a birthday present." },
      { jp: "{田中|たなか} さん が {私|わたし} に お{土産|みやげ} を くれました 。", en: "Ms. Tanaka gave me a souvenir." },
      { jp: "{父|ちち} から {時計|とけい} を もらいました 。", en: "I got a watch from my father." },
    ],
    practice: [
      { q: "{友|とも}だち が {私|わたし} に チョコレート を ___ 。", opts: ["くれました", "あげました", "もらいました"], a: 0, en: "My friend gave me chocolate." },
      { q: "{私|わたし} は {先生|せんせい} に {本|ほん} を ___ 。", opts: ["いただきました", "くださいました", "くれました"], a: 0, en: "I received a book from my teacher." },
    ],
  },
  {
    id: "n4-te-ageru",
    unit: "Giving & receiving",
    title: "〜てあげる・〜てくれる・〜てもらう",
    meaning: "Doing things for each other",
    pattern: ["[て-form] あげます。", "[て-form] くれます。", "[person] に [て-form] もらいます。"],
    notes: [
      "The giving verbs work with actions too. てあげる: do something for someone: 弟に宿題を教えてあげました.",
      "てくれる: someone does something for me, usually with thanks: 友だちが駅まで送ってくれました.",
      "てもらう: I get someone to do something: 母に起こしてもらいました (I had my mom wake me up).",
      "Requests: 〜てくれませんか, more politely 〜てもらえませんか or 〜ていただけませんか.",
    ],
    examples: [
      { jp: "{弟|おとうと} に {自転車|じてんしゃ} の {乗|の}り{方|かた} を {教|おし}えて あげました 。", en: "I taught my little brother how to ride a bike." },
      { jp: "{雨|あめ} の {日|ひ} 、 {友|とも}だち が {傘|かさ} を {貸|か}して くれました 。", en: "On the rainy day, a friend lent me an umbrella." },
      { jp: "{先輩|せんぱい} に レポート を {見|み}て もらいました 。", en: "I had an older student look over my report." },
    ],
    practice: [
      { q: "{母|はは} が お{弁当|べんとう} を {作|つく}って ___ 。", opts: ["くれました", "あげました", "もらいました"], a: 0, en: "My mom made me a packed lunch." },
      { q: "すみません 、 {写真|しゃしん} を {撮|と}って ___ か 。", opts: ["もらえません", "あげません", "くれます"], a: 0, en: "Excuse me, could you take a photo for us?" },
    ],
  },

  /* ---------- If & when ---------- */
  {
    id: "n4-to",
    unit: "If & when",
    title: "〜と (whenever)",
    meaning: "When / whenever … (it always happens)",
    pattern: ["[dictionary form] と 、 [result]"],
    notes: [
      "と links a condition to a result that always or naturally follows: 春になると、桜が咲きます.",
      "It's used for nature, machines, directions and habits: このボタンを押すと、水が出ます.",
      "The second half can't be a request, wish or plan, so no ください or たい after と.",
    ],
    examples: [
      { jp: "{春|はる} に なる と 、 {桜|さくら} が {咲|さ}きます 。", en: "When spring comes, the cherry blossoms bloom." },
      { jp: "この ボタン を {押|お}す と 、 お{湯|ゆ} が {出|で}ます 。", en: "Press this button and hot water comes out." },
      { jp: "まっすぐ {行|い}く と 、 {右|みぎ} に {駅|えき} が あります 。", en: "Go straight and the station is on the right." },
    ],
    practice: [
      { q: "{冬|ふゆ} に なる ___ 、 {雪|ゆき} が {降|ふ}ります 。", opts: ["と", "ても", "のに"], a: 0, en: "When winter comes, it snows." },
      { q: "{右|みぎ} に {曲|ま}がる と 、 {銀行|ぎんこう} が ___ 。", opts: ["あります", "ありましょう", "ありたい"], a: 0, en: "Turn right and there's a bank." },
    ],
  },
  {
    id: "n4-ba",
    unit: "If & when",
    title: "〜ば",
    meaning: "If …",
    pattern: ["[う-verb] え-sound + ば (行けば)", "[る-verb] れば (食べれば)", "[い-adj] ければ (安ければ)"],
    notes: [
      "ば states a condition: 安ければ買います (if it's cheap, I'll buy it).",
      "Verbs move the last sound to the え row and add ば: 行く → 行けば, 読む → 読めば, 食べる → 食べれば. する → すれば, 来る → 来れば (くれば).",
      "い-adjectives drop い and add ければ: 高い → 高ければ. いい → よければ.",
      "〜ばいいですか asks for advice: どうすればいいですか (what should I do?).",
    ],
    examples: [
      { jp: "{天気|てんき} が よければ 、 {海|うみ} に {行|い}きましょう 。", en: "If the weather's good, let's go to the beach." },
      { jp: "{毎日|まいにち} {練習|れんしゅう} すれば 、 {上手|じょうず} に なります よ 。", en: "If you practice every day, you'll get good." },
      { jp: "{駅|えき} まで どう {行|い}けば いい です か 。", en: "How do I get to the station?" },
    ],
    practice: [
      { q: "{安|やす}け___ 、 {買|か}います 。", opts: ["れば", "たら", "と"], a: 0, en: "If it's cheap, I'll buy it." },
      { q: "{薬|くすり} を {飲|の}___ 、 すぐ {治|なお}ります よ 。", opts: ["めば", "んば", "むば"], a: 0, en: "Take the medicine and you'll get better soon." },
    ],
  },
  {
    id: "n4-tara",
    unit: "If & when",
    title: "〜たら",
    meaning: "If / when / once …",
    pattern: ["[た-form] ら", "[い-adj] かったら", "[noun / な-adj] だったら"],
    notes: [
      "たら is the most flexible \"if\": 雨が降ったら、行きません (if it rains, I won't go).",
      "It also means \"when / once\" for something sure to happen: 駅に着いたら、電話してください.",
      "Unlike と, the second half can be a request, wish or plan.",
      "〜たらどうですか suggests something: 医者に行ったらどうですか (why don't you see a doctor?).",
    ],
    examples: [
      { jp: "{雨|あめ} が {降|ふ}ったら 、 {試合|しあい} は {中止|ちゅうし} です 。", en: "If it rains, the game is canceled." },
      { jp: "{家|いえ} に {着|つ}いたら 、 メール して ね 。", en: "Message me when you get home." },
      { jp: "お{金|かね} が たくさん あったら 、 {何|なに} を {買|か}います か 。", en: "If you had lots of money, what would you buy?" },
    ],
    practice: [
      { q: "{仕事|しごと} が {終|お}わっ___ 、 {飲|の}み に {行|い}きましょう 。", opts: ["たら", "ば", "と"], a: 0, en: "When work's over, let's go for a drink." },
      { q: "{暇|ひま} ___ 、 {手伝|てつだ}って ください 。", opts: ["だったら", "かったら", "たら"], a: 0, en: "If you're free, please help me." },
    ],
  },
  {
    id: "n4-nara",
    unit: "If & when",
    title: "〜なら",
    meaning: "If it's … / if you're going to …",
    pattern: ["[noun] なら", "[plain form] なら"],
    notes: [
      "なら picks up something just mentioned and gives advice about it: A: 京都に行きます。 B: 京都なら、金閣寺がいいですよ.",
      "With verbs it means \"if you're going to …\": 車で行くなら、お酒を飲まないでください.",
      "With nouns it's the natural choice: 日曜日なら、時間があります (if it's Sunday, I have time).",
    ],
    examples: [
      { jp: "{日本料理|にほんりょうり} なら 、 すし が {一番|いちばん} {好|す}き です 。", en: "When it comes to Japanese food, I like sushi best." },
      { jp: "{北海道|ほっかいどう} に {行|い}く なら 、 {冬|ふゆ} が いい です よ 。", en: "If you're going to Hokkaido, winter is a good time." },
      { jp: "{明日|あした} なら {大丈夫|だいじょうぶ} です 。", en: "Tomorrow would be fine." },
    ],
    practice: [
      { q: "パソコン を {買|か}う ___ 、 あの {店|みせ} が {安|やす}い です よ 。", opts: ["なら", "たら", "ので"], a: 0, en: "If you're going to buy a computer, that shop is cheap." },
      { q: "{土曜日|どようび} ___ 、 {会|あ}えます 。", opts: ["なら", "ので", "のに"], a: 0, en: "If it's Saturday, we can meet." },
    ],
  },

  /* ---------- Guesses & hearsay ---------- */
  {
    id: "n4-sou-look",
    unit: "Guesses & hearsay",
    title: "〜そうだ (looks like)",
    meaning: "Looks … / seems about to …",
    pattern: ["[ます-stem] そう です。", "[い-adj minus い] そう です。", "[な-adj] そう です。"],
    notes: [
      "From what you can see, something looks a certain way: このケーキはおいしそうです (this cake looks delicious).",
      "With verbs it means something is about to happen: 雨が降りそうです (it looks like it's going to rain).",
      "い-adjectives drop い: 高い → 高そう. いい → よさそう, ない → なさそう.",
      "Before a noun use そうな: おいしそうなケーキ.",
    ],
    examples: [
      { jp: "この ラーメン 、 おいしそう です ね 。", en: "This ramen looks delicious." },
      { jp: "{空|そら} が {暗|くら}い 。 {雨|あめ} が {降|ふ}りそう です 。", en: "The sky is dark. It looks like rain." },
      { jp: "{田中|たなか} さん は {元気|げんき}そう でした 。", en: "Mr. Tanaka looked well." },
    ],
    practice: [
      { q: "あの {人|ひと} は {優|やさ}し___ です 。", opts: ["そう", "いそう", "くそう"], a: 0, en: "That person looks kind." },
      { q: "{荷物|にもつ} が {落|お}ち___ です よ 。", opts: ["そう", "てそう", "りそう"], a: 0, en: "Your bag looks like it's about to fall." },
    ],
  },
  {
    id: "n4-sou-hear",
    unit: "Guesses & hearsay",
    title: "〜そうだ (I hear)",
    meaning: "I hear that …",
    pattern: ["[plain form] そう です。", "[source] に よる と 、 [plain form] そう です。"],
    notes: [
      "Passing on something you heard or read: 明日は雨が降るそうです (I hear it'll rain tomorrow).",
      "It goes after the whole plain form: 降るそう, 降ったそう, 高いそう, 静かだそう, 学生だそう.",
      "Say where you heard it with によると: 天気予報によると、….",
      "Don't mix it up with the \"looks like\" そう: 降りそうです (looks like rain) vs 降るそうです (I hear it'll rain).",
    ],
    examples: [
      { jp: "{天気予報|てんきよほう} に よる と 、 {明日|あした} は {雪|ゆき} が {降|ふ}る そう です 。", en: "According to the forecast, it'll snow tomorrow." },
      { jp: "{山田|やまだ} さん は {来月|らいげつ} {結婚|けっこん} する そう です 。", en: "I hear Mr. Yamada is getting married next month." },
      { jp: "あの {店|みせ} の ケーキ は とても おいしい そう です よ 。", en: "Apparently that shop's cakes are really good." },
    ],
    practice: [
      { q: "ニュース に よる と 、 {昨日|きのう} {地震|じしん} が あった ___ です 。", opts: ["そう", "つもり", "ため"], a: 0, en: "According to the news, there was an earthquake yesterday." },
      { q: "{明日|あした} は {暑|あつ}く なる ___ です 。", opts: ["そう", "そうな", "そうに"], a: 0, en: "I hear it'll get hot tomorrow." },
    ],
  },
  {
    id: "n4-you-mitai",
    unit: "Guesses & hearsay",
    title: "〜ようだ・〜みたいだ",
    meaning: "It seems … / it's like …",
    pattern: ["[plain form] よう です。", "[noun] の よう です。", "[plain form / noun] みたい です。 (casual)"],
    notes: [
      "Your own guess from what you notice: 電気が消えている。誰もいないようです (the lights are off; it seems nobody's in).",
      "It also compares: 夢のようです (it's like a dream). Before nouns: 夢のような話.",
      "みたい means the same in casual speech: 子どもみたい.",
      "Nouns take の before よう but nothing before みたい: 雪のよう / 雪みたい.",
    ],
    examples: [
      { jp: "{誰|だれ} か {来|き}た よう です 。", en: "It seems someone has come." },
      { jp: "{今日|きょう} は {春|はる} の よう な {天気|てんき} です ね 。", en: "Today's weather is like spring." },
      { jp: "{彼|かれ} 、 {風邪|かぜ} を ひいた みたい だ よ 。", en: "Looks like he's caught a cold." },
    ],
    practice: [
      { q: "まるで {夢|ゆめ} ___ です 。", opts: ["のよう", "よう", "みたいな"], a: 0, en: "It's just like a dream." },
      { q: "{彼|かれ} は {日本人|にほんじん} ___ だ 。 {日本語|にほんご} が とても {上手|じょうず} だ 。", opts: ["みたい", "のみたい", "そう"], a: 0, en: "He's like a native speaker. His Japanese is really good." },
    ],
  },
  {
    id: "n4-kamoshirenai",
    unit: "Guesses & hearsay",
    title: "〜かもしれない・〜でしょう",
    meaning: "Might … / probably …",
    pattern: ["[plain form] かもしれません。", "[plain form] でしょう。", "[noun / な-adj] かもしれません / でしょう。"],
    notes: [
      "かもしれません: maybe, a 50/50 guess: 明日は雨かもしれません.",
      "でしょう: probably, a more confident guess, common in weather forecasts: 明日は晴れるでしょう.",
      "Both go after the plain form; nouns and な-adjectives drop だ: 学生かもしれない, 静かでしょう.",
      "Said with rising intonation, でしょう? checks with the listener: \"right?\"",
    ],
    examples: [
      { jp: "{道|みち} が {混|こ}んで いる から 、 {遅|おく}れる かもしれません 。", en: "The roads are busy, so I might be late." },
      { jp: "{明日|あした} は {晴|は}れる でしょう 。", en: "It will probably be sunny tomorrow." },
      { jp: "あの {人|ひと} は {先生|せんせい} かもしれない 。", en: "That person might be a teacher." },
    ],
    practice: [
      { q: "{午後|ごご} は {雨|あめ} が {降|ふ}る ___ 。", opts: ["かもしれません", "かもしれます", "かもしります"], a: 0, en: "It might rain this afternoon." },
      { q: "{田中|たなか} さん は {今日|きょう} {休|やす}み ___ 。", opts: ["でしょう", "だでしょう", "のでしょう"], a: 0, en: "Ms. Tanaka is probably off today." },
    ],
  },
  {
    id: "n4-hazu",
    unit: "Guesses & hearsay",
    title: "〜はずだ",
    meaning: "Should be / is expected to …",
    pattern: ["[plain form] はず です。", "[noun] の はず です。", "[plain form] はず が ありません。"],
    notes: [
      "はず is a confident expectation based on facts: 9時に出たから、もう着いたはずです (he left at nine, so he should be there by now).",
      "Nouns take の, な-adjectives take な: 休みのはず, 静かなはず.",
      "はずがありません: it can't be: そんなはずがありません (that can't be right).",
    ],
    examples: [
      { jp: "{会議|かいぎ} は {三時|さんじ} に {終|お}わる はず です 。", en: "The meeting should finish at three." },
      { jp: "{彼|かれ} は {毎日|まいにち} {練習|れんしゅう} して いる から 、 {上手|じょうず} な はず です 。", en: "He practices every day, so he should be good." },
      { jp: "{鍵|かぎ} は ここ に {置|お}いた はず です 。", en: "I'm sure I left the key here." },
    ],
    practice: [
      { q: "{田中|たなか} さん は {今日|きょう} {来|く}る ___ です 。", opts: ["はず", "はずの", "はずに"], a: 0, en: "Ms. Tanaka should be coming today." },
      { q: "{明日|あした} は {日曜日|にちようび} だ から 、 {銀行|ぎんこう} は {休|やす}み ___ はず です 。", opts: ["の", "な", "だ"], a: 0, en: "Tomorrow's Sunday, so the bank should be closed." },
    ],
  },

  /* ---------- Reasons & purpose ---------- */
  {
    id: "n4-node",
    unit: "Reasons & purpose",
    title: "〜ので",
    meaning: "Because / since …",
    pattern: ["[plain form] ので 、 …", "[noun / な-adj] な ので 、 …"],
    notes: [
      "ので gives a reason, softer and more polite than から: 熱があるので、今日は休みます.",
      "Nouns and な-adjectives take な: 雨なので, 静かなので.",
      "It's good for explaining yourself or asking a favor politely: 時間がないので、急いでください.",
    ],
    examples: [
      { jp: "{頭|あたま} が {痛|いた}い ので 、 {早|はや}く {帰|かえ}ります 。", en: "I have a headache, so I'll go home early." },
      { jp: "{明日|あした} は {休|やす}み な ので 、 ゆっくり {寝|ね}ます 。", en: "Tomorrow's a day off, so I'll sleep in." },
      { jp: "{道|みち} が わからない ので 、 {地図|ちず} を {書|か}いて ください 。", en: "I don't know the way, so please draw me a map." },
    ],
    practice: [
      { q: "{雨|あめ} ___ ので 、 タクシー で {行|い}きます 。", opts: ["な", "だ", "の"], a: 0, en: "It's raining, so I'll take a taxi." },
      { q: "{電車|でんしゃ} が {遅|おく}れた ___ 、 {遅刻|ちこく} しました 。", opts: ["ので", "のに", "ながら"], a: 0, en: "The train was late, so I was late." },
    ],
  },
  {
    id: "n4-noni",
    unit: "Reasons & purpose",
    title: "〜のに",
    meaning: "Even though …",
    pattern: ["[plain form] のに 、 …", "[noun / な-adj] な のに 、 …"],
    notes: [
      "のに joins two things where the second is surprising or disappointing: 勉強したのに、テストが悪かった.",
      "It often sounds frustrated or regretful. At the end of a sentence it's like \"if only …\": 来ればよかったのに.",
      "Nouns and な-adjectives take な: 日曜日なのに, 元気なのに.",
    ],
    examples: [
      { jp: "たくさん {勉強|べんきょう} した のに 、 {試験|しけん} に {落|お}ちました 。", en: "Even though I studied a lot, I failed the exam." },
      { jp: "{約束|やくそく} した のに 、 {彼|かれ} は {来|こ}なかった 。", en: "He promised, but he didn't come." },
      { jp: "{日曜日|にちようび} な のに 、 {会社|かいしゃ} に {行|い}かなければ なりません 。", en: "Even though it's Sunday, I have to go to work." },
    ],
    practice: [
      { q: "{薬|くすり} を {飲|の}んだ ___ 、 まだ {熱|ねつ} が あります 。", opts: ["のに", "ので", "から"], a: 0, en: "Even though I took medicine, I still have a fever." },
      { q: "{冬|ふゆ} ___ のに 、 {今日|きょう} は {暖|あたた}かい です 。", opts: ["な", "の", "だ"], a: 0, en: "Even though it's winter, it's warm today." },
    ],
  },
  {
    id: "n4-shi",
    unit: "Reasons & purpose",
    title: "〜し",
    meaning: "And also … (listing reasons)",
    pattern: ["[plain form] し 、 [plain form] し 、 …"],
    notes: [
      "し lists reasons or points, usually two, that add up to a conclusion: この店は安いし、おいしいし、よく来ます.",
      "It goes after plain forms; nouns and な-adjectives take だ: 便利だし, 学生だし.",
      "One し on its own hints that there are other reasons too.",
    ],
    examples: [
      { jp: "この {部屋|へや} は {広|ひろ}い し 、 {駅|えき} に も {近|ちか}い です 。", en: "This room is spacious, and it's close to the station too." },
      { jp: "{今日|きょう} は {雨|あめ} だ し 、 {寒|さむ}い し 、 {出|で}かけたくない 。", en: "It's raining and it's cold, so I don't want to go out." },
      { jp: "{彼女|かのじょ} は {頭|あたま} も いい し 、 {優|やさ}しい です 。", en: "She's smart, and kind too." },
    ],
    practice: [
      { q: "{時間|じかん} も ない ___ 、 お{金|かね} も ありません 。", opts: ["し", "のに", "ながら"], a: 0, en: "I don't have time, and I don't have money either." },
      { q: "ここ は {静|しず}か ___ し 、 きれい です 。", opts: ["だ", "な", "の"], a: 0, en: "It's quiet here, and pretty." },
    ],
  },
  {
    id: "n4-tame-ni",
    unit: "Reasons & purpose",
    title: "〜ために・〜ように",
    meaning: "In order to / so that …",
    pattern: ["[dictionary form] ため に", "[noun] の ため に", "[potential / ない-form] よう に"],
    notes: [
      "ために: a goal you act on yourself: 日本で働くために、日本語を勉強しています.",
      "With nouns, のために also means \"for the sake of\": 家族のために働きます.",
      "ように: so that something becomes possible, or doesn't happen. It usually follows potential or ない-forms: 忘れないように、メモします.",
    ],
    examples: [
      { jp: "{家|いえ} を {買|か}う ため に 、 お{金|かね} を ためて います 。", en: "I'm saving money to buy a house." },
      { jp: "{健康|けんこう} の ため に 、 {毎朝|まいあさ} {走|はし}って います 。", en: "I run every morning for my health." },
      { jp: "{後|うし}ろ の {人|ひと} に も {聞|き}こえる よう に 、 {大|おお}きい {声|こえ} で {話|はな}して ください 。", en: "Please speak up so the people at the back can hear too." },
    ],
    practice: [
      { q: "{試験|しけん} に {合格|ごうかく} する ___ 、 {毎日|まいにち} {勉強|べんきょう} して います 。", opts: ["ために", "ように", "のに"], a: 0, en: "I study every day to pass the exam.", why: "する is something you do yourself, so ために." },
      { q: "{風邪|かぜ} を ひかない ___ 、 {早|はや}く {寝|ね}ます 。", opts: ["ように", "ながら", "のに"], a: 0, en: "I go to bed early so I don't catch a cold." },
    ],
  },

  /* ---------- Changes & effort ---------- */
  {
    id: "n4-naru",
    unit: "Changes & effort",
    title: "〜くなる・〜になる・〜ようになる",
    meaning: "Become … / come to …",
    pattern: ["[い-adj minus い] く なります。", "[noun / な-adj] に なります。", "[dictionary / potential form] よう に なります。"],
    notes: [
      "なる means become: 寒くなりました (it got cold), 医者になりたい (I want to become a doctor).",
      "い-adjectives: 高い → 高くなる. な-adjectives and nouns take に: 元気になる, 大人になる.",
      "ようになる is a change in ability or habit: 日本語が話せるようになりました (I've become able to speak Japanese).",
      "なくなる is something you stop doing: 最近、テレビを見なくなりました.",
    ],
    examples: [
      { jp: "{最近|さいきん} 、 {朝|あさ} が {寒|さむ}く なりました ね 。", en: "The mornings have gotten cold lately." },
      { jp: "{将来|しょうらい} 、 {先生|せんせい} に なりたい です 。", en: "I want to become a teacher someday." },
      { jp: "{毎日|まいにち} {練習|れんしゅう} して 、 {泳|およ}げる よう に なりました 。", en: "I practiced every day and learned to swim." },
    ],
    practice: [
      { q: "{部屋|へや} が きれい ___ なりました 。", opts: ["に", "く", "で"], a: 0, en: "The room got clean." },
      { q: "{日本|にほん} の {料理|りょうり} が {作|つく}れる ___ に なりました 。", opts: ["よう", "ため", "こと"], a: 0, en: "I've learned to make Japanese food." },
    ],
  },
  {
    id: "n4-you-ni-suru",
    unit: "Changes & effort",
    title: "〜ようにする",
    meaning: "Make a point of / try to …",
    pattern: ["[dictionary form] よう に して います。", "[ない-form] よう に して います。", "[verb] よう に して ください。"],
    notes: [
      "ようにする is making an effort to do something regularly: 毎日、野菜を食べるようにしています.",
      "With ない it's trying not to: 夜遅く食べないようにしています.",
      "ようにしてください is a gentle request: 遅れないようにしてください (please make sure you're not late).",
    ],
    examples: [
      { jp: "{毎日|まいにち} {日本語|にほんご} で {日記|にっき} を {書|か}く よう に して います 。", en: "I make a point of writing a diary in Japanese every day." },
      { jp: "{甘|あま}い もの は あまり {食|た}べない よう に して います 。", en: "I try not to eat too many sweets." },
      { jp: "{明日|あした} は {遅|おく}れない よう に して ください 。", en: "Please make sure you're not late tomorrow." },
    ],
    practice: [
      { q: "{健康|けんこう} の ため に 、 {階段|かいだん} を {使|つか}う よう に ___ 。", opts: ["しています", "なっています", "みています"], a: 0, en: "For my health, I make a point of taking the stairs." },
      { q: "{夜|よる} は コーヒー を {飲|の}ま___ よう に して います 。", opts: ["ない", "なく", "なくて"], a: 0, en: "I try not to drink coffee at night." },
    ],
  },
  {
    id: "n4-sugiru",
    unit: "Changes & effort",
    title: "〜すぎる",
    meaning: "Too … / too much",
    pattern: ["[ます-stem] すぎます。", "[い-adj minus い] すぎます。", "[な-adj] すぎます。"],
    notes: [
      "すぎる means doing something too much, or being too …: 食べすぎました (I ate too much).",
      "Verbs: ます-stem + すぎる: 飲みすぎる. い-adjectives drop い: 高すぎる. な-adjectives: 静かすぎる. いい → よすぎる.",
      "It conjugates like a る-verb: すぎた, すぎない, すぎて. The stem すぎ is also a noun: 飲みすぎ (drinking too much).",
    ],
    examples: [
      { jp: "{昨日|きのう} {飲|の}みすぎて 、 {頭|あたま} が {痛|いた}い 。", en: "I drank too much yesterday, and now I have a headache." },
      { jp: "この {靴|くつ} は {小|ちい}さすぎます 。", en: "These shoes are too small." },
      { jp: "この {問題|もんだい} は {簡単|かんたん}すぎる 。", en: "This question is too easy." },
    ],
    practice: [
      { q: "この かばん は {高|たか}___ ます 。 {買|か}えません 。", opts: ["すぎ", "すぎる", "すぎて"], a: 0, en: "This bag is too expensive. I can't buy it." },
      { q: "{働|はたら}き___ は {体|からだ} に よくない です よ 。", opts: ["すぎ", "すぎる", "すぎた"], a: 0, en: "Working too much isn't good for you." },
    ],
  },
  {
    id: "n4-yasui-nikui",
    unit: "Changes & effort",
    title: "〜やすい・〜にくい",
    meaning: "Easy to … / hard to …",
    pattern: ["[ます-stem] やすい です。", "[ます-stem] にくい です。"],
    notes: [
      "Take the ます-stem and add やすい (easy to) or にくい (hard to): 読みやすい, 書きにくい.",
      "They work like い-adjectives: 読みやすくない, 使いやすかった.",
      "Before a noun: わかりやすい説明 (an easy-to-follow explanation).",
    ],
    examples: [
      { jp: "この ペン は {書|か}きやすい です 。", en: "This pen is easy to write with." },
      { jp: "{先生|せんせい} の {説明|せつめい} は わかりやすい です 。", en: "The teacher's explanations are easy to understand." },
      { jp: "この {薬|くすり} は {苦|にが}くて {飲|の}みにくい 。", en: "This medicine is bitter and hard to swallow." },
    ],
    practice: [
      { q: "この {靴|くつ} は {軽|かる}くて {歩|ある}き___ です 。", opts: ["やすい", "にくい", "たい"], a: 0, en: "These shoes are light and easy to walk in." },
      { q: "{彼|かれ} の {字|じ} は {小|ちい}さくて {読|よ}み___ 。", opts: ["にくい", "やすい", "たい"], a: 0, en: "His handwriting is small and hard to read." },
    ],
  },

  /* ---------- Saying & thinking ---------- */
  {
    id: "n4-to-iu",
    unit: "Saying & thinking",
    title: "〜と言う・〜と思う",
    meaning: "Say that … / think that …",
    pattern: ["[plain form] と 思います。", "[plain form] と 言いました。", "「…」 と 言いました。"],
    notes: [
      "と marks what is said or thought, and the quote ends in plain form: 明日は雨だと思います (I think it'll rain tomorrow).",
      "Nouns and な-adjectives need だ before と: 学生だと思います.",
      "Exact words go in 「」: 先生は「静かに」と言いました.",
      "〜と言っていました passes on what someone said: 田中さんは来ないと言っていました.",
    ],
    examples: [
      { jp: "{日本語|にほんご} は {難|むずか}しい けど 、 おもしろい と {思|おも}います 。", en: "I think Japanese is hard but interesting." },
      { jp: "{田中|たなか} さん は {今日|きょう} {来|こ}ない と {言|い}って いました 。", en: "Mr. Tanaka said he isn't coming today." },
      { jp: "{母|はは} は 「 {早|はや}く {寝|ね}なさい 」 と {言|い}いました 。", en: "My mother said, \"Go to bed early.\"" },
    ],
    practice: [
      { q: "{明日|あした} は {晴|は}れる ___ {思|おも}います 。", opts: ["と", "を", "が"], a: 0, en: "I think it'll be sunny tomorrow." },
      { q: "あの {人|ひと} は {学生|がくせい} ___ と {思|おも}います 。", opts: ["だ", "な", "の"], a: 0, en: "I think that person is a student." },
    ],
  },
  {
    id: "n4-ka-dou-ka",
    unit: "Saying & thinking",
    title: "〜か・〜かどうか",
    meaning: "Questions inside a sentence",
    pattern: ["[question word … plain form] か わかりません。", "[plain form] か どう か わかりません。"],
    notes: [
      "A question inside a bigger sentence ends with か: どこに行ったかわかりません (I don't know where he went).",
      "For a yes/no question, use かどうか (whether or not): 明日来るかどうか、わかりません.",
      "Nouns and な-adjectives drop だ: 本当かどうか, 静かかどうか.",
    ],
    examples: [
      { jp: "{駅|えき} は どこ に ある か {教|おし}えて ください 。", en: "Please tell me where the station is." },
      { jp: "{彼|かれ} が {来|く}る か どう か 、 まだ わかりません 。", en: "I don't know yet whether he's coming." },
      { jp: "この {答|こた}え が {正|ただ}しい か どう か 、 {確|たし}かめて ください 。", en: "Please check whether this answer is right." },
    ],
    practice: [
      { q: "{会議|かいぎ} は {何時|なんじ} に {始|はじ}まる ___ {知|し}って います か 。", opts: ["か", "かどうか", "と"], a: 0, en: "Do you know what time the meeting starts?", why: "With a question word (何時), just か." },
      { q: "おいしい か ___ か 、 {食|た}べて みます 。", opts: ["どう", "なに", "いつ"], a: 0, en: "I'll try it and see whether it's good." },
    ],
  },

  /* ---------- Passive, causative & polite speech ---------- */
  {
    id: "n4-passive",
    unit: "Passive, causative & polite speech",
    title: "〜られる (passive)",
    meaning: "Be …ed (by someone)",
    pattern: ["[る-verb] → られる (見られる)", "[う-verb] → あ-sound + れる (読まれる, 言われる)", "[person] は [doer] に [passive verb]"],
    notes: [
      "The passive says something was done to the subject; the doer takes に: 私は先生にほめられました (I was praised by my teacher).",
      "る-verbs: 食べる → 食べられる. う-verbs move the last sound to the あ row and add れる: 書く → 書かれる, 言う → 言われる. する → される, 来る → 来られる (こられる).",
      "It's often used when something bad or annoying happens to you: 雨に降られました (I got caught in the rain), 財布を盗まれました (my wallet was stolen).",
    ],
    examples: [
      { jp: "{私|わたし} は {先生|せんせい} に ほめられました 。", en: "My teacher praised me." },
      { jp: "{電車|でんしゃ} で {足|あし} を {踏|ふ}まれました 。", en: "Someone stepped on my foot on the train." },
      { jp: "この {本|ほん} は {世界中|せかいじゅう} で {読|よ}まれて います 。", en: "This book is read all over the world." },
    ],
    practice: [
      { q: "{弟|おとうと} は {母|はは} に {叱|しか}___ 。", opts: ["られました", "りました", "させました"], a: 0, en: "My little brother got scolded by our mother." },
      { q: "{私|わたし} は {犬|いぬ} ___ {噛|か}まれました 。", opts: ["に", "を", "が"], a: 0, en: "I was bitten by a dog." },
    ],
  },
  {
    id: "n4-causative",
    unit: "Passive, causative & polite speech",
    title: "〜させる (causative)",
    meaning: "Make / let someone …",
    pattern: ["[る-verb] → させる (食べさせる)", "[う-verb] → あ-sound + せる (行かせる, 書かせる)", "[person] に [thing] を [causative verb]"],
    notes: [
      "The causative is making or letting someone do something: 母は弟に野菜を食べさせました (Mom made my brother eat his vegetables).",
      "る-verbs: 見る → 見させる. う-verbs: あ row + せる: 待つ → 待たせる, 買う → 買わせる. する → させる, 来る → 来させる (こさせる).",
      "〜させてください asks to be allowed to do something: 私にやらせてください (please let me do it).",
    ],
    examples: [
      { jp: "{先生|せんせい} は {学生|がくせい} に {作文|さくぶん} を {書|か}かせました 。", en: "The teacher had the students write essays." },
      { jp: "お{待|ま}たせ しました 。", en: "Sorry to keep you waiting." },
      { jp: "{今日|きょう} は {早|はや}く {帰|かえ}らせて ください 。", en: "Please let me go home early today." },
    ],
    practice: [
      { q: "{父|ちち} は {私|わたし} に {車|くるま} を {運転|うんてん} ___ 。", opts: ["させました", "されました", "しました"], a: 0, en: "My father let me drive the car." },
      { q: "{少|すこ}し {考|かんが}え___ ください 。", opts: ["させて", "られて", "て"], a: 0, en: "Please let me think about it a little." },
    ],
  },
  {
    id: "n4-sonkeigo",
    unit: "Passive, causative & polite speech",
    title: "尊敬語 (honorific speech)",
    meaning: "Talking respectfully about others",
    pattern: ["お [ます-stem] に なります。", "いらっしゃる・おっしゃる・召し上がる・ご覧になる・なさる", "お [ます-stem] ください。"],
    notes: [
      "Honorific speech raises the other person's actions: customers, teachers, your boss.",
      "Many verbs use お + ます-stem + になる: 帰る → お帰りになる, 待つ → お待ちになる.",
      "Common verbs have special forms: 行く / 来る / いる → いらっしゃる, 言う → おっしゃる, 食べる / 飲む → 召し上がる, 見る → ご覧になる, する → なさる.",
      "お + ます-stem + ください is a polite request: お待ちください (please wait).",
    ],
    examples: [
      { jp: "{社長|しゃちょう} は {何時|なんじ} に いらっしゃいます か 。", en: "What time will the president arrive?" },
      { jp: "どうぞ 、 {召|め}し{上|あ}がって ください 。", en: "Please, help yourself." },
      { jp: "{少々|しょうしょう} お{待|ま}ち ください 。", en: "Please wait a moment." },
    ],
    practice: [
      { q: "{先生|せんせい} は {何|なん} と ___ か 。", opts: ["おっしゃいました", "もうしました", "まいりました"], a: 0, en: "What did the teacher say?" },
      { q: "こちら で お{待|ま}ち ___ 。", opts: ["ください", "します", "なります"], a: 0, en: "Please wait here." },
    ],
  },
  {
    id: "n4-kenjougo",
    unit: "Passive, causative & polite speech",
    title: "謙譲語 (humble speech)",
    meaning: "Talking humbly about yourself",
    pattern: ["お / ご [ます-stem / noun] します。", "参る・申す・いたす・いただく・拝見する・伺う・おる"],
    notes: [
      "Humble speech lowers your own actions to show respect to the listener.",
      "お + ます-stem + する: 持つ → お持ちします (I'll carry it for you). With する-nouns: ご案内します, ご連絡します.",
      "Special forms: 行く / 来る → 参る, 言う → 申す, する → いたす, 食べる / もらう → いただく, 見る → 拝見する, 訪ねる / 聞く → 伺う, いる → おる.",
      "Introducing yourself: 田中と申します (my name is Tanaka).",
    ],
    examples: [
      { jp: "はじめまして 。 {山田|やまだ} と {申|もう}します 。", en: "Nice to meet you. My name is Yamada." },
      { jp: "お{荷物|にもつ} を お{持|も}ち します 。", en: "Let me carry your bags." },
      { jp: "{明日|あした} {三時|さんじ} に そちら に {伺|うかが}います 。", en: "I'll come to see you tomorrow at three." },
    ],
    practice: [
      { q: "{私|わたし} が ご{案内|あんない} ___ 。", opts: ["します", "なさいます", "いらっしゃいます"], a: 0, en: "I'll show you around." },
      { q: "{先生|せんせい} の {作品|さくひん} を {拝見|はいけん} ___ 。", opts: ["しました", "なさいました", "ごらんになりました"], a: 0, en: "I had a look at your work, Professor." },
    ],
  },
];

if (typeof registerLevel === "function") registerLevel("N4", { grammar: GRAMMAR_N4 });
