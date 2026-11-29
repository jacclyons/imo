/* JLPT N3 grammar lessons. Same format and sentence markup as grammar-n5.js,
 * plus `unit`, which groups lessons on the list page (like grammar-n4.js).
 *
 * Loaded on demand by levels.js. Exposes globals: GRAMMAR_N3.
 * tools/check_grammar.js validates the markup.
 */

const GRAMMAR_N3 = [
  /* ---------- Time & timing ---------- */
  {
    id: "n3-uchi-ni",
    unit: "Time & timing",
    title: "〜うちに",
    meaning: "While … (before it changes)",
    pattern: ["[dictionary form / ている] うちに", "[ない-form] ないうちに", "[い-adj] うちに・[な-adj] な うちに・[noun] の うちに"],
    notes: [
      "うちに means \"while a state lasts\", and usually hints that you should act before it ends: 若いうちに、いろいろな国へ行きたい (while I'm young).",
      "ないうちに is \"before …\" for something that will happen anyway: 暗くならないうちに帰ろう (before it gets dark).",
      "With an ongoing action it can mean something changed without you noticing: 本を読んでいるうちに、寝てしまった.",
    ],
    examples: [
      { jp: "{若|わか}い うちに 、 いろいろ な {国|くに} へ {行|い}きたい 。", en: "I want to go to lots of countries while I'm young." },
      { jp: "{暗|くら}く ならない うちに 、 {帰|かえ}りましょう 。", en: "Let's go home before it gets dark." },
      { jp: "{本|ほん} を {読|よ}んで いる うちに 、 {寝|ね}て しまった 。", en: "I fell asleep while I was reading." },
    ],
    practice: [
      { q: "{温|あたた}かい ___ 、 {食|た}べて ください 。", opts: ["うちに", "あとで", "までに"], a: 0, en: "Please eat it while it's hot." },
      { q: "{雨|あめ} が {降|ふ}ら___ うちに 、 {洗濯物|せんたくもの} を {入|い}れよう 。", opts: ["ない", "なかった", "ず"], a: 0, en: "Let's bring the laundry in before it rains." },
    ],
  },
  {
    id: "n3-aida",
    unit: "Time & timing",
    title: "〜間・〜間に",
    meaning: "During / while",
    pattern: ["[ている / noun の] 間 、 [ongoing state]", "[ている / noun の] 間に 、 [one-time event]"],
    notes: [
      "間 (あいだ) + something ongoing covers the whole time: 夏休みの間、ずっと国に帰っていた (the whole summer break).",
      "間に + a one-time event says it happened at some point within that time: 寝ている間に、地震があった.",
      "The verb before 間 is usually ている, or a noun + の.",
    ],
    examples: [
      { jp: "{夏休|なつやす}み の {間|あいだ} 、 ずっと {国|くに} に {帰|かえ}って いました 。", en: "I was back home the whole summer break." },
      { jp: "{母|はは} が {寝|ね}て いる {間|あいだ} に 、 {部屋|へや} を {掃除|そうじ} した 。", en: "I cleaned the room while my mother was asleep." },
      { jp: "{留守|るす} の {間|あいだ} に 、 {友達|ともだち} が {来|き}た らしい 。", en: "Apparently a friend came by while I was out." },
    ],
    practice: [
      { q: "{電車|でんしゃ} を {待|ま}って いる ___ 、 ずっと {本|ほん} を {読|よ}んで いた 。", opts: ["あいだ", "あいだに", "とたん"], a: 0, en: "I was reading the whole time I was waiting for the train.", why: "Reading went on the whole time, so 間 without に." },
      { q: "{会議|かいぎ} の ___ 、 {電話|でんわ} が {鳴|な}った 。", opts: ["あいだに", "あいだ", "までで"], a: 0, en: "The phone rang during the meeting.", why: "Ringing is a one-time event inside the meeting, so 間に." },
    ],
  },
  {
    id: "n3-ta-totan",
    unit: "Time & timing",
    title: "〜たとたん(に)",
    meaning: "The moment …, just as …",
    pattern: ["[た-form] とたん(に) 、 [sudden event]"],
    notes: [
      "Something unexpected happens right after the first action: 立ち上がったとたん、頭が痛くなった.",
      "The second half is something that happened, not your own plan, so no volitional or request after it.",
    ],
    examples: [
      { jp: "{家|いえ} を {出|で}た とたん 、 {雨|あめ} が {降|ふ}り{出|だ}した 。", en: "The moment I left the house, it started to rain." },
      { jp: "{立|た}ち{上|あ}がった とたん に 、 {頭|あたま} が {痛|いた}く なった 。", en: "As soon as I stood up, I got a headache." },
      { jp: "{窓|まど} を {開|あ}けた とたん 、 {猫|ねこ} が {入|はい}って きた 。", en: "The instant I opened the window, the cat came in." },
    ],
    practice: [
      { q: "ベル が {鳴|な}った ___ 、 {学生|がくせい} たち は {教室|きょうしつ} を {出|で}た 。", opts: ["とたん", "うちに", "あいだ"], a: 0, en: "The moment the bell rang, the students left the classroom." },
      { q: "{電気|でんき} を ___ とたん 、 {大|おお}きな {音|おと} が した 。", opts: ["つけた", "つける", "つけて"], a: 0, en: "The moment I turned on the light, there was a loud noise." },
    ],
  },
  {
    id: "n3-tokoro",
    unit: "Time & timing",
    title: "〜ところだ",
    meaning: "About to / in the middle of / just did",
    pattern: ["[dictionary form] ところだ (about to)", "[ている] ところだ (in the middle of)", "[た-form] ところだ (just did)"],
    notes: [
      "ところ is a point in time. The verb form before it says where you are in the action.",
      "Dictionary form: about to start. 今から出かけるところです.",
      "ている: in the middle of it (今、ご飯を食べているところです). た-form: just finished (今、駅に着いたところです).",
    ],
    examples: [
      { jp: "{今|いま} から {出|で}かける ところ です 。", en: "I'm just about to head out." },
      { jp: "{今|いま} 、 {晩|ばん}ご{飯|はん} を {作|つく}って いる ところ です 。", en: "I'm in the middle of making dinner." },
      { jp: "{今|いま} 、 {駅|えき} に {着|つ}いた ところ です 。", en: "I've just arrived at the station." },
    ],
    practice: [
      { q: "{今|いま} 、 {会議|かいぎ} を して いる ___ です 。 あと で かけ{直|なお}します 。", opts: ["ところ", "うち", "とたん"], a: 0, en: "I'm in the middle of a meeting. I'll call you back later." },
      { q: "ちょうど {今|いま} 、 {電話|でんわ} しよう と {思|おも}って いた ___ です 。", opts: ["ところ", "うち", "まま"], a: 0, en: "I was just about to call you." },
      { q: "{今|いま} 、 {家|いえ} に ___ ところ です 。", opts: ["かえった", "かえって", "かえれ"], a: 0, en: "I've just got home." },
    ],
  },
  {
    id: "n3-saichuu",
    unit: "Time & timing",
    title: "〜最中に",
    meaning: "Right in the middle of …",
    pattern: ["[ている] 最中に", "[noun] の 最中に"],
    notes: [
      "最中 (さいちゅう) stresses that something interrupted an action at its busiest point: 食事の最中に、電話が鳴った.",
      "It's stronger than 間に, and the second half is usually something unwelcome.",
    ],
    examples: [
      { jp: "{食事|しょくじ} の {最中|さいちゅう} に 、 {電話|でんわ} が {鳴|な}った 。", en: "The phone rang right in the middle of dinner." },
      { jp: "{試験|しけん} の {最中|さいちゅう} に 、 {お腹|おなか} が {痛|いた}く なった 。", en: "My stomach started hurting right in the middle of the exam." },
      { jp: "{話|はな}して いる {最中|さいちゅう} に 、 {停電|ていでん} に なった 。", en: "The power went out right in the middle of our conversation." },
    ],
    practice: [
      { q: "{会議|かいぎ} の ___ に 、 {携帯|けいたい} が {鳴|な}って しまった 。", opts: ["さいちゅう", "とたん", "ところ"], a: 0, en: "My phone went off right in the middle of the meeting." },
      { q: "{料理|りょうり} を ___ {最中|さいちゅう} に 、 {友達|ともだち} が {来|き}た 。", opts: ["している", "した", "する"], a: 0, en: "A friend came over right while I was cooking." },
    ],
  },
  {
    id: "n3-tabi-ni",
    unit: "Time & timing",
    title: "〜たびに",
    meaning: "Every time …",
    pattern: ["[dictionary form] たびに", "[noun] の たびに"],
    notes: [
      "たびに says the same thing happens each time: この歌を聞くたびに、子供の頃を思い出す.",
      "It's like と (whenever) from N4, but it stresses \"every single time\", often with feelings or changes.",
    ],
    examples: [
      { jp: "この {歌|うた} を {聞|き}く たびに 、 {子供|こども} の {頃|ころ} を {思|おも}い{出|だ}す 。", en: "Every time I hear this song, I remember my childhood." },
      { jp: "{旅行|りょこう} の たびに 、 {写真|しゃしん} を たくさん {撮|と}ります 。", en: "I take lots of photos on every trip." },
      { jp: "{会|あ}う たびに 、 {彼|かれ} は {背|せ} が {高|たか}く なって いる 。", en: "Every time I see him, he's grown taller." },
    ],
    practice: [
      { q: "{国|くに} に {帰|かえ}る ___ 、 {母|はは} が {料理|りょうり} を {作|つく}って くれる 。", opts: ["たびに", "うちに", "とたん"], a: 0, en: "Every time I go home, my mother cooks for me." },
      { q: "{試合|しあい} ___ たびに 、 {緊張|きんちょう} する 。", opts: ["の", "な", "に"], a: 0, en: "I get nervous before every match." },
    ],
  },

  /* ---------- Causes & results ---------- */
  {
    id: "n3-sei-okage",
    unit: "Causes & results",
    title: "〜せいで・〜おかげで",
    meaning: "Because of … (blame / thanks)",
    pattern: ["[plain form / noun の] せいで 、 [bad result]", "[plain form / noun の] おかげで 、 [good result]"],
    notes: [
      "Both give a cause. せい blames it for something bad; おかげ thanks it for something good.",
      "な-adjectives take な and nouns take の: 雨のせいで, 先生のおかげで.",
      "せいか (maybe because) is softer: 疲れているせいか、頭が痛い.",
    ],
    examples: [
      { jp: "{雨|あめ} の せいで 、 {試合|しあい} が {中止|ちゅうし} に なった 。", en: "The match was called off because of the rain." },
      { jp: "{先生|せんせい} の おかげで 、 {試験|しけん} に {合格|ごうかく} できました 。", en: "Thanks to my teacher, I passed the exam." },
      { jp: "{寝|ね}る {前|まえ} に コーヒー を {飲|の}んだ せいで 、 {眠|ねむ}れなかった 。", en: "I couldn't sleep because I drank coffee before bed." },
    ],
    practice: [
      { q: "{友達|ともだち} が {手伝|てつだ}って くれた ___ 、 {早|はや}く {終|お}わった 。", opts: ["おかげで", "せいで", "くせに"], a: 0, en: "Thanks to my friend's help, I finished early." },
      { q: "{事故|じこ} の ___ 、 {電車|でんしゃ} が {遅|おく}れた 。", opts: ["せいで", "おかげで", "ところで"], a: 0, en: "The train was late because of an accident.", why: "A bad result, so せいで." },
    ],
  },
  {
    id: "n3-tame-reason",
    unit: "Causes & results",
    title: "〜ため(に) (because)",
    meaning: "Because of … (formal)",
    pattern: ["[plain form] ため(に) 、 [result]", "[noun] の ため(に)"],
    notes: [
      "In N4, ために meant \"in order to\". With a cause it means \"because of\", in formal or written Japanese: 大雪のため、電車が止まっています.",
      "You'll see it in announcements and the news. In conversation, から or ので is more natural.",
      "Tell the two apart by meaning: a goal you're aiming for (purpose) or something that already happened (reason).",
    ],
    examples: [
      { jp: "{大雪|おおゆき} の ため 、 {電車|でんしゃ} が {止|と}まって います 。", en: "Trains have stopped because of heavy snow." },
      { jp: "{工事|こうじ} の ため 、 この {道|みち} は {通|とお}れません 。", en: "This road is closed due to construction." },
      { jp: "{熱|ねつ} が {出|で}た ため に 、 {会社|かいしゃ} を {休|やす}みました 。", en: "I took the day off work because I had a fever." },
    ],
    practice: [
      { q: "{台風|たいふう} の ___ 、 {飛行機|ひこうき} が {飛|と}びません でした 。", opts: ["ため", "ように", "おかげ"], a: 0, en: "The planes didn't fly because of the typhoon." },
      { q: "{事故|じこ} が あった ___ 、 {道|みち} が {込|こ}んで います 。", opts: ["ため", "ように", "のに"], a: 0, en: "The roads are crowded because there was an accident." },
    ],
  },
  {
    id: "n3-ni-yotte",
    unit: "Causes & results",
    title: "〜によって・〜による",
    meaning: "By / due to / depending on",
    pattern: ["[noun] によって 、 [result]", "[noun] による [noun]", "[noun] によって 違う"],
    notes: [
      "With the passive, によって marks who made or did something, especially creations and discoveries: この絵はピカソによって描かれた.",
      "It also gives a cause (台風による被害, damage from the typhoon) or a means (話し合いによって決める).",
      "人によって違う: it varies from person to person. Before a noun, use による.",
    ],
    examples: [
      { jp: "この {建物|たてもの} は {有名|ゆうめい} な {建築家|けんちくか} に よって {建|た}てられた 。", en: "This building was built by a famous architect." },
      { jp: "{考|かんが}え{方|かた} は {人|ひと} に よって {違|ちが}います 。", en: "Ways of thinking differ from person to person." },
      { jp: "{台風|たいふう} に よる {被害|ひがい} が {大|おお}きかった 。", en: "The typhoon caused a lot of damage." },
    ],
    practice: [
      { q: "{値段|ねだん} は {季節|きせつ} に ___ {変|か}わります 。", opts: ["よって", "とって", "ついて"], a: 0, en: "The price changes depending on the season." },
      { q: "この {小説|しょうせつ} は {夏目漱石|なつめそうせき} ___ {書|か}かれました 。", opts: ["によって", "にとって", "として"], a: 0, en: "This novel was written by Natsume Soseki." },
    ],
  },
  {
    id: "n3-mono-dakara",
    unit: "Causes & results",
    title: "〜ものだから・〜もん",
    meaning: "It's just that … (excuses)",
    pattern: ["[plain form] ものだから / もんだから", "[plain form] もの / もん (at the end)"],
    notes: [
      "ものだから gives a reason as a personal excuse: 道が込んでいたものだから、遅れてしまいました. The polite form is ものですから.",
      "な-adjectives and nouns take な: 暇なものだから.",
      "In casual speech it's shortened to もん, often at the end of the sentence, and sounds a bit childish: だって、眠いんだもん.",
    ],
    examples: [
      { jp: "{道|みち} が {込|こ}んで いた もの だから 、 {遅|おく}れて しまいました 。", en: "The roads were jammed, so I ended up late." },
      { jp: "あまり に {安|やす}かった もの だから 、 {二|ふた}つ も {買|か}って しまった 。", en: "It was just so cheap that I bought two." },
      { jp: "だって 、 {眠|ねむ}い ん だ もん 。", en: "But I'm sleepy!" },
    ],
    practice: [
      { q: "{急|いそ}いで いた ___ 、 {財布|さいふ} を {忘|わす}れて しまった 。", opts: ["ものだから", "くせに", "わりに"], a: 0, en: "I was in such a hurry that I forgot my wallet." },
      { q: "まだ {日本|にほん} に {来|き}た ばかり な ___ 、 よく わかりません 。", opts: ["ものですから", "くせに", "わりに"], a: 0, en: "I've only just come to Japan, so I don't really understand." },
    ],
  },
  {
    id: "n3-wake",
    unit: "Causes & results",
    title: "〜わけだ・〜わけではない",
    meaning: "No wonder / it's not that …",
    pattern: ["[plain form] わけだ", "[plain form] わけではない", "[plain form] わけがない"],
    notes: [
      "わけだ draws a conclusion from the facts: 10年も住んでいたのか。日本語が上手なわけだ (no wonder your Japanese is good).",
      "わけではない softens a denial, \"it's not (necessarily) that …\": 嫌いなわけではない.",
      "わけがない is a strong \"there's no way\": こんな難しい問題、わかるわけがない.",
    ],
    examples: [
      { jp: "10{年|ねん} も {住|す}んで いた の か 。 {日本語|にほんご} が {上手|じょうず} な わけ だ 。", en: "You lived there for ten years? No wonder your Japanese is good." },
      { jp: "{肉|にく} が {嫌|きら}い な わけ で は ない けど 、 あまり {食|た}べない 。", en: "It's not that I dislike meat, but I don't eat it much." },
      { jp: "あの {人|ひと} が うそ を つく わけ が ない 。", en: "There's no way that person would lie." },
    ],
    practice: [
      { q: "エアコン が {壊|こわ}れて いる 。 {暑|あつ}い ___ だ 。", opts: ["わけ", "ところ", "まま"], a: 0, en: "The air conditioner's broken. No wonder it's hot." },
      { q: "{仕事|しごと} が {嫌|いや} な ___ で は ない けど 、 {毎日|まいにち} {疲|つか}れる 。", opts: ["わけ", "ため", "ところ"], a: 0, en: "It's not that I hate my job, but it wears me out every day." },
      { q: "こんな {難|むずか}しい {問題|もんだい} 、 {子供|こども} に わかる ___ が ない 。", opts: ["わけ", "ところ", "ため"], a: 0, en: "There's no way a child could understand a problem this hard." },
    ],
  },

  /* ---------- Contrast ---------- */
  {
    id: "n3-temo",
    unit: "Contrast",
    title: "〜ても・〜たとしても",
    meaning: "Even if …",
    pattern: ["[て-form] も", "[い-adj] くても・[な-adj / noun] でも", "[た-form] としても"],
    notes: [
      "ても means \"even if\": 雨が降っても、行きます.",
      "With a question word it means \"no matter …\": いくら練習しても、上手にならない (no matter how much I practice).",
      "たとしても is a stronger hypothetical, \"even supposing\": 今から急いだとしても、間に合わないだろう.",
    ],
    examples: [
      { jp: "{雨|あめ} が {降|ふ}って も 、 {試合|しあい} は あります 。", en: "Even if it rains, the match is on." },
      { jp: "いくら {練習|れんしゅう} して も 、 {上手|じょうず} に ならない 。", en: "No matter how much I practice, I don't get any better." },
      { jp: "{今|いま} から {急|いそ}いだ と して も 、 {間|ま}に{合|あ}わない だろう 。", en: "Even if we hurry now, we probably won't make it." },
    ],
    practice: [
      { q: "{高|たか}く___ 、 この かばん が {欲|ほ}しい 。", opts: ["ても", "たら", "れば"], a: 0, en: "Even if it's expensive, I want this bag." },
      { q: "{何度|なんど} {電話|でんわ} ___ 、 {誰|だれ} も {出|で}なかった 。", opts: ["しても", "すると", "したら"], a: 0, en: "No matter how many times I called, nobody answered." },
    ],
  },
  {
    id: "n3-kuse-ni",
    unit: "Contrast",
    title: "〜くせに",
    meaning: "Even though … (critical)",
    pattern: ["[plain form] くせに", "[な-adj] な くせに・[noun] の くせに"],
    notes: [
      "くせに is like のに, but it criticizes the person: 知っているくせに、教えてくれない.",
      "It's casual and can sound rude, so it's used about people you're annoyed with, not about yourself.",
      "Both halves are usually about the same person.",
    ],
    examples: [
      { jp: "{兄|あに} は {知|し}って いる くせに 、 {教|おし}えて くれない 。", en: "My brother knows, but he won't tell me." },
      { jp: "{自分|じぶん} で は {何|なに} も しない くせに 、 {文句|もんく} ばかり {言|い}う 。", en: "He never does anything himself, yet all he does is complain." },
      { jp: "{子供|こども} の くせに 、 {生意気|なまいき} な こと を {言|い}う な 。", en: "Don't be cheeky — you're just a kid." },
    ],
    practice: [
      { q: "{彼|かれ} は お{金|かね} が ある ___ 、 いつも {払|はら}わない 。", opts: ["くせに", "おかげで", "ために"], a: 0, en: "He's got money, yet he never pays." },
      { q: "{下手|へた} ___ くせに 、 {歌|うた} が {大好|だいす}き だ 。", opts: ["な", "の", "で"], a: 0, en: "He's bad at singing, yet he loves it.", why: "な-adjectives take な before くせに." },
    ],
  },
  {
    id: "n3-wari-ni",
    unit: "Contrast",
    title: "〜わりに・〜にしては",
    meaning: "For … / considering …",
    pattern: ["[plain form / noun の] わりに", "[plain form / noun] にしては"],
    notes: [
      "Both say the result is different from what you'd expect: この店は安いわりに、おいしい.",
      "わりに compares with a quality like price, age or effort. にしては compares with a fact about the person or thing: 初めてにしては、上手ですね.",
    ],
    examples: [
      { jp: "この {店|みせ} は {安|やす}い わりに 、 おいしい 。", en: "This place is good for how cheap it is." },
      { jp: "{初|はじ}めて に して は 、 よく できました ね 。", en: "That was well done for your first time." },
      { jp: "{父|ちち} は {年|とし} の わりに 、 {若|わか}く {見|み}える 。", en: "My father looks young for his age." },
    ],
    practice: [
      { q: "あまり {勉強|べんきょう} しなかった ___ 、 {試験|しけん} の {点|てん} が よかった 。", opts: ["わりに", "せいで", "ために"], a: 0, en: "My test score was good considering I didn't study much." },
      { q: "{日本|にほん} に {来|き}て {一年|いちねん} に ___ は 、 {日本語|にほんご} が {上手|じょうず} です ね 。", opts: ["して", "とって", "よって"], a: 0, en: "Your Japanese is good for someone who's been in Japan a year." },
    ],
  },
  {
    id: "n3-ippou",
    unit: "Contrast",
    title: "〜一方で・〜反面",
    meaning: "On the other hand / while …",
    pattern: ["[plain form] 一方(で)", "[plain form] 反面", "[な-adj] な 一方で・[な-adj] な 反面"],
    notes: [
      "一方で sets two sides of something next to each other: 都会は便利な一方で、物価が高い.",
      "反面 is for two opposite sides of the same thing, often a good point and a bad one.",
      "Both are a little formal; in conversation, でも or けど is more common.",
    ],
    examples: [
      { jp: "{都会|とかい} は {便利|べんり} な {一方|いっぽう} で 、 {物価|ぶっか} が {高|たか}い 。", en: "Cities are convenient, but on the other hand prices are high." },
      { jp: "この {仕事|しごと} は {大変|たいへん} な {反面|はんめん} 、 やりがい が ある 。", en: "This job is hard, but it's also rewarding." },
      { jp: "{兄|あに} は {明|あか}るい {一方|いっぽう} 、 {弟|おとうと} は {静|しず}か だ 。", en: "The older brother is cheerful, while the younger one is quiet." },
    ],
    practice: [
      { q: "インターネット は {便利|べんり} な ___ 、 {危険|きけん} も ある 。", opts: ["はんめん", "くせに", "たびに"], a: 0, en: "The internet is convenient, but it's also dangerous." },
      { q: "{輸出|ゆしゅつ} が {増|ふ}えて いる ___ 、 {輸入|ゆにゅう} は {減|へ}って いる 。", opts: ["いっぽう", "おかげで", "たびに"], a: 0, en: "Exports are rising, while imports are falling." },
    ],
  },
  {
    id: "n3-ni-taishite",
    unit: "Contrast",
    title: "〜に対して",
    meaning: "Toward / in contrast to",
    pattern: ["[noun] に対して", "[noun] に対する [noun]", "[plain form] のに対して"],
    notes: [
      "に対して marks who or what an action or feeling is aimed at: 先生に対して失礼なことを言う.",
      "Before a noun it becomes に対する: 環境に対する関心 (interest in the environment).",
      "のに対して contrasts two facts: 兄は背が高いのに対して、弟は低い.",
    ],
    examples: [
      { jp: "{目上|めうえ} の {人|ひと} に {対|たい}して 、 {敬語|けいご} を {使|つか}います 。", en: "You use polite language toward people above you." },
      { jp: "{質問|しつもん} に {対|たい}して 、 {丁寧|ていねい} に {答|こた}えた 。", en: "He answered the question carefully." },
      { jp: "{兄|あに} は {背|せ} が {高|たか}い の に {対|たい}して 、 {弟|おとうと} は {低|ひく}い 。", en: "The older brother is tall, whereas the younger one is short." },
    ],
    practice: [
      { q: "{彼|かれ} は {誰|だれ} に ___ も {優|やさ}しい 。", opts: ["たいして", "よって", "とって"], a: 0, en: "He's kind to everyone." },
      { q: "{環境|かんきょう} に ___ {関心|かんしん} が {高|たか}まって いる 。", opts: ["たいする", "とって", "ついて"], a: 0, en: "Interest in the environment is growing.", why: "Before a noun (関心), に対して becomes に対する." },
    ],
  },

  /* ---------- Degree & comparison ---------- */
  {
    id: "n3-hodo",
    unit: "Degree & comparison",
    title: "〜ほど・〜くらい",
    meaning: "So … that / to the point of",
    pattern: ["[plain form] ほど / くらい", "[A] ほど [B] は ない", "[noun] くらい (at least)"],
    notes: [
      "ほど and くらい show how much: 泣きたいほど痛かった (it hurt so much I wanted to cry). くらい (ぐらい) sounds a bit lighter.",
      "[A] ほど [B] はない: nothing is as B as A. 富士山ほど美しい山はない. And A は B ほど〜ない: A isn't as … as B.",
      "くらい also means \"at least\" or \"something as small as\": 電話くらいしてよ (at least call me).",
    ],
    examples: [
      { jp: "{泣|な}きたい ほど {痛|いた}かった 。", en: "It hurt so much I wanted to cry." },
      { jp: "{今年|ことし} の {夏|なつ} は {去年|きょねん} ほど {暑|あつ}く ない 。", en: "This summer isn't as hot as last year." },
      { jp: "{遅|おそ}く なる なら 、 {電話|でんわ} くらい して よ 。", en: "If you're going to be late, at least call me." },
    ],
    practice: [
      { q: "{母|はは} の {料理|りょうり} ___ おいしい もの は ない 。", opts: ["ほど", "まで", "だけ"], a: 0, en: "Nothing is as delicious as my mother's cooking." },
      { q: "{歩|ある}けない ___ {疲|つか}れた 。", opts: ["くらい", "ばかり", "ながら"], a: 0, en: "I was so tired I could hardly walk." },
    ],
  },
  {
    id: "n3-ba-hodo",
    unit: "Degree & comparison",
    title: "〜ば〜ほど",
    meaning: "The more …, the more …",
    pattern: ["[ば-form] [dictionary form] ほど", "[い-adj] ければ [い-adj] ほど", "[な-adj] なら [な-adj] な ほど"],
    notes: [
      "Say the same word twice: first in the ば-form, then before ほど: 練習すればするほど、上手になる.",
      "The ば half can be dropped: 練習するほど上手になる means the same.",
    ],
    examples: [
      { jp: "{練習|れんしゅう} すれば する ほど 、 {上手|じょうず} に なる 。", en: "The more you practice, the better you get." },
      { jp: "{考|かんが}えれば {考|かんが}える ほど 、 わからなく なる 。", en: "The more I think about it, the less I understand." },
      { jp: "{部屋|へや} は {広|ひろ}ければ {広|ひろ}い ほど いい 。", en: "The bigger the room, the better." },
    ],
    practice: [
      { q: "{日本語|にほんご} は {勉強|べんきょう} すれば ___ ほど {面白|おもしろ}く なる 。", opts: ["する", "して", "した"], a: 0, en: "The more you study Japanese, the more interesting it gets." },
      { q: "{値段|ねだん} は {安|やす}ければ {安|やす}い ___ いい 。", opts: ["ほど", "だけ", "まで"], a: 0, en: "The cheaper, the better." },
    ],
  },
  {
    id: "n3-bakari",
    unit: "Degree & comparison",
    title: "〜ばかり",
    meaning: "Nothing but / only just",
    pattern: ["[noun] ばかり", "[て-form] ばかり いる", "[た-form] ばかり"],
    notes: [
      "Noun + ばかり: nothing but, often with a hint of complaint: 弟は漫画ばかり読んでいる.",
      "て-form + ばかりいる: always doing just that: 寝てばかりいないで、勉強しなさい.",
      "た-form + ばかり: have only just done something, as it feels to the speaker: 日本に来たばかりです. Unlike たところ, it can stretch to weeks or months.",
    ],
    examples: [
      { jp: "{弟|おとうと} は {漫画|まんが} ばかり {読|よ}んで いる 。", en: "My little brother reads nothing but manga." },
      { jp: "{寝|ね}て ばかり いないで 、 {勉強|べんきょう} しなさい 。", en: "Stop sleeping all the time and study." },
      { jp: "{先月|せんげつ} {日本|にほん} に {来|き}た ばかり です 。", en: "I only came to Japan last month." },
    ],
    practice: [
      { q: "この {靴|くつ} は {先週|せんしゅう} {買|か}った ___ なのに 、 もう {壊|こわ}れた 。", opts: ["ばかり", "ところ", "まま"], a: 0, en: "I only bought these shoes last week, and they're already falling apart.", why: "たところ is only for just now; たばかり can stretch to last week." },
      { q: "{彼|かれ} は {文句|もんく} ___ {言|い}って いる 。", opts: ["ばかり", "ほど", "くらい"], a: 0, en: "He does nothing but complain." },
    ],
  },
  {
    id: "n3-dake-de-naku",
    unit: "Degree & comparison",
    title: "〜だけでなく・〜ばかりか",
    meaning: "Not only … but also",
    pattern: ["[A] だけでなく [B] も", "[A] ばかりでなく / ばかりか [B] も"],
    notes: [
      "だけでなく adds a second thing: 英語だけでなく、中国語も話せる.",
      "ばかりでなく means the same and is a little more formal. ばかりか adds surprise: \"not only … but even\".",
    ],
    examples: [
      { jp: "{彼女|かのじょ} は {英語|えいご} だけ で なく 、 {中国語|ちゅうごくご} も {話|はな}せる 。", en: "She can speak not only English but also Chinese." },
      { jp: "この {店|みせ} は {安|やす}い だけ で なく 、 {味|あじ} も いい 。", en: "This place isn't just cheap — the food is good too." },
      { jp: "{彼|かれ} は {謝|あやま}らない ばかり か 、 {怒|おこ}り{出|だ}した 。", en: "Not only did he not apologize, he even got angry." },
    ],
    practice: [
      { q: "{大人|おとな} ___ {子供|こども} も {楽|たの}しめる 。", opts: ["だけでなく", "くせに", "わりに"], a: 0, en: "Not just adults but kids can enjoy it too." },
      { q: "{雨|あめ} ___ {風|かぜ} も {強|つよ}く なって きた 。", opts: ["ばかりか", "ほど", "として"], a: 0, en: "Not only is it raining, but the wind has picked up too." },
    ],
  },

  /* ---------- Looks & hearsay ---------- */
  {
    id: "n3-rashii",
    unit: "Looks & hearsay",
    title: "〜らしい",
    meaning: "Seems / I hear / typical of",
    pattern: ["[plain form] らしい (it seems, I hear)", "[noun] らしい (typical of)"],
    notes: [
      "After a plain form, らしい is a guess from what you've heard or read: 明日は雨らしい (sounds like rain tomorrow).",
      "Noun + らしい also means \"typical of, a real …\": 今日は春らしい天気だ. 男らしい means manly.",
      "らしくない is \"not like (you)\": 君らしくないね.",
    ],
    examples: [
      { jp: "{明日|あした} は {雨|あめ} らしい よ 。", en: "Sounds like it'll rain tomorrow." },
      { jp: "{今日|きょう} は {春|はる} らしい {暖|あたた}か な {日|ひ} です 。", en: "It's a warm, spring-like day today." },
      { jp: "そんな こと で {怒|おこ}る なんて 、 {君|きみ} らしく ない ね 。", en: "Getting angry over that — that's not like you." },
    ],
    practice: [
      { q: "{田中|たなか} さん は {来月|らいげつ} {結婚|けっこん} する ___ 。", opts: ["らしい", "っぽい", "ばかり"], a: 0, en: "I hear Mr. Tanaka is getting married next month." },
      { q: "{今日|きょう} は {夏|なつ} ___ {天気|てんき} だ ね 。", opts: ["らしい", "ばかり", "ほど"], a: 0, en: "It's real summer weather today." },
    ],
  },
  {
    id: "n3-ppoi",
    unit: "Looks & hearsay",
    title: "〜っぽい",
    meaning: "-ish / tends to",
    pattern: ["[noun] っぽい", "[verb stem] っぽい", "[い-adj stem] っぽい"],
    notes: [
      "っぽい is casual. After a noun it means \"-ish, looks like\": 子供っぽい (childish), 白っぽい (whitish).",
      "After a verb stem it means \"tends to\": 忘れっぽい (forgetful), 怒りっぽい (quick to anger).",
      "It often sounds a bit negative. Noun + らしい is the positive version: 子供らしい (just how a child should be).",
    ],
    examples: [
      { jp: "{彼|かれ} は {大人|おとな} な のに 、 {子供|こども} っぽい 。", en: "He's an adult, but he's childish." },
      { jp: "{最近|さいきん} 、 {忘|わす}れっぽく なった 。", en: "I've gotten forgetful lately." },
      { jp: "{白|しろ} っぽい {車|くるま} が {止|と}まって いる 。", en: "There's a whitish car parked there." },
    ],
    practice: [
      { q: "{父|ちち} は {怒|おこ}り___ ので 、 {気|き}を{付|つ}けて ね 。", opts: ["っぽい", "らしい", "ばかり"], a: 0, en: "Dad's quick to anger, so be careful." },
      { q: "この {服|ふく} は ちょっと {子供|こども} ___ 。", opts: ["っぽい", "ほど", "だけ"], a: 0, en: "These clothes are a bit childish." },
    ],
  },
  {
    id: "n3-to-no-koto",
    unit: "Looks & hearsay",
    title: "〜ということだ・〜とのことだ",
    meaning: "I hear that … / they say …",
    pattern: ["[plain form] ということだ", "[plain form] とのことだ"],
    notes: [
      "Both pass on information you heard, more formally than そうだ: 天気予報によると、明日は晴れるということだ.",
      "とのことです is common in messages and at work: 部長は少し遅れるとのことです.",
      "ということだ can also sum up what something means: つまり、行けないということですね (so you mean you can't go).",
    ],
    examples: [
      { jp: "{天気|てんき} {予報|よほう} に よる と 、 {明日|あした} は {晴|は}れる と いう こと だ 。", en: "According to the forecast, it'll be sunny tomorrow." },
      { jp: "{部長|ぶちょう} は {少|すこ}し {遅|おく}れる と の こと です 。", en: "I'm told the manager will be a little late." },
      { jp: "つまり 、 {明日|あした} は {来|こ}られない と いう こと です ね 。", en: "So you mean you can't come tomorrow?" },
    ],
    practice: [
      { q: "{山田|やまだ} さん から {電話|でんわ} が あって 、 {今日|きょう} は {休|やす}む と ___ です 。", opts: ["のこと", "いう", "ばかり"], a: 0, en: "Ms. Yamada called to say she's taking today off." },
      { q: "{新聞|しんぶん} に よる と 、 {来年|らいねん} {税金|ぜいきん} が {上|あ}がる と いう ___ だ 。", opts: ["こと", "まま", "ほど"], a: 0, en: "According to the paper, taxes are going up next year." },
    ],
  },
  {
    id: "n3-tte",
    unit: "Looks & hearsay",
    title: "〜って",
    meaning: "Casual quotes, \"called\", topic",
    pattern: ["[plain form] って (= と言っていた)", "[A] って [B] (= という)", "[noun] って (= は)"],
    notes: [
      "In casual speech って replaces と言っていた when you pass on what someone said: 田中さん、今日来ないって.",
      "It also replaces という (called): さくらっていう店. And it can mark the topic in place of は when you're asking about or commenting on something: 日本語って難しいね.",
    ],
    examples: [
      { jp: "{田中|たなか} さん 、 {今日|きょう} {来|こ}ない って 。", en: "Tanaka says she's not coming today." },
      { jp: "さくら って いう {店|みせ} 、 {知|し}って る ？", en: "Do you know a place called Sakura?" },
      { jp: "{日本語|にほんご} って 、 {本当|ほんとう} に {難|むずか}しい ね 。", en: "Japanese is really hard, isn't it?" },
    ],
    practice: [
      { q: "{明日|あした} の {授業|じゅぎょう} 、 {休|やす}み だ ___ 。", opts: ["って", "ほど", "ばかり"], a: 0, en: "They said tomorrow's class is cancelled." },
      { q: "{鈴木|すずき} さん ___ 、 どんな {人|ひと} ？", opts: ["って", "ばかり", "ほど"], a: 0, en: "What's Suzuki like?" },
    ],
  },

  /* ---------- Topics & viewpoints ---------- */
  {
    id: "n3-ni-tsuite",
    unit: "Topics & viewpoints",
    title: "〜について・〜に関して",
    meaning: "About / regarding",
    pattern: ["[noun] について", "[noun] に関して (formal)", "[noun] についての / に関する [noun]"],
    notes: [
      "について says what something is about: 日本の文化について調べています.",
      "に関して means the same and is more formal, common at work and in writing.",
      "Before a noun: についての本, に関する質問.",
    ],
    examples: [
      { jp: "{日本|にほん} の {文化|ぶんか} に ついて {調|しら}べて います 。", en: "I'm researching Japanese culture." },
      { jp: "この {件|けん} に {関|かん}して 、 {質問|しつもん} が あります 。", en: "I have a question about this matter." },
      { jp: "{環境|かんきょう} に {関|かん}する {本|ほん} を {読|よ}んだ 。", en: "I read a book about the environment." },
    ],
    practice: [
      { q: "{将来|しょうらい} に ___ {両親|りょうしん} と {話|はな}した 。", opts: ["ついて", "とって", "よって"], a: 0, en: "I talked with my parents about the future." },
      { q: "{旅行|りょこう} に ___ {情報|じょうほう} を {集|あつ}めて いる 。", opts: ["かんする", "とって", "よって"], a: 0, en: "I'm gathering information about the trip.", why: "Before a noun (情報), use に関する." },
    ],
  },
  {
    id: "n3-ni-totte",
    unit: "Topics & viewpoints",
    title: "〜にとって",
    meaning: "For (someone), from …'s point of view",
    pattern: ["[person / group] にとって 、 [judgment]", "[noun] にとっての [noun]"],
    notes: [
      "にとって gives the point of view a judgment is made from: 私にとって、家族が一番大切です.",
      "It goes with words like 大切, 大変, 難しい and いい. For doing something for someone's benefit, use のために instead.",
    ],
    examples: [
      { jp: "{私|わたし} に とって 、 {家族|かぞく} が {一番|いちばん} {大切|たいせつ} です 。", en: "For me, family is the most important thing." },
      { jp: "{子供|こども} に とって 、 この {本|ほん} は {難|むずか}し すぎる 。", en: "This book is too hard for children." },
      { jp: "{留学生|りゅうがくせい} に とって 、 {日本|にほん} の {夏|なつ} は {大変|たいへん} だ 。", en: "Summers in Japan are tough for international students." },
    ],
    practice: [
      { q: "この {写真|しゃしん} は {私|わたし} に ___ {宝物|たからもの} です 。", opts: ["とって", "ついて", "よって"], a: 0, en: "This photo is a treasure to me." },
      { q: "{健康|けんこう} は {誰|だれ} に ___ も {大切|たいせつ} だ 。", opts: ["とって", "ついて", "よって"], a: 0, en: "Health matters to everyone." },
    ],
  },
  {
    id: "n3-to-shite",
    unit: "Topics & viewpoints",
    title: "〜として",
    meaning: "As (a role or status)",
    pattern: ["[noun] として", "[noun] としての [noun]", "[person] としては"],
    notes: [
      "として gives the role, position or capacity: 留学生として日本に来ました.",
      "Before a noun: 親としての責任 (responsibility as a parent).",
      "としては means \"for (my) part, as far as … goes\": 私としては、反対です.",
    ],
    examples: [
      { jp: "{留学生|りゅうがくせい} と して 、 {日本|にほん} に {来|き}ました 。", en: "I came to Japan as an exchange student." },
      { jp: "{彼|かれ} は {医者|いしゃ} と して {働|はたら}いて います 。", en: "He works as a doctor." },
      { jp: "{親|おや} と して の {責任|せきにん} が ある 。", en: "I have my responsibilities as a parent." },
    ],
    practice: [
      { q: "{趣味|しゅみ} ___ 、 {写真|しゃしん} を {撮|と}って います 。", opts: ["として", "にとって", "について"], a: 0, en: "I take photos as a hobby." },
      { q: "{私|わたし} と して ___ 、 その {案|あん} に {反対|はんたい} です 。", opts: ["は", "を", "に"], a: 0, en: "Personally, I'm against that plan." },
    ],
  },
  {
    id: "n3-to-wa",
    unit: "Topics & viewpoints",
    title: "〜とは・〜というのは",
    meaning: "… means / what … is",
    pattern: ["[word] とは 〜 (という意味) だ", "[word] というのは 〜 ことだ"],
    notes: [
      "とは and というのは introduce a word or idea you're explaining: 留守とは、家にいないことだ.",
      "というのは is more conversational. In casual speech it shrinks to って.",
    ],
    examples: [
      { jp: "{留守|るす} と は 、 {家|いえ} に いない こと です 。", en: "留守 means not being at home." },
      { jp: "スマホ と いう の は 、 スマートフォン の こと です 。", en: "\"Sumaho\" means smartphone." },
      { jp: "{友達|ともだち} と いう の は 、 {困|こま}った とき に {助|たす}けて くれる {人|ひと} だ 。", en: "A friend is someone who helps you when you're in trouble." },
    ],
    practice: [
      { q: "{国際|こくさい} {電話|でんわ} と いう ___ は 、 {外国|がいこく} へ かける {電話|でんわ} の こと です 。", opts: ["の", "まで", "ほど"], a: 0, en: "An international call is a call to another country." },
      { q: "{親友|しんゆう} ___ は 、 {一番|いちばん} {仲|なか} の いい {友達|ともだち} の こと だ 。", opts: ["と", "に", "で"], a: 0, en: "親友 means your closest friend." },
    ],
  },

  /* ---------- Should & decisions ---------- */
  {
    id: "n3-beki",
    unit: "Should & decisions",
    title: "〜べきだ",
    meaning: "Should / ought to",
    pattern: ["[dictionary form] べきだ", "[dictionary form] べきではない", "する → するべき / すべき"],
    notes: [
      "べきだ says what's right or proper, as a strong opinion: 約束は守るべきだ.",
      "べきではない is \"shouldn't\". べきだった is regret: もっと早く言うべきだった.",
      "It can sound pushy as advice to one person; ほうがいい is softer.",
    ],
    examples: [
      { jp: "{約束|やくそく} は {守|まも}る べき だ 。", en: "You should keep your promises." },
      { jp: "{人|ひと} の {悪口|わるぐち} を {言|い}う べき で は ない 。", en: "You shouldn't speak ill of others." },
      { jp: "もっと {早|はや}く {言|い}う べき だった 。", en: "I should have said so sooner." },
    ],
    practice: [
      { q: "{学生|がくせい} は もっと {勉強|べんきょう} ___ べき だ 。", opts: ["する", "して", "した"], a: 0, en: "Students should study more." },
      { q: "{危|あぶ}ない ところ に は {行|い}く ___ で は ない 。", opts: ["べき", "はず", "まま"], a: 0, en: "You shouldn't go to dangerous places." },
    ],
  },
  {
    id: "n3-koto-ni-suru",
    unit: "Should & decisions",
    title: "〜ことにする・〜ことになる",
    meaning: "Decide to / it's been decided",
    pattern: ["[dictionary / ない-form] ことにする", "[dictionary / ない-form] ことになる", "ことにしている・ことになっている"],
    notes: [
      "ことにする is your own decision: 来年、日本へ留学することにしました.",
      "ことになる is decided by others or by circumstances: 来月、大阪に転勤することになりました.",
      "ことにしている is a personal rule (毎朝走ることにしている); ことになっている is an official one (ここでは靴を脱ぐことになっている).",
    ],
    examples: [
      { jp: "{来年|らいねん} 、 {日本|にほん} へ {留学|りゅうがく} する こと に しました 。", en: "I've decided to study in Japan next year." },
      { jp: "{来月|らいげつ} から {大阪|おおさか} に {転勤|てんきん} する こと に なりました 。", en: "I'm being transferred to Osaka from next month." },
      { jp: "{健康|けんこう} の ため に 、 {毎朝|まいあさ} {走|はし}る こと に して います 。", en: "I make a point of running every morning for my health." },
    ],
    practice: [
      { q: "{体|からだ} に {悪|わる}い から 、 もう タバコ は {吸|す}わない こと に ___ 。", opts: ["した", "あった", "いた"], a: 0, en: "It's bad for me, so I've decided to quit smoking." },
      { q: "{会議|かいぎ} は {金曜日|きんようび} に {行|おこな}う こと に ___ 。", opts: ["なりました", "ありました", "いました"], a: 0, en: "It's been decided that the meeting will be on Friday." },
    ],
  },
  {
    id: "n3-koto-wa-nai",
    unit: "Should & decisions",
    title: "〜ことはない",
    meaning: "There's no need to …",
    pattern: ["[dictionary form] ことはない"],
    notes: [
      "ことはない tells someone not to bother or worry: 心配することはないよ.",
      "It's like なくてもいい, but warmer and more reassuring.",
    ],
    examples: [
      { jp: "そんな に {心配|しんぱい} する こと は ない よ 。", en: "There's no need to worry so much." },
      { jp: "{電話|でんわ} で {聞|き}けば いい 。 わざわざ {行|い}く こと は ない 。", en: "Just ask over the phone. There's no need to go all that way." },
      { jp: "{君|きみ} が {謝|あやま}る こと は ない 。", en: "You don't need to apologize." },
    ],
    practice: [
      { q: "{簡単|かんたん} な {試験|しけん} だ から 、 {緊張|きんちょう} する ___ は ない 。", opts: ["こと", "まま", "ほど"], a: 0, en: "It's an easy test, so there's no need to be nervous." },
      { q: "まだ {時間|じかん} が ある から 、 {急|いそ}ぐ ___ は ない よ 。", opts: ["こと", "ため", "まま"], a: 0, en: "We still have time, so there's no need to rush." },
    ],
  },
  {
    id: "n3-ba-yokatta",
    unit: "Should & decisions",
    title: "〜ばよかった",
    meaning: "I wish I had …",
    pattern: ["[ば-form] よかった", "[ない-form] なければよかった"],
    notes: [
      "ばよかった is regret about the past: もっと勉強すればよかった (I should have studied more).",
      "なければよかった is \"I wish I hadn't\": あんなこと、言わなければよかった.",
      "たらよかった means the same and is more casual. のに at the end adds frustration: 来ればよかったのに.",
    ],
    examples: [
      { jp: "もっと {勉強|べんきょう} すれば よかった 。", en: "I wish I'd studied more." },
      { jp: "あんな こと 、 {言|い}わなければ よかった 。", en: "I wish I hadn't said that." },
      { jp: "{楽|たの}しかった よ 。 {君|きみ} も {来|く}れば よかった のに 。", en: "It was fun. You should have come too." },
    ],
    practice: [
      { q: "{雨|あめ} だ 。 {傘|かさ} を {持|も}って くれば ___ 。", opts: ["よかった", "いい", "よくない"], a: 0, en: "It's raining. I should have brought an umbrella." },
      { q: "こんな に {高|たか}い なら 、 {買|か}わ___ よかった 。", opts: ["なければ", "なくて", "ないで"], a: 0, en: "If it's this expensive, I wish I hadn't bought it." },
    ],
  },

  /* ---------- Wishes & requests ---------- */
  {
    id: "n3-te-hoshii",
    unit: "Wishes & requests",
    title: "〜てほしい・〜てもらいたい",
    meaning: "I want (someone) to …",
    pattern: ["[person] に [て-form] ほしい", "[person] に [て-form] もらいたい", "[ない-form] ないでほしい"],
    notes: [
      "たい is for what you want to do yourself. てほしい is for what you want someone else to do: 母に早く元気になってほしい.",
      "The person goes with に. ないでほしい is \"I don't want (you) to\": 行かないでほしい.",
      "てもらいたい is a little more polite; ていただきたい is very polite.",
    ],
    examples: [
      { jp: "{母|はは} に {早|はや}く {元気|げんき} に なって ほしい 。", en: "I want my mother to get well soon." },
      { jp: "この こと は {誰|だれ} に も {言|い}わないで ほしい 。", en: "I don't want you to tell anyone about this." },
      { jp: "{部長|ぶちょう} に {資料|しりょう} を {見|み}て もらいたい ん です が 。", en: "I'd like the manager to look over the documents." },
    ],
    practice: [
      { q: "{子供|こども} に は {自由|じゆう} に {生|い}きて ___ 。", opts: ["ほしい", "たい", "あげたい"], a: 0, en: "I want my children to live freely." },
      { q: "{明日|あした} は {遅|おく}れ___ ほしい 。", opts: ["ないで", "なくて", "なければ"], a: 0, en: "I don't want you to be late tomorrow." },
    ],
  },
  {
    id: "n3-you-ni-iu",
    unit: "Wishes & requests",
    title: "〜ように言う・〜ように頼む",
    meaning: "Tell / ask someone to …",
    pattern: ["[person] に [dictionary / ない-form] ように 言う", "ように 頼む / 注意する / 伝える"],
    notes: [
      "ように + a verb of saying reports a request or order without quoting it word for word: 先生は学生に、宿題を出すように言った.",
      "With ない: 遅れないように言う (tell someone not to be late).",
      "A sentence ending in ように (ください) is a polite wish or reminder: 忘れ物をしないように.",
    ],
    examples: [
      { jp: "{先生|せんせい} は {学生|がくせい} に {宿題|しゅくだい} を {出|だ}す ように {言|い}った 。", en: "The teacher told the students to hand in their homework." },
      { jp: "{医者|いしゃ} に お{酒|さけ} を {飲|の}まない ように {言|い}われた 。", en: "The doctor told me not to drink." },
      { jp: "{母|はは} に {早|はや}く {帰|かえ}る ように {頼|たの}まれた 。", en: "My mother asked me to come home early." },
    ],
    practice: [
      { q: "{部長|ぶちょう} に {明日|あした} {早|はや}く {来|く}る ___ {言|い}われた 。", opts: ["ように", "ために", "ばかり"], a: 0, en: "The manager told me to come in early tomorrow." },
      { q: "{友達|ともだち} に {遅|おく}れ___ ように {伝|つた}えて ください 。", opts: ["ない", "なくて", "なかった"], a: 0, en: "Please tell your friend not to be late." },
    ],
  },
  {
    id: "n3-you-to-suru",
    unit: "Wishes & requests",
    title: "〜ようとする",
    meaning: "Try to / be about to",
    pattern: ["[volitional] とする", "[volitional] としたら 、 [interruption]", "[volitional] としない"],
    notes: [
      "Volitional + とする means trying to do something: 思い出そうとしたが、名前が出てこなかった.",
      "It also means \"just about to\": 出かけようとしたら、電話が鳴った.",
      "ようとしない is \"won't (even try to)\": 子供が野菜を食べようとしない.",
    ],
    examples: [
      { jp: "{思|おも}い{出|だ}そう と した が 、 {名前|なまえ} が {出|で}て こなかった 。", en: "I tried to remember, but the name wouldn't come." },
      { jp: "{出|で}かけよう と したら 、 {電話|でんわ} が {鳴|な}った 。", en: "Just as I was about to go out, the phone rang." },
      { jp: "{子供|こども} が {野菜|やさい} を {食|た}べよう と しない 。", en: "My kid won't eat vegetables." },
    ],
    practice: [
      { q: "{寝|ね}よう と ___ とき 、 {地震|じしん} が あった 。", opts: ["した", "いた", "なった"], a: 0, en: "Just as I was going to sleep, there was an earthquake." },
      { q: "{彼|かれ} は {何|なに} を {聞|き}いて も {答|こた}え___ と しない 。", opts: ["よう", "たい", "る"], a: 0, en: "Whatever you ask him, he won't answer." },
    ],
  },

  /* ---------- Passive & causative ---------- */
  {
    id: "n3-sasete-kudasai",
    unit: "Passive & causative",
    title: "〜させてください・〜させてもらう",
    meaning: "Let me … / please allow me to …",
    pattern: ["[causative て-form] ください", "[causative て-form] もらう / いただく"],
    notes: [
      "The causative + ください asks permission to do something yourself: 私にやらせてください (let me do it).",
      "させてもらう / させていただく is \"I'll be (humbly) allowed to\", very common in polite speech: 今日は早く帰らせていただきます.",
      "Causative forms: う-verbs あ-sound + せる (行かせる), る-verbs させる (食べさせる), する → させる, 来る → 来させる.",
    ],
    examples: [
      { jp: "その {仕事|しごと} 、 {私|わたし} に やらせて ください 。", en: "Please let me do that job." },
      { jp: "{少|すこ}し {考|かんが}えさせて ください 。", en: "Please give me a little time to think." },
      { jp: "{今日|きょう} は {早|はや}く {帰|かえ}らせて いただきます 。", en: "If you'll allow me, I'll be leaving early today." },
    ],
    practice: [
      { q: "{写真|しゃしん} を {撮|と}ら___ ください 。", opts: ["せて", "れて", "って"], a: 0, en: "Please let me take a photo." },
      { q: "{次|つぎ} の {会議|かいぎ} で {私|わたし} に {発表|はっぴょう} ___ いただけません か 。", opts: ["させて", "されて", "しれて"], a: 0, en: "Could you let me present at the next meeting?" },
    ],
  },
  {
    id: "n3-saserareru",
    unit: "Passive & causative",
    title: "〜させられる (causative-passive)",
    meaning: "Be made to …",
    pattern: ["[る-verb] させられる (食べさせられる)", "[う-verb] あ-sound + せられる / される (行かせられる・行かされる)", "する → させられる, 来る → 来させられる"],
    notes: [
      "The causative-passive says you were made to do something you didn't want to: 子供の頃、野菜を食べさせられた.",
      "The person who made you goes with に: 母に部屋を掃除させられた.",
      "For う-verbs, the short form (行かされる, 待たされる) is common in speech. Verbs ending in す only use the long form: 話させられる.",
    ],
    examples: [
      { jp: "{子供|こども} の {頃|ころ} 、 {母|はは} に {野菜|やさい} を {食|た}べさせられた 。", en: "As a kid, my mother made me eat vegetables." },
      { jp: "{駅|えき} で 30{分|ぷん} も {待|ま}たされた 。", en: "I was kept waiting at the station for a whole 30 minutes." },
      { jp: "{部長|ぶちょう} に {会議|かいぎ} で {話|はな}させられた 。", en: "The manager made me speak at the meeting." },
    ],
    practice: [
      { q: "{先生|せんせい} に {作文|さくぶん} を {書|か}き{直|なお}さ___ 。", opts: ["せられた", "れた", "せた"], a: 0, en: "The teacher made me rewrite my essay." },
      { q: "{毎日|まいにち} {部屋|へや} の {掃除|そうじ} を ___ 。", opts: ["させられる", "される", "させる"], a: 0, en: "I'm made to clean my room every day." },
    ],
  },
  {
    id: "n3-meiwaku-ukemi",
    unit: "Passive & causative",
    title: "〜に〜られる (suffering passive)",
    meaning: "Something happens to you (and bothers you)",
    pattern: ["[person / thing] に [passive]", "[person] に [your thing] を [passive]"],
    notes: [
      "Japanese uses the passive for things that happen to you and bother you, even with verbs like 降る or 泣く: 雨に降られた (I got rained on).",
      "Something of yours that was affected takes を: 電車で足を踏まれた (someone stepped on my foot).",
      "In English it's usually active: 隣の人にたばこを吸われた (the person next to me smoked, and it bothered me).",
    ],
    examples: [
      { jp: "{帰|かえ}り に {雨|あめ} に {降|ふ}られた 。", en: "I got caught in the rain on the way home." },
      { jp: "{電車|でんしゃ} で {足|あし} を {踏|ふ}まれた 。", en: "Someone stepped on my foot on the train." },
      { jp: "{夜中|よなか} に {赤|あか}ちゃん に {泣|な}かれて 、 {眠|ねむ}れなかった 。", en: "The baby cried in the night and I couldn't sleep." },
    ],
    practice: [
      { q: "{弟|おとうと} に ケーキ を {食|た}べ___ 。", opts: ["られた", "させた", "させられた"], a: 0, en: "My little brother ate my cake (and I'm annoyed)." },
      { q: "{電車|でんしゃ} の {中|なか} で {財布|さいふ} を ___ 。", opts: ["ぬすまれた", "ぬすんだ", "ぬすませた"], a: 0, en: "My wallet was stolen on the train." },
    ],
  },

  /* ---------- Emphasis ---------- */
  {
    id: "n3-sae",
    unit: "Emphasis",
    title: "〜さえ・〜さえ〜ば",
    meaning: "Even … / as long as …",
    pattern: ["[noun] さえ", "[noun] さえ [ば-form]", "[verb stem] さえ すれば"],
    notes: [
      "さえ means \"even\", for an extreme case: 忙しくて、水を飲む時間さえなかった.",
      "さえ … ば means \"as long as, if only\": 時間さえあれば、もっと旅行したい.",
      "With verbs: stem + さえすれば (薬を飲みさえすれば、治ります).",
    ],
    examples: [
      { jp: "{忙|いそが}しくて 、 {水|みず} を {飲|の}む {時間|じかん} さえ なかった 。", en: "I was so busy I didn't even have time for a drink of water." },
      { jp: "{時間|じかん} さえ あれば 、 もっと {旅行|りょこう} したい 。", en: "If only I had the time, I'd travel more." },
      { jp: "この {薬|くすり} を {飲|の}み さえ すれば 、 すぐ {治|なお}ります 。", en: "As long as you take this medicine, you'll get better quickly." },
    ],
    practice: [
      { q: "{彼|かれ} は {自分|じぶん} の {名前|なまえ} ___ {書|か}けない 。", opts: ["さえ", "こそ", "ほど"], a: 0, en: "He can't even write his own name." },
      { q: "{天気|てんき} さえ ___ 、 {明日|あした} は {山|やま} に {登|のぼ}ります 。", opts: ["よければ", "よくて", "よいと"], a: 0, en: "As long as the weather's good, we'll climb the mountain tomorrow." },
    ],
  },
  {
    id: "n3-koso",
    unit: "Emphasis",
    title: "〜こそ",
    meaning: "Precisely / this (time) for sure",
    pattern: ["[noun] こそ", "[plain form] からこそ"],
    notes: [
      "こそ puts strong focus on one thing: 今年こそ、試験に合格したい (this year for sure).",
      "In replies it turns a thank-you or greeting around: こちらこそ (no, thank you; likewise).",
      "からこそ means \"precisely because\": 好きだからこそ、厳しく言うんです.",
    ],
    examples: [
      { jp: "{今年|ことし} こそ 、 {試験|しけん} に {合格|ごうかく} したい 。", en: "This year I'm going to pass the exam for sure." },
      { jp: "こちら こそ 、 よろしく お{願|ねが}い します 。", en: "Likewise, it's a pleasure to meet you." },
      { jp: "{君|きみ} の こと が {心配|しんぱい} だ から こそ 、 {言|い}って いる ん だ 。", en: "I'm saying this precisely because I'm worried about you." },
    ],
    practice: [
      { q: "{今度|こんど} ___ {負|ま}けない ぞ 。", opts: ["こそ", "さえ", "ほど"], a: 0, en: "This time I won't lose, for sure." },
      { q: "{大変|たいへん} な {時|とき} だ から ___ 、 {笑顔|えがお} が {大切|たいせつ} だ 。", opts: ["こそ", "さえ", "ばかり"], a: 0, en: "It's precisely in hard times that a smile matters." },
    ],
  },
  {
    id: "n3-nanka",
    unit: "Emphasis",
    title: "〜なんか・〜なんて",
    meaning: "Things like … (casual, dismissive)",
    pattern: ["[noun] なんか / なんて", "[plain form] なんて"],
    notes: [
      "なんか is a casual など, for giving examples: 飲み物はジュースなんかどう？",
      "It also plays something down, often yourself: 私なんか、まだまだです.",
      "なんて adds surprise or disbelief: 彼が結婚するなんて、信じられない.",
    ],
    examples: [
      { jp: "{飲|の}み{物|もの} は ジュース なんか どう ？", en: "How about something like juice to drink?" },
      { jp: "{私|わたし} なんか 、 まだまだ です 。", en: "Oh, I'm nowhere near that good." },
      { jp: "{彼|かれ} が {結婚|けっこん} する なんて 、 {信|しん}じられない 。", en: "I can't believe he's getting married." },
    ],
    practice: [
      { q: "{宿題|しゅくだい} を {忘|わす}れる ___ 、 {君|きみ} らしく ない ね 。", opts: ["なんて", "こそ", "さえ"], a: 0, en: "Forgetting your homework? That's not like you." },
      { q: "お{化|ば}け ___ {怖|こわ}く ない よ 。", opts: ["なんか", "こそ", "ほど"], a: 0, en: "I'm not scared of ghosts or anything." },
    ],
  },

  /* ---------- Certainty & tendencies ---------- */
  {
    id: "n3-ni-chigainai",
    unit: "Certainty & tendencies",
    title: "〜に違いない",
    meaning: "Must be … / no doubt",
    pattern: ["[plain form] に違いない", "[な-adj / noun] に違いない (no だ)"],
    notes: [
      "に違いない is a confident guess, \"I'm sure that …\": 電気が消えている。もう寝たに違いない.",
      "な-adjectives and nouns attach directly: 本当に違いない, 犯人に違いない.",
      "It's a little formal or written. In speech, きっと〜と思う or はずだ is more common.",
    ],
    examples: [
      { jp: "{電気|でんき} が {消|き}えて いる 。 もう {寝|ね}た に {違|ちが}いない 。", en: "The lights are off. They must have gone to bed already." },
      { jp: "あの {人|ひと} が {犯人|はんにん} に {違|ちが}いない 。", en: "That person must be the culprit." },
      { jp: "こんな に {練習|れんしゅう} した ん だ から 、 きっと {勝|か}てる に {違|ちが}いない 。", en: "After all this practice, we're sure to win." },
    ],
    practice: [
      { q: "{彼女|かのじょ} は {笑|わら}って いる 。 いい こと が あった ___ 。", opts: ["にちがいない", "わけがない", "ことはない"], a: 0, en: "She's smiling. Something good must have happened." },
      { q: "この {字|じ} は {田中|たなか} さん の {字|じ} に ___ 。", opts: ["ちがいない", "ちがう", "ちがった"], a: 0, en: "This handwriting must be Tanaka's." },
    ],
  },
  {
    id: "n3-hazu-ga-nai",
    unit: "Certainty & tendencies",
    title: "〜はずがない",
    meaning: "Can't possibly …",
    pattern: ["[plain form] はずがない", "[な-adj] な / [noun] の はずがない"],
    notes: [
      "はずがない is strong disbelief based on what you know: 彼は今アメリカにいる。ここにいるはずがない.",
      "わけがない means almost the same. はずではなかった is \"it wasn't supposed to (go like this)\": こんなはずではなかった.",
    ],
    examples: [
      { jp: "{彼|かれ} は {今|いま} アメリカ に いる 。 ここ に いる はず が ない 。", en: "He's in America right now. He can't possibly be here." },
      { jp: "あんな に {優|やさ}しい {人|ひと} が そんな こと を する はず が ない 。", en: "Someone that kind would never do something like that." },
      { jp: "こんな はず で は なかった 。", en: "This isn't how it was supposed to go." },
    ],
    practice: [
      { q: "{鍵|かぎ} を かけた から 、 {窓|まど} が {開|あ}いて いる ___ が ない 。", opts: ["はず", "ところ", "まま"], a: 0, en: "I locked up, so the window can't possibly be open." },
      { q: "{毎日|まいにち} {練習|れんしゅう} して いる {彼|かれ} が {下手|へた} な はず ___ 。", opts: ["がない", "がある", "だった"], a: 0, en: "He practices every day — there's no way he's bad at it." },
    ],
  },
  {
    id: "n3-mama",
    unit: "Certainty & tendencies",
    title: "〜まま",
    meaning: "As it is / leaving … unchanged",
    pattern: ["[た-form] まま", "[noun] の まま", "[い-adj] まま・[な-adj] な まま"],
    notes: [
      "まま says a state stays the same while something else happens: 電気をつけたまま寝てしまった.",
      "Noun + のまま: このまま (like this, as is), 昔のまま (just as it was).",
      "It often hints the state should have changed: 靴を履いたまま入らないでください.",
    ],
    examples: [
      { jp: "{電気|でんき} を つけた まま 、 {寝|ね}て しまった 。", en: "I fell asleep with the light on." },
      { jp: "{靴|くつ} を {履|は}いた まま 、 {入|はい}らないで ください 。", en: "Please don't come in with your shoes on." },
      { jp: "この {町|まち} は {昔|むかし} の まま だ 。", en: "This town is just the way it used to be." },
    ],
    practice: [
      { q: "{窓|まど} を {開|あ}けた ___ 、 {出|で}かけて しまった 。", opts: ["まま", "ばかり", "とたん"], a: 0, en: "I went out and left the window open." },
      { q: "{野菜|やさい} は {生|なま} ___ まま {食|た}べる の が {好|す}き です 。", opts: ["の", "な", "に"], a: 0, en: "I like eating vegetables raw." },
    ],
  },
  {
    id: "n3-gachi",
    unit: "Certainty & tendencies",
    title: "〜がち",
    meaning: "Tend to / prone to",
    pattern: ["[verb stem] がち", "[noun] がち", "がちな [noun]"],
    notes: [
      "がち is for a tendency, usually an unwelcome one: 冬は風邪をひきがちだ.",
      "Common ones: 遅れがち (often late), 忘れがち (forgetful), 病気がち (sickly), 曇りがち (often cloudy).",
      "Before a noun it takes な: ありがちな間違い (a common mistake).",
    ],
    examples: [
      { jp: "{冬|ふゆ} は {風邪|かぜ} を ひき がち だ 。", en: "I tend to catch colds in winter." },
      { jp: "{最近|さいきん} 、 {雨|あめ} が {降|ふ}り がち です ね 。", en: "It's been rainy a lot lately." },
      { jp: "{子供|こども} の {頃|ころ} は {病気|びょうき} がち だった 。", en: "I was sickly as a child." },
    ],
    practice: [
      { q: "{忙|いそが}しい と 、 {食事|しょくじ} が {不規則|ふきそく} に なり___ 。", opts: ["がちだ", "っぽい", "ばかりだ"], a: 0, en: "When I'm busy, my meals tend to get irregular." },
      { q: "{彼|かれ} は {約束|やくそく} に {遅|おく}れ___ だ 。", opts: ["がち", "っぽい", "らしい"], a: 0, en: "He's often late for appointments." },
    ],
  },
  {
    id: "n3-koto-ga-aru",
    unit: "Certainty & tendencies",
    title: "〜ことがある (sometimes)",
    meaning: "Sometimes …",
    pattern: ["[dictionary / ない-form] ことがある"],
    notes: [
      "After the dictionary form, ことがある means \"sometimes\", for things that happen now and then: 朝ご飯を食べないことがある.",
      "Don't mix it up with たことがある from N4, which is about past experience.",
      "こともある softens it: \"it can also happen that …\".",
    ],
    examples: [
      { jp: "{忙|いそが}しい {時|とき} は 、 {朝|あさ}ご{飯|はん} を {食|た}べない こと が ある 。", en: "When I'm busy, I sometimes skip breakfast." },
      { jp: "この {電車|でんしゃ} は {雪|ゆき} で {止|と}まる こと が ある 。", en: "This train sometimes stops because of snow." },
      { jp: "{日本人|にほんじん} で も 、 {漢字|かんじ} を {間違|まちが}える こと が ある 。", en: "Even Japanese people sometimes get kanji wrong." },
    ],
    practice: [
      { q: "{父|ちち} は {仕事|しごと} で {帰|かえ}り が {遅|おそ}く なる ___ が ある 。", opts: ["こと", "もの", "はず"], a: 0, en: "My father sometimes gets home late because of work." },
      { q: "{私|わたし} は {時々|ときどき} 、 {夜|よる} {眠|ねむ}れ___ こと が ある 。", opts: ["ない", "なかった", "なくて"], a: 0, en: "I sometimes can't sleep at night." },
    ],
  },
];

if (typeof registerLevel === "function") registerLevel("N3", { grammar: GRAMMAR_N3 });
