/* JLPT N2 grammar lessons. Same format and sentence markup as grammar-n5.js,
 * plus `unit`, which groups lessons on the list page (like grammar-n4.js).
 * Written for imo; not yet reviewed by a native speaker.
 *
 * Loaded on demand by levels.js. Exposes globals: GRAMMAR_N2.
 * tools/check_grammar.js validates the markup.
 */

const GRAMMAR_N2 = [
  /* ---------- Time & sequence ---------- */
  {
    id: "n2-ta-ue-de",
    unit: "Time & sequence",
    title: "〜た上で",
    meaning: "After (carefully) doing …, then …",
    pattern: ["[た-form] 上で 、 [next step]", "[noun] の 上(で)"],
    notes: [
      "上で (うえで) says the first step is done properly before the second: よく考えた上で、返事をします.",
      "It's formal and the first action is a condition for the second. With a noun: 相談の上で, 確認の上.",
    ],
    examples: [
      { jp: "よく {考|かんが}えた {上|うえ} で 、 {返事|へんじ} を します 。", en: "I'll give you an answer after thinking it over carefully." },
      { jp: "{両親|りょうしん} と {相談|そうだん} した {上|うえ} で 、 {決|き}めたい と {思|おも}います 。", en: "I'd like to decide after talking it over with my parents." },
      { jp: "{内容|ないよう} を {確認|かくにん} の {上|うえ} 、 サイン して ください 。", en: "Please sign after checking the contents." },
    ],
    practice: [
      { q: "{説明|せつめい} を {聞|き}いた ___ 、 {申|もう}し{込|こ}んで ください 。", opts: ["うえで", "とたん", "さいちゅう"], a: 0, en: "Please apply after listening to the explanation." },
      { q: "{家族|かぞく} と {話|はな}し{合|あ}___ {上|うえ} で 、 {留学|りゅうがく} を {決|き}めた 。", opts: ["った", "う", "って"], a: 0, en: "I decided to study abroad after discussing it with my family." },
    ],
  },
  {
    id: "n2-shidai",
    unit: "Time & sequence",
    title: "〜次第",
    meaning: "As soon as …",
    pattern: ["[ます-stem] 次第 、 [action]", "[noun] 次第 (depends on)"],
    notes: [
      "Stem + 次第 (しだい) means \"as soon as X happens, I'll do Y\". It's polite and used for plans: 着き次第、連絡します.",
      "The second half is a future action, not something that already happened. After a noun, 次第 means \"depending on\": 天気次第.",
    ],
    examples: [
      { jp: "{駅|えき} に {着|つ}き {次第|しだい} 、 {連絡|れんらく} します 。", en: "I'll contact you as soon as I get to the station." },
      { jp: "{準備|じゅんび} が でき {次第|しだい} 、 {出発|しゅっぱつ} しましょう 。", en: "Let's leave as soon as we're ready." },
      { jp: "{行|い}く か どう か は {天気|てんき} {次第|しだい} です 。", en: "Whether we go depends on the weather." },
    ],
    practice: [
      { q: "{結果|けっか} が わかり ___ 、 お{知|し}らせ します 。", opts: ["しだい", "とたん", "うちに"], a: 0, en: "I'll let you know as soon as I know the results." },
      { q: "{資料|しりょう} が ___ {次第|しだい} 、 お{送|おく}り します 。", opts: ["でき", "できた", "できる"], a: 0, en: "I'll send the documents as soon as they're ready." },
    ],
  },
  {
    id: "n2-ka-to-omou-to",
    unit: "Time & sequence",
    title: "〜かと思うと・〜かと思ったら",
    meaning: "No sooner had … than …",
    pattern: ["[た-form] かと思うと 、 [sudden change]", "[た-form] かと思ったら"],
    notes: [
      "One thing happens and right after it something else, often surprising, happens. It describes what you saw, not your own actions.",
      "Common with weather, children and quick changes: 晴れたかと思うと、また雨が降り出した.",
    ],
    examples: [
      { jp: "{晴|は}れた か と {思|おも}う と 、 また {雨|あめ} が {降|ふ}り{出|だ}した 。", en: "No sooner had it cleared up than it started raining again." },
      { jp: "{子|こ}ども は {泣|な}いた か と {思|おも}ったら 、 もう {笑|わら}って いる 。", en: "The child was crying a moment ago, and now she's already laughing." },
      { jp: "{弟|おとうと} は {帰|かえ}って きた か と {思|おも}う と 、 すぐ {出|で}かけて しまった 。", en: "My brother had barely come home when he went out again." },
    ],
    practice: [
      { q: "{電車|でんしゃ} が {止|と}まった か と ___ 、 すぐ {動|うご}き{出|だ}した 。", opts: ["おもうと", "いうと", "すると"], a: 0, en: "The train had barely stopped when it started moving again." },
      { q: "{空|そら} が {暗|くら}く なった ___ と {思|おも}う と 、 {雷|かみなり} が {鳴|な}った 。", opts: ["か", "が", "の"], a: 0, en: "The sky had barely gone dark when thunder rumbled." },
    ],
  },
  {
    id: "n2-te-irai",
    unit: "Time & sequence",
    title: "〜て以来",
    meaning: "Ever since …",
    pattern: ["[て-form] 以来 、 [continuing state]", "[noun] 以来"],
    notes: [
      "Something happened once, and a state has continued from then until now: 日本に来て以来、ずっと東京に住んでいる.",
      "The second half is an ongoing situation, not a single event.",
    ],
    examples: [
      { jp: "{日本|にほん} に {来|き}て {以来|いらい} 、 ずっと {東京|とうきょう} に {住|す}んで います 。", en: "I've lived in Tokyo ever since I came to Japan." },
      { jp: "{卒業|そつぎょう} して {以来|いらい} 、 {彼|かれ} に は {一度|いちど} も {会|あ}って いない 。", en: "I haven't seen him once since we graduated." },
      { jp: "あの {事故|じこ} {以来|いらい} 、 {車|くるま} の {運転|うんてん} が {怖|こわ}く なった 。", en: "Since that accident, I've been scared of driving." },
    ],
    practice: [
      { q: "{結婚|けっこん} して ___ 、 {料理|りょうり} を する よう に なった 。", opts: ["いらい", "あいだに", "までに"], a: 0, en: "Ever since I got married, I've started cooking." },
      { q: "{引|ひ}っ{越|こ}し___ {以来|いらい} 、 {近所|きんじょ} の {人|ひと} と {仲良|なかよ}く なった 。", opts: ["て", "た", "る"], a: 0, en: "Since moving here, I've made friends with the neighbors." },
    ],
  },
  {
    id: "n2-ni-saishite",
    unit: "Time & sequence",
    title: "〜に際して",
    meaning: "On the occasion of …, when …",
    pattern: ["[noun] に際して", "[dictionary form] に際して"],
    notes: [
      "A formal way to say \"when (something important happens)\". Common in announcements and speeches: 入学に際して.",
      "Similar to 〜時に, but only for special occasions, not everyday life.",
    ],
    examples: [
      { jp: "{入学|にゅうがく} に {際|さい}して 、 {書類|しょるい} を {提出|ていしゅつ} して ください 。", en: "Please submit the documents when you enroll." },
      { jp: "{出発|しゅっぱつ} に {際|さい}して 、 {社長|しゃちょう} から {挨拶|あいさつ} が あった 。", en: "The company president gave a speech as we departed." },
      { jp: "{契約|けいやく} する に {際|さい}して 、 {注意点|ちゅういてん} を {説明|せつめい} します 。", en: "Before you sign the contract, I'll explain the points to watch out for." },
    ],
    practice: [
      { q: "{留学|りゅうがく} ___ {際|さい}して 、 {両親|りょうしん} に {手紙|てがみ} を {書|か}いた 。", opts: ["に", "を", "で"], a: 0, en: "I wrote a letter to my parents before going abroad to study." },
      { q: "{開店|かいてん} に ___ 、 {記念|きねん} の セール を {行|おこな}います 。", opts: ["さいして", "ついて", "よって"], a: 0, en: "We'll hold a sale to mark the store's opening." },
    ],
  },
  {
    id: "n2-tsuide-ni",
    unit: "Time & sequence",
    title: "〜ついでに",
    meaning: "While you're at it, on the way",
    pattern: ["[dictionary / た-form] ついでに", "[noun] の ついでに"],
    notes: [
      "You're already doing A, so you take the chance to do B too: 買い物のついでに、郵便局に寄った.",
      "The first action is the main one; the second is extra.",
    ],
    examples: [
      { jp: "{買|か}い{物|もの} の ついでに 、 {郵便局|ゆうびんきょく} に {寄|よ}った 。", en: "I stopped by the post office while I was out shopping." },
      { jp: "{散歩|さんぽ} の ついでに 、 パン を {買|か}って きて くれる ？", en: "Could you pick up some bread while you're out on your walk?" },
      { jp: "{京都|きょうと} へ {行|い}った ついでに 、 {友達|ともだち} の {家|いえ} に も {寄|よ}った 。", en: "While I was in Kyoto, I dropped in on a friend too." },
    ],
    practice: [
      { q: "コンビニ に {行|い}く ___ 、 {牛乳|ぎゅうにゅう} を {買|か}って きて 。", opts: ["ついでに", "かわりに", "とたん"], a: 0, en: "Grab some milk while you're at the convenience store." },
      { q: "{出張|しゅっちょう} の ___ 、 {観光|かんこう} も した 。", opts: ["ついでに", "うちに", "くせに"], a: 0, en: "I did some sightseeing while I was on the business trip." },
    ],
  },
  /* ---------- Cause & result ---------- */
  {
    id: "n2-dake-ni",
    unit: "Cause & result",
    title: "〜だけに",
    meaning: "Precisely because …, all the more",
    pattern: ["[plain form] だけに", "[noun] だけに"],
    notes: [
      "だけに says the result fits the reason, often more than usual: 期待していただけに、残念だ (because I'd hoped so much, it's all the more disappointing).",
      "It can also mean \"as you'd expect of\": 有名な店だけに、いつも込んでいる.",
    ],
    examples: [
      { jp: "{期待|きたい} して いた だけに 、 {負|ま}けて とても {残念|ざんねん} だ 。", en: "Because I'd had such high hopes, losing was all the more disappointing." },
      { jp: "{彼|かれ} は {十年|じゅうねん} も {日本|にほん} に いた だけに 、 {日本語|にほんご} が ぺらぺら だ 。", en: "He lived in Japan for ten years, so naturally his Japanese is fluent." },
      { jp: "{有名|ゆうめい} な {店|みせ} だけに 、 いつも {込|こ}んで いる 。", en: "It's a famous shop, so of course it's always crowded." },
    ],
    practice: [
      { q: "{一生懸命|いっしょうけんめい} {練習|れんしゅう} した ___ 、 {優勝|ゆうしょう} できて うれしい 。", opts: ["だけに", "くせに", "わりに"], a: 0, en: "I practiced so hard, so I'm all the happier we won." },
      { q: "{人気|にんき} の {映画|えいが} ___ 、 チケット が すぐ {売|う}り{切|き}れた 。", opts: ["だけに", "ほどに", "ように"], a: 0, en: "It's a popular movie, so naturally the tickets sold out at once." },
    ],
  },
  {
    id: "n2-ue-wa",
    unit: "Cause & result",
    title: "〜上は",
    meaning: "Now that …, since …",
    pattern: ["[dictionary / た-form] 上は 、 [must / will]"],
    notes: [
      "Once a situation exists, you accept what follows from it: 約束した上は、守らなければならない.",
      "The second half is a resolve or duty (〜なければならない, 〜つもりだ, 〜べきだ). 〜以上は means the same.",
    ],
    examples: [
      { jp: "{約束|やくそく} した {上|うえ} は 、 {必|かなら}ず {守|まも}ります 。", en: "Now that I've promised, I'll keep my word no matter what." },
      { jp: "{引|ひ}き{受|う}けた {上|うえ} は 、 {最後|さいご} まで {責任|せきにん} を {持|も}つ べき だ 。", en: "Once you've taken it on, you should see it through to the end." },
      { jp: "{留学|りゅうがく} する {上|うえ} は 、 {現地|げんち} の {言葉|ことば} を しっかり {学|まな}びたい 。", en: "Since I'm studying abroad, I want to learn the local language properly." },
    ],
    practice: [
      { q: "{試合|しあい} に {出|で}る ___ は 、 {勝|か}ちたい 。", opts: ["うえ", "まえ", "あと"], a: 0, en: "Now that I'm in the match, I want to win." },
      { q: "{会社|かいしゃ} を {辞|や}める と {決|き}めた {上|うえ} は 、 もう {迷|まよ}わ___ 。", opts: ["ない", "なかった", "なければ"], a: 0, en: "Now that I've decided to quit, I won't hesitate anymore." },
    ],
  },
  {
    id: "n2-kara-koso",
    unit: "Cause & result",
    title: "〜からこそ",
    meaning: "Precisely because …",
    pattern: ["[plain form] からこそ"],
    notes: [
      "からこそ stresses that this reason, and no other, is the real one: あなたのことを思うからこそ、厳しく言う.",
      "It often explains something that seems surprising at first.",
    ],
    examples: [
      { jp: "あなた の こと を {思|おも}う から こそ 、 {厳|きび}しく {言|い}う ん です 。", en: "I'm being strict precisely because I care about you." },
      { jp: "{失敗|しっぱい} した から こそ 、 {学|まな}べた こと が たくさん ある 。", en: "There's a lot I learned precisely because I failed." },
      { jp: "{忙|いそが}しい から こそ 、 {休|やす}む {時間|じかん} が {大切|たいせつ} だ 。", en: "It's precisely because you're busy that time to rest matters." },
    ],
    practice: [
      { q: "{家族|かぞく} が いた から ___ 、 がんばれた 。", opts: ["こそ", "さえ", "まで"], a: 0, en: "It's thanks to my family that I could keep going." },
      { q: "{好|す}き だ ___ こそ 、 {毎日|まいにち} {続|つづ}けられる 。", opts: ["から", "ので", "のに"], a: 0, en: "It's precisely because I love it that I can keep it up every day." },
    ],
  },
  {
    id: "n2-bakari-ni",
    unit: "Cause & result",
    title: "〜ばかりに",
    meaning: "Just because … (with a bad result)",
    pattern: ["[plain form] ばかりに 、 [regret]", "[な-adj] な ばかりに"],
    notes: [
      "One small cause led to a bad result, and the speaker regrets it: 一言言ったばかりに、けんかになった.",
      "The result is always negative and unwanted.",
    ],
    examples: [
      { jp: "{余計|よけい} な こと を {言|い}った ばかりに 、 {彼女|かのじょ} を {怒|おこ}らせて しまった 。", en: "Just because I said something unnecessary, I made her angry." },
      { jp: "{寝坊|ねぼう} した ばかりに 、 {大事|だいじ} な {試験|しけん} に {遅|おく}れた 。", en: "Just because I overslept, I was late for an important exam." },
      { jp: "お{金|かね} が ない ばかりに 、 {大学|だいがく} に {行|い}けなかった 。", en: "Simply because I had no money, I couldn't go to university." },
    ],
    practice: [
      { q: "{傘|かさ} を {忘|わす}れた ___ 、 びしょぬれ に なった 。", opts: ["ばかりに", "だけに", "からこそ"], a: 0, en: "Just because I forgot my umbrella, I got soaked." },
      { q: "{確認|かくにん} し なかった ___ 、 {大|おお}きな ミス を した 。", opts: ["ばかりに", "ついでに", "かわりに"], a: 0, en: "All because I didn't double-check, I made a big mistake." },
    ],
  },
  {
    id: "n2-sue-ni",
    unit: "Cause & result",
    title: "〜末(に)",
    meaning: "After (a long process) …, finally",
    pattern: ["[た-form] 末(に)", "[noun] の 末(に)"],
    notes: [
      "末 (すえ) means \"end\". After a lot of effort or thought, a result came: よく考えた末に、決めた.",
      "Similar to あげく, but the result can be good or neutral.",
    ],
    examples: [
      { jp: "{何度|なんど} も {話|はな}し{合|あ}った {末|すえ} に 、 {結論|けつろん} が {出|で}た 。", en: "After discussing it many times, we finally reached a conclusion." },
      { jp: "{長|なが}い {議論|ぎろん} の {末|すえ} 、 {計画|けいかく} は {中止|ちゅうし} に なった 。", en: "After a long debate, the plan was cancelled." },
      { jp: "{悩|なや}んだ {末|すえ} に 、 {会社|かいしゃ} を {辞|や}める こと に した 。", en: "After much agonizing, I decided to quit my job." },
    ],
    practice: [
      { q: "{苦労|くろう} の ___ に 、 やっと {完成|かんせい} した 。", opts: ["すえ", "あと", "まえ"], a: 0, en: "After a lot of hard work, it was finally finished." },
      { q: "{二時間|にじかん} {迷|まよ}った ___ 、 {赤|あか}い {方|ほう} を {選|えら}んだ 。", opts: ["すえに", "うちに", "とたんに"], a: 0, en: "After two hours of indecision, I chose the red one." },
    ],
  },
  {
    id: "n2-ageku",
    unit: "Cause & result",
    title: "〜あげく",
    meaning: "After all that, (and) in the end",
    pattern: ["[た-form] あげく(に)", "[noun] の あげく"],
    notes: [
      "After a long, tiring process, the result was disappointing: さんざん迷ったあげく、何も買わなかった.",
      "The result is usually bad or annoying, unlike 末に.",
    ],
    examples: [
      { jp: "さんざん {迷|まよ}った あげく 、 {何|なに} も {買|か}わなかった 。", en: "After agonizing for ages, I ended up buying nothing." },
      { jp: "{彼|かれ} は {一時間|いちじかん} も {遅|おく}れた あげく 、 {謝|あやま}り も しなかった 。", en: "He was a whole hour late, and on top of that he didn't even apologize." },
      { jp: "{口|くち}げんか の あげく 、 {二人|ふたり} は {別|わか}れて しまった 。", en: "After all their arguing, the two of them broke up." },
    ],
    practice: [
      { q: "{長|なが}い {間|あいだ} {待|ま}たされた ___ 、 {店|みせ} は {閉|し}まって しまった 。", opts: ["あげく", "ついでに", "いらい"], a: 0, en: "After being kept waiting for ages, the shop closed on us." },
      { q: "いろいろ {考|かんが}えた ___ 、 {結局|けっきょく} {行|い}かなかった 。", opts: ["あげく", "うえで", "しだい"], a: 0, en: "After thinking it over every which way, I didn't go in the end." },
    ],
  },
  /* ---------- Contrast & concession ---------- */
  {
    id: "n2-mono-no",
    unit: "Contrast & concession",
    title: "〜ものの",
    meaning: "Although …, but …",
    pattern: ["[plain form] ものの", "[な-adj] な ものの"],
    notes: [
      "ものの admits the first fact but says the result isn't what you'd expect: 買ったものの、まだ使っていない.",
      "It's written and formal; in speech people say けど.",
    ],
    examples: [
      { jp: "{新|あたら}しい カメラ を {買|か}った ものの 、 まだ {一度|いちど} も {使|つか}って いない 。", en: "I bought a new camera, but I haven't used it once." },
      { jp: "{大学|だいがく} は {卒業|そつぎょう} した ものの 、 {仕事|しごと} が {見|み}つからない 。", en: "I graduated from university, but I can't find a job." },
      { jp: "{行|い}く と {言|い}った ものの 、 {本当|ほんとう} は あまり {行|い}きたく ない 。", en: "I said I'd go, but honestly I don't really want to." },
    ],
    practice: [
      { q: "{頭|あたま} で は わかって いる ___ 、 なかなか やめられない 。", opts: ["ものの", "ものだから", "からこそ"], a: 0, en: "I know it in my head, but I just can't quit." },
      { q: "{免許|めんきょ} は ___ ものの 、 {運転|うんてん} は ほとんど しない 。", opts: ["とった", "とる", "とって"], a: 0, en: "I got my license, but I hardly ever drive." },
    ],
  },
  {
    id: "n2-ni-mo-kakawarazu",
    unit: "Contrast & concession",
    title: "〜にもかかわらず",
    meaning: "Despite …, in spite of …",
    pattern: ["[plain form] にもかかわらず", "[noun] にもかかわらず"],
    notes: [
      "A formal \"despite\": the result goes against what you'd expect. 雨にもかかわらず、たくさんの人が来た.",
      "It reports facts, so it isn't used for your own wishes or requests.",
    ],
    examples: [
      { jp: "{雨|あめ} に も かかわらず 、 たくさん の {人|ひと} が {集|あつ}まった 。", en: "Despite the rain, a lot of people gathered." },
      { jp: "{一生懸命|いっしょうけんめい} {勉強|べんきょう} した に も かかわらず 、 {試験|しけん} に {落|お}ちた 。", en: "Despite studying hard, I failed the exam." },
      { jp: "{忙|いそが}しい に も かかわらず 、 {手伝|てつだ}って くれて ありがとう 。", en: "Thank you for helping even though you're busy." },
    ],
    practice: [
      { q: "{熱|ねつ} が ある に も ___ 、 {彼|かれ} は {会社|かいしゃ} に {来|き}た 。", opts: ["かかわらず", "かぎらず", "かかわる"], a: 0, en: "Despite having a fever, he came to work." },
      { q: "{何度|なんど} も {注意|ちゅうい} した ___ も かかわらず 、 また {遅刻|ちこく} した 。", opts: ["に", "で", "を"], a: 0, en: "Despite being warned many times, he was late again." },
    ],
  },
  {
    id: "n2-nagara-mo",
    unit: "Contrast & concession",
    title: "〜ながら(も)",
    meaning: "Although, while (contrast)",
    pattern: ["[ます-stem] ながら(も)", "[い-adj] ながら・[noun / な-adj] ながら"],
    notes: [
      "Not the \"while doing\" ながら from N4: here it means \"although\". 狭いながらも、居心地のいい部屋 (small, but comfortable).",
      "Common in set phrases like 残念ながら (unfortunately) and with 知る: 知っていながら、教えてくれなかった.",
    ],
    examples: [
      { jp: "{狭|せま}い ながら も 、 {居心地|いごこち} の いい {部屋|へや} です 。", en: "It's small, but it's a comfortable room." },
      { jp: "{彼|かれ} は {事実|じじつ} を {知|し}って いながら 、 {何|なに} も {言|い}わなかった 。", en: "Although he knew the truth, he said nothing." },
      { jp: "{残念|ざんねん} ながら 、 {今回|こんかい} は {参加|さんか} できません 。", en: "Unfortunately, I can't take part this time." },
    ],
    practice: [
      { q: "{悪|わる}い と {知|し}り ___ 、 {嘘|うそ} を ついて しまった 。", opts: ["ながら", "しだい", "ついでに"], a: 0, en: "I knew it was wrong, but I lied anyway." },
      { q: "{残念|ざんねん} ___ 、 その {日|ひ} は {都合|つごう} が {悪|わる}い です 。", opts: ["ながら", "ものの", "だけに"], a: 0, en: "Unfortunately, that day doesn't work for me." },
    ],
  },
  {
    id: "n2-kawari-ni",
    unit: "Contrast & concession",
    title: "〜かわりに",
    meaning: "Instead of / in exchange for",
    pattern: ["[plain form] かわりに", "[noun] の かわりに"],
    notes: [
      "Instead of A, B: 部長のかわりに、私が会議に出た.",
      "In exchange: 日本語を教えてもらうかわりに、英語を教えている. It can also weigh a plus against a minus.",
    ],
    examples: [
      { jp: "{部長|ぶちょう} の かわりに 、 {私|わたし} が {会議|かいぎ} に {出|で}ました 。", en: "I attended the meeting in place of the department manager." },
      { jp: "{日本語|にほんご} を {教|おし}えて もらう かわりに 、 {英語|えいご} を {教|おし}えて います 。", en: "In exchange for learning Japanese, I'm teaching English." },
      { jp: "この {仕事|しごと} は {給料|きゅうりょう} が いい かわりに 、 {休|やす}み が {少|すく}ない 。", en: "This job pays well, but on the other hand there are few days off." },
    ],
    practice: [
      { q: "ペン の ___ 、 {鉛筆|えんぴつ} で {書|か}いて も いい です か 。", opts: ["かわりに", "ついでに", "うえに"], a: 0, en: "Can I write in pencil instead of pen?" },
      { q: "{手伝|てつだ}って あげる ___ 、 {今度|こんど} ご{飯|はん} を おごって ね 。", opts: ["かわりに", "ばかりに", "くせに"], a: 0, en: "I'll help you, but in return, treat me to dinner next time." },
    ],
  },
  {
    id: "n2-kara-to-itte",
    unit: "Contrast & concession",
    title: "〜からといって",
    meaning: "Just because … doesn't mean …",
    pattern: ["[plain form] からといって 、 [negative]"],
    notes: [
      "Warns against a too-simple conclusion: 高いからといって、いいとは限らない.",
      "The second half is almost always negative: 〜わけではない, 〜とは限らない, 〜てはいけない.",
    ],
    examples: [
      { jp: "{高|たか}い から と いって 、 {品質|ひんしつ} が いい と は {限|かぎ}らない 。", en: "Just because it's expensive doesn't mean it's good quality." },
      { jp: "{日本人|にほんじん} だ から と いって 、 {敬語|けいご} が {上手|じょうず} な わけ で は ない 。", en: "Being Japanese doesn't automatically make you good at honorifics." },
      { jp: "{忙|いそが}しい から と いって 、 {食事|しょくじ} を {抜|ぬ}いて は いけない 。", en: "Being busy is no excuse for skipping meals." },
    ],
    practice: [
      { q: "{一回|いっかい} {失敗|しっぱい} した から と ___ 、 あきらめる こと は ない 。", opts: ["いって", "おもって", "して"], a: 0, en: "Just because you failed once doesn't mean you should give up." },
      { q: "{好|す}き だ から と いって 、 {毎日|まいにち} {食|た}べる の は よく ___ 。", opts: ["ない", "なる", "ある"], a: 0, en: "Just because you like it doesn't mean it's good to eat it every day." },
    ],
  },
  /* ---------- Degree & change ---------- */
  {
    id: "n2-ni-kagiru",
    unit: "Degree & change",
    title: "〜に限る",
    meaning: "Nothing beats …, … is best",
    pattern: ["[dictionary / ない-form] に限る", "[noun] に限る"],
    notes: [
      "The speaker's opinion that X is the best thing to do: 暑い日は冷たいビールに限る.",
      "It's personal advice, usually about everyday things.",
    ],
    examples: [
      { jp: "{暑|あつ}い {日|ひ} は {冷|つめ}たい ビール に {限|かぎ}る 。", en: "On a hot day, nothing beats a cold beer." },
      { jp: "{疲|つか}れた {時|とき} は 、 {早|はや}く {寝|ね}る に {限|かぎ}る 。", en: "When you're tired, the best thing is to go to bed early." },
      { jp: "{怪|あや}しい メール は 、 {開|ひら}かない に {限|かぎ}る 。", en: "With suspicious emails, it's best not to open them." },
    ],
    practice: [
      { q: "{風邪|かぜ} の {時|とき} は 、 ゆっくり {休|やす}む ___ 。", opts: ["にかぎる", "にちがいない", "わけだ"], a: 0, en: "When you have a cold, it's best to take it easy." },
      { q: "{旅行先|りょこうさき} で は 、 {地元|じもと} の {料理|りょうり} を {食|た}べる ___ {限|かぎ}る 。", opts: ["に", "で", "を"], a: 0, en: "When traveling, nothing beats eating the local food." },
    ],
  },
  {
    id: "n2-dake-atte",
    unit: "Degree & change",
    title: "〜だけあって",
    meaning: "As you'd expect from …",
    pattern: ["[plain form] だけあって", "[noun] だけあって"],
    notes: [
      "Praise that matches the reason: プロの料理人だけあって、何を作ってもおいしい.",
      "It's usually positive. 〜だけに can be positive or negative.",
    ],
    examples: [
      { jp: "プロ の {料理人|りょうりにん} だけ あって 、 {何|なに} を {作|つく}って も おいしい 。", en: "As you'd expect from a professional chef, everything he makes is delicious." },
      { jp: "{十年|じゅうねん} {住|す}んで いた だけ あって 、 {彼|かれ} は この {町|まち} に {詳|くわ}しい 。", en: "Having lived here ten years, he naturally knows this town well." },
      { jp: "{有名|ゆうめい} な ホテル だけ あって 、 サービス が すばらしい 。", en: "It's a famous hotel, and the service lives up to it." },
    ],
    practice: [
      { q: "{毎日|まいにち} {練習|れんしゅう} して いる だけ ___ 、 {彼女|かのじょ} の ピアノ は {上手|じょうず} だ 。", opts: ["あって", "あれば", "あっても"], a: 0, en: "She practices every day, so naturally she's good at piano." },
      { q: "{高|たか}かった ___ あって 、 この {靴|くつ} は {丈夫|じょうぶ} だ 。", opts: ["だけ", "ほど", "しか"], a: 0, en: "These shoes were expensive, and they're sturdy as you'd expect." },
    ],
  },
  {
    id: "n2-ippou-da",
    unit: "Degree & change",
    title: "〜一方だ",
    meaning: "Keeps on (getting more and more) …",
    pattern: ["[dictionary form] 一方だ"],
    notes: [
      "A change keeps going in one direction, often a worrying one: 物価は上がる一方だ.",
      "It's used with verbs of change: 増える, 減る, 悪くなる. Don't confuse it with 〜一方で (on the other hand).",
    ],
    examples: [
      { jp: "{物価|ぶっか} は {上|あ}がる {一方|いっぽう} だ 。", en: "Prices just keep going up." },
      { jp: "{父|ちち} の {病気|びょうき} は {悪|わる}く なる {一方|いっぽう} です 。", en: "My father's illness keeps getting worse." },
      { jp: "この {町|まち} の {人口|じんこう} は {減|へ}る {一方|いっぽう} だ 。", en: "This town's population just keeps shrinking." },
    ],
    practice: [
      { q: "{最近|さいきん} 、 {体重|たいじゅう} が {増|ふ}える ___ だ 。", opts: ["いっぽう", "ところ", "とたん"], a: 0, en: "Lately my weight just keeps going up." },
      { q: "{雨|あめ} は {強|つよ}く ___ {一方|いっぽう} だ 。", opts: ["なる", "なった", "なって"], a: 0, en: "The rain just keeps getting heavier." },
    ],
  },
  {
    id: "n2-tsutsu-aru",
    unit: "Degree & change",
    title: "〜つつある",
    meaning: "Is in the process of …",
    pattern: ["[ます-stem] つつある"],
    notes: [
      "A change is happening gradually right now: 景気は回復しつつある.",
      "It's written and formal; in conversation 〜てきている is more common.",
    ],
    examples: [
      { jp: "{景気|けいき} は {少|すこ}しずつ {回復|かいふく} しつつ ある 。", en: "The economy is gradually recovering." },
      { jp: "{地球|ちきゅう} の {気温|きおん} は {上昇|じょうしょう} しつつ ある 。", en: "The Earth's temperature is rising." },
      { jp: "{日本|にほん} の {社会|しゃかい} は {大|おお}きく {変|か}わりつつ ある 。", en: "Japanese society is in the middle of big changes." },
    ],
    practice: [
      { q: "{台風|たいふう} が {近|ちか}づき___ ある 。", opts: ["つつ", "ながら", "ばかり"], a: 0, en: "A typhoon is approaching." },
      { q: "{古|ふる}い {習慣|しゅうかん} が {消|き}え___ 。", opts: ["つつある", "つつも", "がちだ"], a: 0, en: "Old customs are disappearing." },
    ],
  },
  {
    id: "n2-kiri",
    unit: "Degree & change",
    title: "〜きり",
    meaning: "Only …, since … (and nothing more)",
    pattern: ["[た-form] きり 、 [ない]", "[noun] きり"],
    notes: [
      "た-form + きり: after that one time, nothing more happened: 一度会ったきり、連絡がない.",
      "After a noun, きり means \"only\": 二人きり (just the two of us). In speech it's often っきり.",
    ],
    examples: [
      { jp: "{彼|かれ} と は {一度|いちど} {会|あ}った きり 、 {連絡|れんらく} して いない 。", en: "I met him just once and haven't been in touch since." },
      { jp: "{息子|むすこ} は {朝|あさ} {出|で}かけた きり 、 まだ {帰|かえ}って こない 。", en: "My son went out this morning and still hasn't come back." },
      { jp: "{今夜|こんや} は {二人|ふたり} きり で {話|はな}したい 。", en: "Tonight I'd like to talk with just the two of us." },
    ],
    practice: [
      { q: "{兄|あに} は {十年前|じゅうねんまえ} に アメリカ へ {行|い}った ___ 、 {一度|いちど} も {帰|かえ}って いない 。", opts: ["きり", "まで", "うちに"], a: 0, en: "My brother went to America ten years ago and hasn't been back once." },
      { q: "{部屋|へや} に は {私|わたし} {一人|ひとり} ___ だった 。", opts: ["きり", "だけに", "ほど"], a: 0, en: "I was all alone in the room." },
    ],
  },
  /* ---------- Topics & standards ---------- */
  {
    id: "n2-ni-motozuite",
    unit: "Topics & standards",
    title: "〜に基づいて",
    meaning: "Based on …",
    pattern: ["[noun] に基づいて", "[noun] に基づく [noun]"],
    notes: [
      "Something is made or decided with X as its basis: 事実に基づいて作られた映画.",
      "Common in news, rules and reports. Before a noun: 〜に基づく / 〜に基づいた.",
    ],
    examples: [
      { jp: "この {映画|えいが} は {事実|じじつ} に {基|もと}づいて {作|つく}られた 。", en: "This film was made based on real events." },
      { jp: "{調査|ちょうさ} の {結果|けっか} に {基|もと}づいて 、 {計画|けいかく} を {立|た}てた 。", en: "We drew up the plan based on the survey results." },
      { jp: "{法律|ほうりつ} に {基|もと}づく {手続|てつづ}き が {必要|ひつよう} です 。", en: "A procedure based on the law is required." },
    ],
    practice: [
      { q: "{経験|けいけん} に ___ アドバイス を {聞|き}かせて ください 。", opts: ["もとづいた", "よって", "くらべて"], a: 0, en: "Please give me advice based on your experience." },
      { q: "データ に ___ 、 {説明|せつめい} します 。", opts: ["もとづいて", "かぎって", "さいして"], a: 0, en: "I'll explain based on the data." },
    ],
  },
  {
    id: "n2-wo-megutte",
    unit: "Topics & standards",
    title: "〜をめぐって",
    meaning: "Over (a dispute), surrounding",
    pattern: ["[noun] をめぐって", "[noun] をめぐる [noun]"],
    notes: [
      "X is at the center of an argument or competition: 遺産をめぐって、兄弟が争っている.",
      "The second half is usually debate, conflict or competition.",
    ],
    examples: [
      { jp: "{新|あたら}しい {空港|くうこう} の {建設|けんせつ} を めぐって 、 {意見|いけん} が {分|わ}かれて いる 。", en: "Opinions are divided over the construction of the new airport." },
      { jp: "{遺産|いさん} を めぐって 、 {兄弟|きょうだい} が {争|あらそ}って いる 。", en: "The siblings are fighting over the inheritance." },
      { jp: "その {事件|じけん} を めぐる {報道|ほうどう} が {続|つづ}いて いる 。", en: "Coverage of the incident continues." },
    ],
    practice: [
      { q: "{優勝|ゆうしょう} ___ めぐって 、 {二|ふた}つ の チーム が {戦|たたか}った 。", opts: ["を", "に", "が"], a: 0, en: "Two teams battled it out for the championship." },
      { q: "{原発|げんぱつ} ___ 、 {国民|こくみん} の {意見|いけん} は {対立|たいりつ} して いる 。", opts: ["をめぐって", "にとって", "によって"], a: 0, en: "Public opinion is divided over nuclear power." },
    ],
  },
  {
    id: "n2-ni-oujite",
    unit: "Topics & standards",
    title: "〜に応じて",
    meaning: "In accordance with, depending on",
    pattern: ["[noun] に応じて", "[noun] に応じた [noun]"],
    notes: [
      "The response changes to match X: 予算に応じて、プランを選べます.",
      "Common with 能力, 必要, 希望, 年齢 and 季節.",
    ],
    examples: [
      { jp: "{予算|よさん} に {応|おう}じて 、 プラン を {選|えら}べます 。", en: "You can choose a plan to fit your budget." },
      { jp: "{年齢|ねんれい} に {応|おう}じた {運動|うんどう} を しましょう 。", en: "Let's do exercise suited to our age." },
      { jp: "お{客様|きゃくさま} の {注文|ちゅうもん} に {応|おう}じて 、 {料理|りょうり} を {作|つく}ります 。", en: "We cook each dish to order." },
    ],
    practice: [
      { q: "{必要|ひつよう} に ___ 、 {人|ひと} を {増|ふ}やします 。", opts: ["おうじて", "さいして", "かぎって"], a: 0, en: "We'll add more staff as needed." },
      { q: "{季節|きせつ} ___ {応|おう}じて 、 メニュー が {変|か}わります 。", opts: ["に", "を", "で"], a: 0, en: "The menu changes with the season." },
    ],
  },
  {
    id: "n2-kara-suru-to",
    unit: "Topics & standards",
    title: "〜からすると・〜からすれば",
    meaning: "Judging from …, from the standpoint of …",
    pattern: ["[noun] からすると", "[noun] からすれば"],
    notes: [
      "Judging from evidence: 顔色からすると、疲れているようだ.",
      "From someone's point of view: 親からすれば、子どもの一人暮らしは心配だ. Similar to 〜から見ると.",
    ],
    examples: [
      { jp: "{顔色|かおいろ} から する と 、 かなり {疲|つか}れて いる よう だ 。", en: "Judging from his complexion, he seems pretty tired." },
      { jp: "{親|おや} から すれば 、 {子|こ}ども の {一人暮|ひとりぐ}らし は {心配|しんぱい} だ 。", en: "From a parent's point of view, a child living alone is a worry." },
      { jp: "あの {話|はな}し{方|かた} から する と 、 {彼|かれ} は {関西|かんさい} の {人|ひと} だろう 。", en: "Judging from the way he talks, he's probably from Kansai." },
    ],
    practice: [
      { q: "{彼|かれ} の {態度|たいど} から ___ 、 {怒|おこ}って いる よう だ 。", opts: ["すると", "くると", "なると"], a: 0, en: "Judging from his attitude, he seems angry." },
      { q: "{先生|せんせい} から ___ 、 {学生|がくせい} の {気持|きも}ち は わかりにくい の かも しれない 。", opts: ["すれば", "ついて", "とって"], a: 0, en: "From a teacher's point of view, maybe students' feelings are hard to understand." },
    ],
  },
  {
    id: "n2-ni-sotte",
    unit: "Topics & standards",
    title: "〜に沿って",
    meaning: "Along …, in line with …",
    pattern: ["[noun] に沿って", "[noun] に沿った [noun]"],
    notes: [
      "Physically along something long: 川に沿って桜が並んでいる.",
      "Abstractly, following a plan or someone's wishes: マニュアルに沿って進める, ご希望に沿ったプラン.",
    ],
    examples: [
      { jp: "{川|かわ} に {沿|そ}って {桜|さくら} の {木|き} が {並|なら}んで いる 。", en: "Cherry trees line the river." },
      { jp: "マニュアル に {沿|そ}って {作業|さぎょう} を {進|すす}めて ください 。", en: "Please proceed with the work following the manual." },
      { jp: "お{客様|きゃくさま} の ご{希望|きぼう} に {沿|そ}った プラン を ご{用意|ようい} します 。", en: "We'll prepare a plan that matches your wishes." },
    ],
    practice: [
      { q: "この {道|みち} に ___ まっすぐ {行|い}く と 、 {駅|えき} が あります 。", opts: ["そって", "よって", "ついて"], a: 0, en: "If you go straight along this road, you'll reach the station." },
      { q: "{計画|けいかく} に ___ 、 {工事|こうじ} が {行|おこな}われた 。", opts: ["そって", "かわって", "かぎって"], a: 0, en: "The construction was carried out according to plan." },
    ],
  },
  {
    id: "n2-wo-tsuujite",
    unit: "Topics & standards",
    title: "〜を通じて・〜を通して",
    meaning: "Through …, throughout …",
    pattern: ["[noun] を通じて", "[noun] を通して"],
    notes: [
      "Means: \"through\" a person or medium: 友人を通じて知り合った.",
      "Time: \"throughout\" a period: 一年を通じて暖かい.",
    ],
    examples: [
      { jp: "{友人|ゆうじん} を {通|つう}じて 、 {妻|つま} と {知|し}り{合|あ}った 。", en: "I met my wife through a friend." },
      { jp: "この {島|しま} は {一年|いちねん} を {通|つう}じて {暖|あたた}かい 。", en: "This island is warm all year round." },
      { jp: "ボランティア {活動|かつどう} を {通|とお}して 、 たくさん の こと を {学|まな}んだ 。", en: "I learned a lot through volunteer work." },
    ],
    practice: [
      { q: "インターネット を ___ 、 {世界中|せかいじゅう} の {人|ひと} と {話|はな}せる 。", opts: ["つうじて", "めぐって", "もとに"], a: 0, en: "Through the internet, you can talk to people all over the world." },
      { q: "{一年|いちねん} ___ {通|つう}じて 、 {観光客|かんこうきゃく} が {多|おお}い 。", opts: ["を", "に", "で"], a: 0, en: "There are lots of tourists all year round." },
    ],
  },
  /* ---------- Possibility & judgment ---------- */
  {
    id: "n2-kanenai",
    unit: "Possibility & judgment",
    title: "〜かねない",
    meaning: "Could well …, might (something bad)",
    pattern: ["[ます-stem] かねない"],
    notes: [
      "There's a risk of something bad happening: このままでは、事故になりかねない.",
      "Only for negative outcomes. Despite the ない, it means the bad thing might happen.",
    ],
    examples: [
      { jp: "スピード を {出|だ}しすぎる と 、 {事故|じこ} に なりかねない 。", en: "Driving too fast could well lead to an accident." },
      { jp: "そんな こと を {言|い}ったら 、 {誤解|ごかい} されかねない よ 。", en: "If you say something like that, you could be misunderstood." },
      { jp: "{無理|むり} を する と 、 {体|からだ} を {壊|こわ}しかねない 。", en: "If you push yourself too hard, you might ruin your health." },
    ],
    practice: [
      { q: "{寝不足|ねぶそく} が {続|つづ}く と 、 {病気|びょうき} に なり___ 。", opts: ["かねない", "かねる", "えない"], a: 0, en: "If you keep not getting enough sleep, you could well get sick." },
      { q: "あの {人|ひと} なら 、 {約束|やくそく} を {忘|わす}れ___ 。", opts: ["かねない", "かねる", "ようがない"], a: 0, en: "Knowing him, he might well forget the promise." },
    ],
  },
  {
    id: "n2-kaneru",
    unit: "Possibility & judgment",
    title: "〜かねる",
    meaning: "Can't (bring oneself to), unable to",
    pattern: ["[ます-stem] かねる"],
    notes: [
      "A polite, formal \"can't\", used in business to refuse softly: その件についてはお答えしかねます.",
      "It means you'd like to, but circumstances won't let you. Don't confuse it with かねない.",
    ],
    examples: [
      { jp: "その {件|けん} に ついて は 、 お{答|こた}えしかねます 。", en: "I'm afraid I can't answer regarding that matter." },
      { jp: "{申|もう}し{訳|わけ} ありません が 、 ご{要望|ようぼう} に は {応|おう}じかねます 。", en: "We're very sorry, but we're unable to meet your request." },
      { jp: "{彼|かれ} の {意見|いけん} に は {賛成|さんせい} しかねる 。", en: "I can't bring myself to agree with his opinion." },
    ],
    practice: [
      { q: "この {値段|ねだん} で は 、 お{引|ひ}き{受|う}け___ 。", opts: ["しかねます", "しかねません", "しがちです"], a: 0, en: "We can't accept it at this price." },
      { q: "{一度|いちど} {開|あ}けた {商品|しょうひん} の {返品|へんぴん} は お{受|う}け いたし___ 。", opts: ["かねます", "かねません", "えます"], a: 0, en: "We're unable to accept returns of opened items." },
    ],
  },
  {
    id: "n2-eru",
    unit: "Possibility & judgment",
    title: "〜得る・〜得ない",
    meaning: "Can (possibly) / can't possibly",
    pattern: ["[ます-stem] 得る (うる / える)", "[ます-stem] 得ない (えない)"],
    notes: [
      "It's about possibility, not ability: 事故は誰にでも起こり得る (it can happen to anyone).",
      "得る is read うる or える; the negative is always えない: あり得ない (impossible!).",
    ],
    examples: [
      { jp: "{事故|じこ} は {誰|だれ} に でも {起|お}こり{得|う}る 。", en: "Accidents can happen to anyone." },
      { jp: "{考|かんが}え{得|う}る {方法|ほうほう} は すべて {試|ため}した 。", en: "I've tried every method I could think of." },
      { jp: "{彼|かれ} が {犯人|はんにん} だ なんて 、 あり{得|え}ない 。", en: "There's no way he's the culprit." },
    ],
    practice: [
      { q: "そんな こと は {絶対|ぜったい} に あり___ 。", opts: ["えない", "うる", "かねない"], a: 0, en: "That absolutely can't happen." },
      { q: "{地震|じしん} は いつ でも {起|お}こり___ 。", opts: ["うる", "えない", "かねる"], a: 0, en: "An earthquake can happen at any time." },
    ],
  },
  {
    id: "n2-wake-ni-wa-ikanai",
    unit: "Possibility & judgment",
    title: "〜わけにはいかない",
    meaning: "Can't very well …",
    pattern: ["[dictionary form] わけにはいかない", "[ない-form] わけにはいかない (have to)"],
    notes: [
      "Not impossible, but wrong for social or moral reasons: 明日は試験だから、遊んでいるわけにはいかない.",
      "With ない: you have no choice but to: 行かないわけにはいかない.",
    ],
    examples: [
      { jp: "{明日|あした} は {試験|しけん} だ から 、 {遊|あそ}んで いる わけ に は いかない 。", en: "I've got an exam tomorrow, so I can't very well be out having fun." },
      { jp: "{大事|だいじ} な {会議|かいぎ} な ので 、 {休|やす}む わけ に は いかない 。", en: "It's an important meeting, so I can't just take the day off." },
      { jp: "{先輩|せんぱい} の {頼|たの}み だ から 、 {断|ことわ}らない わけ に は いかない 。", en: "It's a request from my senior, so I can't really say no." },
    ],
    practice: [
      { q: "{車|くるま} で {来|き}た ので 、 お{酒|さけ} を {飲|の}む ___ に は いかない 。", opts: ["わけ", "はず", "こと"], a: 0, en: "I came by car, so I can't very well drink." },
      { q: "{約束|やくそく} した から 、 {行|い}か___ わけ に は いかない 。", opts: ["ない", "なくて", "ず"], a: 0, en: "I promised, so I have to go." },
    ],
  },
  {
    id: "n2-zaru-wo-enai",
    unit: "Possibility & judgment",
    title: "〜ざるを得ない",
    meaning: "Have no choice but to …",
    pattern: ["[ない-stem] ざるを得ない", "する → せざるを得ない"],
    notes: [
      "You don't want to, but circumstances force you: 台風が来るので、旅行を中止せざるを得ない.",
      "Formed from the ない-stem: 行か + ざるを得ない. する becomes せざるを得ない.",
    ],
    examples: [
      { jp: "{台風|たいふう} が {来|く}る ので 、 {旅行|りょこう} を {中止|ちゅうし} せざる を {得|え}ない 。", en: "With a typhoon coming, we have no choice but to cancel the trip." },
      { jp: "{上司|じょうし} の {命令|めいれい} だ から 、 {行|い}かざる を {得|え}ない 。", en: "It's my boss's order, so I have to go." },
      { jp: "これ だけ {証拠|しょうこ} が ある と 、 {認|みと}めざる を {得|え}ない 。", en: "With this much evidence, I have to admit it." },
    ],
    practice: [
      { q: "{誰|だれ} も いない ので 、 {私|わたし} が やら___ を {得|え}ない 。", opts: ["ざる", "ない", "ず"], a: 0, en: "Nobody else is here, so I have no choice but to do it." },
      { q: "{体調|たいちょう} が {悪|わる}い ので 、 {今日|きょう} は {欠席|けっせき} ___ を {得|え}ない 。", opts: ["せざる", "しざる", "さざる"], a: 0, en: "I'm unwell, so I have no choice but to be absent today.", why: "する becomes せざる." },
    ],
  },
  {
    id: "n2-ni-kimatte-iru",
    unit: "Possibility & judgment",
    title: "〜に決まっている",
    meaning: "Is bound to …, surely …",
    pattern: ["[plain form] に決まっている", "[noun / な-adj] に決まっている"],
    notes: [
      "A strong, confident guess, often in conversation: そんな話、嘘に決まっている.",
      "It's more subjective and casual than 〜に違いない.",
    ],
    examples: [
      { jp: "{毎日|まいにち} {練習|れんしゅう} して いる ん だ から 、 {勝|か}つ に {決|き}まって いる 。", en: "They practice every day, so of course they'll win." },
      { jp: "そんな うまい {話|はなし} 、 {嘘|うそ} に {決|き}まって いる 。", en: "A deal that good? It's got to be a lie." },
      { jp: "{一人|ひとり} で {全部|ぜんぶ} やる なんて 、 {無理|むり} に {決|き}まって いる 。", en: "Doing it all alone? That's obviously impossible." },
    ],
    practice: [
      { q: "{彼女|かのじょ} なら 、 {合格|ごうかく} する に ___ いる 。", opts: ["きまって", "ちがって", "かぎって"], a: 0, en: "If it's her, she's bound to pass." },
      { q: "こんな {時間|じかん} に {電話|でんわ} して も 、 {寝|ね}て いる ___ {決|き}まって いる 。", opts: ["に", "と", "が"], a: 0, en: "If you call at this hour, they'll obviously be asleep." },
    ],
  },
  /* ---------- Emphasis & feelings ---------- */
  {
    id: "n2-koto-ka",
    unit: "Emphasis & feelings",
    title: "〜ことか",
    meaning: "How (very) …!",
    pattern: ["[question word] … ことか", "どんなに / どれほど / 何度 … ことか"],
    notes: [
      "Strong emotion with a question word: 何度やめようと思ったことか (how many times I thought of quitting!).",
      "It's an exclamation, not a real question; common in writing and speeches.",
    ],
    examples: [
      { jp: "{合格|ごうかく} の {知|し}らせ を {聞|き}いて 、 どんなに うれしかった こと か 。", en: "How happy I was when I heard I'd passed!" },
      { jp: "この {日|ひ} を {何年|なんねん} {待|ま}った こと か 。", en: "How many years I've waited for this day!" },
      { jp: "{一人|ひとり} で {過|す}ごす {夜|よる} は 、 どれほど {寂|さび}しい こと か 。", en: "How lonely the nights spent alone are!" },
    ],
    practice: [
      { q: "{何度|なんど} {辞|や}めよう と {思|おも}った ___ 。", opts: ["ことか", "ものか", "わけか"], a: 0, en: "I can't tell you how many times I thought of quitting!" },
      { q: "{君|きみ} に {会|あ}えて 、 どんなに うれしい ___ か 。", opts: ["こと", "もの", "はず"], a: 0, en: "You don't know how glad I am to see you!" },
    ],
  },
  {
    id: "n2-mono-ka",
    unit: "Emphasis & feelings",
    title: "〜ものか",
    meaning: "There's no way I'll …!",
    pattern: ["[dictionary form] ものか / もんか"],
    notes: [
      "A strong refusal or denial: あんな店、二度と行くものか.",
      "Casual speech says もんか; polite speech uses ものですか.",
    ],
    examples: [
      { jp: "あんな まずい {店|みせ} 、 {二度|にど} と {行|い}く もの か 。", en: "There's no way I'm ever going back to that awful restaurant." },
      { jp: "こんな {問題|もんだい} 、 {私|わたし} に わかる もん か 。", en: "How would I ever understand a problem like this?" },
      { jp: "{負|ま}ける もの か 。 {最後|さいご} まで がんばる 。", en: "I'm not going to lose! I'll keep going till the end." },
    ],
    practice: [
      { q: "あんな {人|ひと} に 、 {二度|にど} と {頼|たの}む ___ 。", opts: ["ものか", "ことか", "わけか"], a: 0, en: "I'll never ask someone like that for anything again." },
      { q: "{誰|だれ} が そんな {話|はなし} を {信|しん}じる ___ か 。", opts: ["もの", "こと", "はず"], a: 0, en: "Who would ever believe a story like that?" },
    ],
  },
  {
    id: "n2-dokoroka",
    unit: "Emphasis & feelings",
    title: "〜どころか",
    meaning: "Far from …, let alone …",
    pattern: ["[plain form / noun] どころか"],
    notes: [
      "The truth is the opposite of, or far beyond, what you'd expect: 休むどころか、前より忙しくなった.",
      "Also \"let alone\": 漢字どころか、ひらがなも読めない.",
    ],
    examples: [
      { jp: "{休|やす}む どころか 、 {前|まえ} より {忙|いそが}しく なった 。", en: "Far from getting a break, I'm busier than before." },
      { jp: "{漢字|かんじ} どころか 、 ひらがな も {読|よ}めない 。", en: "I can't even read hiragana, let alone kanji." },
      { jp: "{雨|あめ} は {止|や}む どころか 、 ますます {強|つよ}く なった 。", en: "Far from stopping, the rain got even heavier." },
    ],
    practice: [
      { q: "{貯金|ちょきん} ___ 、 {借金|しゃっきん} が ある 。", opts: ["どころか", "ばかりか", "からこそ"], a: 0, en: "Far from having savings, I'm in debt." },
      { q: "{薬|くすり} を {飲|の}んで も 、 よく なる ___ 、 {悪|わる}く なった 。", opts: ["どころか", "ついでに", "かわりに"], a: 0, en: "Even after taking the medicine, far from improving, I got worse." },
    ],
  },
  {
    id: "n2-ni-shite-mo",
    unit: "Emphasis & feelings",
    title: "〜にしても",
    meaning: "Even if …, granted that …",
    pattern: ["[plain form / noun] にしても", "AにしてもBにしても (whether A or B)"],
    notes: [
      "Accepts a point, then adds a condition or complaint: 忙しいにしても、電話ぐらいできるでしょう.",
      "AにしてもBにしても lists two cases with the same result.",
    ],
    examples: [
      { jp: "{忙|いそが}しい に して も 、 {電話|でんわ} ぐらい できる でしょう 。", en: "Even if you're busy, you could at least call." },
      { jp: "{冗談|じょうだん} に して も 、 {言|い}って いい こと と {悪|わる}い こと が ある 。", en: "Even as a joke, there are things you shouldn't say." },
      { jp: "{行|い}く に して も {行|い}かない に して も 、 {早|はや}く {返事|へんじ} を ください 。", en: "Whether you go or not, please reply soon." },
    ],
    practice: [
      { q: "{遅|おく}れる に ___ も 、 {連絡|れんらく} して ほしかった 。", opts: ["して", "しろ", "する"], a: 0, en: "Even if you were going to be late, I wish you'd let me know." },
      { q: "{試験|しけん} が {難|むずか}しかった ___ して も 、 この {点数|てんすう} は ひどい 。", opts: ["に", "と", "で"], a: 0, en: "Even if the exam was hard, this score is awful." },
    ],
  },
  {
    id: "n2-te-shouganai",
    unit: "Emphasis & feelings",
    title: "〜てしょうがない・〜てたまらない",
    meaning: "Can't help feeling …, terribly …",
    pattern: ["[て-form of a feeling] しょうがない", "[て-form of a feeling] たまらない"],
    notes: [
      "A feeling or sensation is so strong you can't control it: 眠くてしょうがない.",
      "Used with your own feelings and sensations: うれしい, 心配だ, 暑い, 気になる.",
    ],
    examples: [
      { jp: "{昨日|きのう} {寝|ね}て いない ので 、 {眠|ねむ}くて しょうがない 。", en: "I didn't sleep last night, so I'm dying of sleepiness." },
      { jp: "{試験|しけん} の {結果|けっか} が {気|き} に なって しょうがない 。", en: "I can't stop worrying about the exam results." },
      { jp: "{久|ひさ}しぶり に {家族|かぞく} に {会|あ}える ので 、 うれしくて たまらない 。", en: "I'm so happy because I get to see my family for the first time in ages." },
    ],
    practice: [
      { q: "{喉|のど} が {渇|かわ}いて ___ 。", opts: ["しょうがない", "ほかない", "おかない"], a: 0, en: "I'm terribly thirsty." },
      { q: "{一人|ひとり} で {留守番|るすばん} を する の は 、 {怖|こわ}くて ___ 。", opts: ["たまらない", "ほしい", "かまわない"], a: 0, en: "I'm really scared of staying home alone." },
    ],
  },
  {
    id: "n2-nai-koto-wa-nai",
    unit: "Emphasis & feelings",
    title: "〜ないことはない",
    meaning: "It's not that … can't",
    pattern: ["[ない-form] ことはない / こともない"],
    notes: [
      "A double negative that gives a weak, hesitant yes: 行けないことはない (I could go, I suppose).",
      "Don't confuse it with N3's 〜ことはない after a dictionary form (there's no need to).",
    ],
    examples: [
      { jp: "{辛|から}い {料理|りょうり} も {食|た}べられない こと は ない けど 、 あまり {好|す}き じゃ ない 。", en: "It's not that I can't eat spicy food, but I don't really like it." },
      { jp: "{急|いそ}げば 、 {間|ま}に{合|あ}わない こと は ない 。", en: "If we hurry, we might just make it." },
      { jp: "{日本語|にほんご} の {新聞|しんぶん} は {読|よ}めない こと も ない が 、 {時間|じかん} が かかる 。", en: "It's not that I can't read Japanese newspapers, but it takes time." },
    ],
    practice: [
      { q: "{車|くるま} で {行|い}け___ こと は ない が 、 {電車|でんしゃ} の {方|ほう} が {速|はや}い 。", opts: ["ない", "る", "ば"], a: 0, en: "We could go by car, but the train's faster." },
      { q: "{料理|りょうり} は でき___ は ない けど 、 {得意|とくい} で は ない 。", opts: ["ないこと", "ること", "ないもの"], a: 0, en: "It's not that I can't cook, but I'm not good at it." },
    ],
  },
];

if (typeof registerLevel === "function") registerLevel("N2", { grammar: GRAMMAR_N2 });
