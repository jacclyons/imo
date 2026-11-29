/* JLPT N1 grammar lessons. Same format and sentence markup as grammar-n5.js,
 * plus `unit`, which groups lessons on the list page (like grammar-n4.js).
 * Written for imo; not yet reviewed by a native speaker.
 *
 * Loaded on demand by levels.js. Exposes globals: GRAMMAR_N1.
 * tools/check_grammar.js validates the markup.
 */

const GRAMMAR_N1 = [
  /* ---------- Time & sequence ---------- */
  {
    id: "n1-ya-inaya",
    unit: "Time & sequence",
    title: "〜や否や",
    meaning: "As soon as …, the instant …",
    pattern: ["[dictionary form] や否や", "[dictionary form] や"],
    notes: [
      "The second event follows the first instantly, often as a reaction: ベルが鳴るや否や、生徒たちは教室を飛び出した.",
      "It's written style and describes what happened, so the second half isn't a request or a plan.",
    ],
    examples: [
      { jp: "ベル が {鳴|な}る や {否|いな}や 、 {生徒|せいと} たち は {教室|きょうしつ} を {飛|と}び{出|だ}した 。", en: "The instant the bell rang, the students dashed out of the classroom." },
      { jp: "{新製品|しんせいひん} は {発売|はつばい} される や {否|いな}や 、 {売|う}り{切|き}れた 。", en: "The new product sold out the moment it was released." },
      { jp: "{彼|かれ} は {家|いえ} に {着|つ}く や {否|いな}や 、 ベッド に {倒|たお}れ{込|こ}んだ 。", en: "The moment he got home, he collapsed onto the bed." },
    ],
    practice: [
      { q: "{彼女|かのじょ} は {手紙|てがみ} を {読|よ}む や ___ 、 {泣|な}き{出|だ}した 。", opts: ["いなや", "ながら", "すえに"], a: 0, en: "The moment she read the letter, she burst into tears." },
      { q: "{店|みせ} の ドア が {開|ひら}く ___ {否|いな}や 、 {客|きゃく} が {押|お}し{寄|よ}せた 。", opts: ["や", "か", "と"], a: 0, en: "The instant the shop doors opened, customers poured in." },
    ],
  },
  {
    id: "n1-nari",
    unit: "Time & sequence",
    title: "〜なり",
    meaning: "As soon as … (and then, unexpectedly)",
    pattern: ["[dictionary form] なり 、 [unexpected action]"],
    notes: [
      "Someone does A and immediately does something surprising: 彼は部屋に入るなり、大声で笑い出した.",
      "Both halves have the same subject, usually someone else; you don't use it about yourself.",
    ],
    examples: [
      { jp: "{彼|かれ} は {部屋|へや} に {入|はい}る なり 、 {大声|おおごえ} で {笑|わら}い{出|だ}した 。", en: "As soon as he came into the room, he burst out laughing." },
      { jp: "{母|はは} は {電話|でんわ} を {切|き}る なり 、 {家|いえ} を {飛|と}び{出|だ}して いった 。", en: "The moment she hung up, my mother rushed out of the house." },
      { jp: "{彼女|かのじょ} は {私|わたし} の {顔|かお} を {見|み}る なり 、 {泣|な}き{出|だ}した 。", en: "She took one look at my face and burst into tears." },
    ],
    practice: [
      { q: "{父|ちち} は {帰|かえ}って くる ___ 、 {何|なに} も {言|い}わず に {寝|ね}て しまった 。", opts: ["なり", "ながら", "ついでに"], a: 0, en: "As soon as my father got home, he went straight to bed without a word." },
      { q: "{彼|かれ} は ビール を {一口|ひとくち} {飲|の}む ___ 、 {顔|かお} を しかめた 。", opts: ["なり", "まま", "すえ"], a: 0, en: "He took one sip of the beer and immediately grimaced." },
    ],
  },
  {
    id: "n1-ga-hayai-ka",
    unit: "Time & sequence",
    title: "〜が早いか",
    meaning: "No sooner … than …",
    pattern: ["[dictionary / た-form] が早いか"],
    notes: [
      "Almost the same as や否や: the second action comes at once, often quickly or greedily: 子どもたちはおやつを見るが早いか、手を伸ばした.",
      "It's written style and describes real events.",
    ],
    examples: [
      { jp: "{子|こ}ども たち は おやつ を {見|み}る が {早|はや}い か 、 {手|て} を {伸|の}ばした 。", en: "No sooner had the children seen the snacks than they reached for them." },
      { jp: "{彼|かれ} は {給料|きゅうりょう} を もらう が {早|はや}い か 、 {全部|ぜんぶ} {使|つか}って しまう 。", en: "The moment he gets paid, he spends it all." },
      { jp: "{信号|しんごう} が {青|あお} に なる が {早|はや}い か 、 {車|くるま} は {走|はし}り{出|だ}した 。", en: "The instant the light turned green, the car shot off." },
    ],
    practice: [
      { q: "{犬|いぬ} は ドア が {開|あ}く が ___ か 、 {外|そと} へ {飛|と}び{出|だ}した 。", opts: ["はやい", "おそい", "おおい"], a: 0, en: "No sooner had the door opened than the dog dashed outside." },
      { q: "{彼|かれ} は {席|せき} に {着|つ}く ___ {早|はや}い か 、 {食|た}べ{始|はじ}めた 。", opts: ["が", "と", "に"], a: 0, en: "He'd barely sat down before he started eating." },
    ],
  },
  {
    id: "n1-sobakara",
    unit: "Time & sequence",
    title: "〜そばから",
    meaning: "No sooner … than (again and again)",
    pattern: ["[dictionary / た-form] そばから"],
    notes: [
      "Something you do is undone right away, again and again: 片付けるそばから、子どもが散らかす.",
      "It describes a frustrating repeated pattern.",
    ],
    examples: [
      { jp: "{片付|かたづ}ける そば から 、 {子|こ}ども が {散|ち}らかす 。", en: "As fast as I tidy up, the kids make a mess again." },
      { jp: "{覚|おぼ}えた そば から 、 {単語|たんご} を {忘|わす}れて しまう 。", en: "I forget words almost as soon as I've learned them." },
      { jp: "{雪|ゆき} を かいた そば から 、 また {積|つ}もって いく 。", en: "As soon as we shovel the snow, it piles up again." },
    ],
    practice: [
      { q: "{洗|あら}った ___ から 、 シャツ が {汚|よご}れる 。", opts: ["そば", "あと", "まえ"], a: 0, en: "My shirts get dirty again the moment I wash them." },
      { q: "{注意|ちゅうい} した ___ 、 {同|おな}じ {間違|まちが}い を する 。", opts: ["そばから", "までに", "とおり"], a: 0, en: "No sooner do I point it out than he makes the same mistake again." },
    ],
  },
  {
    id: "n1-wo-kawakiri-ni",
    unit: "Time & sequence",
    title: "〜を皮切りに",
    meaning: "Starting with …",
    pattern: ["[noun] を皮切りに", "[noun] を皮切りとして"],
    notes: [
      "X is the first of a series of events that follow: 東京を皮切りに、全国でコンサートを開く.",
      "Used for tours, launches and chains of events.",
    ],
    examples: [
      { jp: "{東京|とうきょう} を {皮切|かわき}り に 、 {全国|ぜんこく} で コンサート を {開|ひら}く 。", en: "Starting in Tokyo, they'll hold concerts across the country." },
      { jp: "{彼|かれ} の {発言|はつげん} を {皮切|かわき}り に 、 {次々|つぎつぎ} と {意見|いけん} が {出|で}た 。", en: "Starting with his remark, opinions came one after another." },
      { jp: "この {店|みせ} を {皮切|かわき}り に 、 {海外|かいがい} に も {店|みせ} を {出|だ}す {予定|よてい} だ 。", en: "Starting with this shop, we plan to open branches overseas too." },
    ],
    practice: [
      { q: "{大阪|おおさか} ___ {皮切|かわき}り に 、 {新|あたら}しい サービス が {始|はじ}まった 。", opts: ["を", "に", "が"], a: 0, en: "The new service launched, starting with Osaka." },
      { q: "{一人|ひとり} の {告白|こくはく} を ___ に 、 {多|おお}く の {人|ひと} が {声|こえ} を {上|あ}げた 。", opts: ["かわきり", "かぎり", "めぐり"], a: 0, en: "Starting with one person's confession, many people spoke up." },
    ],
  },
  /* ---------- Cause & circumstance ---------- */
  {
    id: "n1-yue-ni",
    unit: "Cause & circumstance",
    title: "〜ゆえ(に)",
    meaning: "Because of …, due to …",
    pattern: ["[plain form / noun] ゆえ(に)", "[noun] ゆえの [noun]", "[plain form] がゆえに"],
    notes: [
      "A formal, written \"because\": 若さゆえの過ち (a mistake born of youth).",
      "Also seen as 〜がゆえに: 子どもを愛するがゆえに (precisely because I love my children).",
    ],
    examples: [
      { jp: "{若|わか}さ ゆえ の {過|あやま}ち だった 。", en: "It was a mistake born of youth." },
      { jp: "{経験|けいけん} が {浅|あさ}い ゆえ に 、 {判断|はんだん} を {誤|あやま}った 。", en: "Because of my lack of experience, I made the wrong call." },
      { jp: "{子|こ}ども を {愛|あい}する が ゆえ に 、 {厳|きび}しく して しまう 。", en: "Precisely because I love my children, I end up being strict." },
    ],
    practice: [
      { q: "{貧|まず}しさ ___ 、 {学校|がっこう} に {行|い}けない {子|こ}ども たち が いる 。", opts: ["ゆえに", "ながらに", "ごとく"], a: 0, en: "There are children who can't go to school because of poverty." },
      { q: "{愛|あい}する ___ ゆえ に 、 {別|わか}れ を {選|えら}んだ 。", opts: ["が", "を", "に"], a: 0, en: "It was because I loved her that I chose to part ways." },
    ],
  },
  {
    id: "n1-to-atte",
    unit: "Cause & circumstance",
    title: "〜とあって",
    meaning: "Because (of a special situation) …",
    pattern: ["[plain form / noun] とあって"],
    notes: [
      "A special circumstance naturally leads to a result: 連休とあって、観光地はどこも込んでいる.",
      "News style; it describes other people or society, not your own feelings.",
    ],
    examples: [
      { jp: "{連休|れんきゅう} と あって 、 {観光地|かんこうち} は どこ も {込|こ}んで いる 。", en: "It being a long weekend, tourist spots are packed everywhere." },
      { jp: "{人気|にんき} {歌手|かしゅ} が {来|く}る と あって 、 {会場|かいじょう} は {満員|まんいん} だった 。", en: "With a popular singer coming, the venue was full." },
      { jp: "{初|はじ}めて の {海外|かいがい} {旅行|りょこう} と あって 、 {娘|むすめ} は {興奮|こうふん} して いる 。", en: "It's her first trip abroad, so my daughter is excited." },
    ],
    practice: [
      { q: "{年末|ねんまつ} ___ あって 、 デパート は {買|か}い{物|もの} {客|きゃく} で いっぱい だ 。", opts: ["と", "で", "に"], a: 0, en: "It being the end of the year, the department store is packed with shoppers." },
      { q: "{無料|むりょう} の イベント と ___ 、 たくさん の {人|ひと} が {集|あつ}まった 。", opts: ["あって", "いえば", "すれば"], a: 0, en: "Since the event was free, a lot of people came." },
    ],
  },
  {
    id: "n1-ba-koso",
    unit: "Cause & circumstance",
    title: "〜ばこそ",
    meaning: "Precisely because …",
    pattern: ["[ば-form] こそ"],
    notes: [
      "A formal からこそ: the reason is stressed as the only real one: 君のことを思えばこそ、厳しく言うのだ.",
      "The sentence often ends with のだ.",
    ],
    examples: [
      { jp: "{君|きみ} の こと を {思|おも}えば こそ 、 {厳|きび}しく {言|い}う の だ 。", en: "It's precisely because I care about you that I'm being hard on you." },
      { jp: "{健康|けんこう} で あれば こそ 、 {好|す}きな {仕事|しごと} が できる 。", en: "It's only because you're healthy that you can do the work you love." },
      { jp: "{信頼|しんらい} して いれば こそ 、 {大事|だいじ} な {仕事|しごと} を {任|まか}せる の だ 。", en: "It's precisely because I trust you that I'm giving you this important job." },
    ],
    practice: [
      { q: "{家族|かぞく} の {支|ささ}え が あれば ___ 、 がんばれる の だ 。", opts: ["こそ", "さえ", "まで"], a: 0, en: "It's precisely because I have my family's support that I can keep going." },
      { q: "{期待|きたい} して いれ___ こそ 、 {厳|きび}しい こと を {言|い}う の だ 。", opts: ["ば", "ど", "て"], a: 0, en: "It's precisely because I expect a lot of you that I say harsh things." },
    ],
  },
  {
    id: "n1-temae",
    unit: "Cause & circumstance",
    title: "〜手前",
    meaning: "Out of face, (with others watching)",
    pattern: ["[plain form] 手前", "[noun] の 手前"],
    notes: [
      "Because of what you said or who's watching, you feel you must act a certain way: 行くと言った手前、今更断れない.",
      "It's about keeping face or appearances.",
    ],
    examples: [
      { jp: "{行|い}く と {言|い}った {手前|てまえ} 、 {今更|いまさら} {断|ことわ}れない 。", en: "Since I said I'd go, I can't back out now." },
      { jp: "{子|こ}ども の {手前|てまえ} 、 {夫婦|ふうふ} げんか は できない 。", en: "We can't fight in front of the kids." },
      { jp: "{自分|じぶん} から {言|い}い{出|だ}した {手前|てまえ} 、 {最後|さいご} まで やる しか ない 。", en: "Since it was my idea, I have no choice but to see it through." },
    ],
    practice: [
      { q: "{部下|ぶか} の ___ 、 {弱音|よわね} を {吐|は}く わけ に は いかない 。", opts: ["てまえ", "まえに", "あとで"], a: 0, en: "I can't very well complain in front of my staff." },
      { q: "{絶対|ぜったい} {合格|ごうかく} する と {宣言|せんげん} した ___ 、 {毎日|まいにち} {勉強|べんきょう} して いる 。", opts: ["てまえ", "とたん", "ところ"], a: 0, en: "Having announced I'd definitely pass, I'm studying every day." },
    ],
  },
  {
    id: "n1-ni-atte",
    unit: "Cause & circumstance",
    title: "〜にあって",
    meaning: "In (a situation), being in …",
    pattern: ["[noun] にあって"],
    notes: [
      "Formal: given that someone is in a certain situation or position: 不況にあって、売り上げを伸ばした.",
      "Common with times, places and positions: 現代にあって, 異国にあって, 指導者の立場にあって.",
    ],
    examples: [
      { jp: "{不況|ふきょう} に あって 、 その {会社|かいしゃ} は {売|う}り{上|あ}げ を {伸|の}ばした 。", en: "In the midst of a recession, that company increased its sales." },
      { jp: "{異国|いこく} に あって 、 {家族|かぞく} の ありがたさ を {感|かん}じた 。", en: "Living in a foreign country, I felt how precious my family is." },
      { jp: "{指導者|しどうしゃ} の {立場|たちば} に あって 、 その {発言|はつげん} は {問題|もんだい} だ 。", en: "For someone in a leadership position, that remark is a problem." },
    ],
    practice: [
      { q: "{情報|じょうほう} {社会|しゃかい} ___ あって 、 {個人|こじん} {情報|じょうほう} の {管理|かんり} は {重要|じゅうよう} だ 。", opts: ["に", "で", "と"], a: 0, en: "In an information society, managing personal data is crucial." },
      { q: "{困難|こんなん} な {状況|じょうきょう} に ___ 、 {彼|かれ} は {冷静|れいせい} だった 。", opts: ["あって", "あたって", "わたって"], a: 0, en: "Even in a difficult situation, he stayed calm." },
    ],
  },
  /* ---------- Contrast & concession ---------- */
  {
    id: "n1-mono-wo",
    unit: "Contrast & concession",
    title: "〜ものを",
    meaning: "If only …, (but) …",
    pattern: ["[plain form] ものを"],
    notes: [
      "Regret or reproach: it would have been fine if you'd done X, but you didn't: 言ってくれれば、手伝ったものを.",
      "Often with 〜ば / 〜たら in the first half.",
    ],
    examples: [
      { jp: "{言|い}って くれれば 、 {手伝|てつだ}った もの を 。", en: "If only you'd told me, I'd have helped." },
      { jp: "もう {少|すこ}し {早|はや}く {出|で}れば {間|ま}に{合|あ}った もの を 。", en: "If we'd left a little earlier, we'd have made it." },
      { jp: "{素直|すなお} に {謝|あやま}れば {許|ゆる}して もらえた もの を 、 {彼|かれ} は {言|い}い{訳|わけ} ばかり した 。", en: "If he'd just apologized honestly he'd have been forgiven, but he only made excuses." },
    ],
    practice: [
      { q: "{電話|でんわ} を くれれば {迎|むか}え に {行|い}った ___ 。", opts: ["ものを", "ものか", "ことか"], a: 0, en: "If you'd called, I'd have come to pick you up." },
      { q: "{薬|くすり} を {飲|の}めば すぐ {治|なお}る ___ を 、 {彼|かれ} は {飲|の}もう と しない 。", opts: ["もの", "こと", "はず"], a: 0, en: "Taking medicine would cure it right away, but he won't take it." },
    ],
  },
  {
    id: "n1-to-wa-ie",
    unit: "Contrast & concession",
    title: "〜とはいえ",
    meaning: "Although, even so",
    pattern: ["[plain form / noun] とはいえ"],
    notes: [
      "Admits a fact, then says the reality differs: 春とはいえ、まだ寒い.",
      "Written style; similar to 〜といっても or 〜ものの.",
    ],
    examples: [
      { jp: "{春|はる} と は いえ 、 まだ {朝晩|あさばん} は {寒|さむ}い 。", en: "It may be spring, but mornings and evenings are still cold." },
      { jp: "{冗談|じょうだん} と は いえ 、 {言|い}いすぎ だ 。", en: "It may have been a joke, but that went too far." },
      { jp: "{仕事|しごと} に {慣|な}れた と は いえ 、 まだ {失敗|しっぱい} する こと も ある 。", en: "Even though I've got used to the job, I still make mistakes sometimes." },
    ],
    practice: [
      { q: "{安|やす}い と は ___ 、 {毎日|まいにち} {外食|がいしょく} する と お{金|かね} が かかる 。", opts: ["いえ", "いって", "いうと"], a: 0, en: "Cheap as it is, eating out every day adds up." },
      { q: "{留学|りゅうがく} した ___ は いえ 、 {英語|えいご} は まだ {得意|とくい} で は ない 。", opts: ["と", "が", "に"], a: 0, en: "I may have studied abroad, but I'm still not good at English." },
    ],
  },
  {
    id: "n1-to-iedomo",
    unit: "Contrast & concession",
    title: "〜といえども",
    meaning: "Even (though) …, however …",
    pattern: ["[noun / plain form] といえども"],
    notes: [
      "A very formal \"even X\": 子どもといえども、ルールは守るべきだ.",
      "Often with いかに or たとえ: いかに専門家といえども.",
    ],
    examples: [
      { jp: "{子|こ}ども と いえども 、 ルール は {守|まも}る べき だ 。", en: "Even children should follow the rules." },
      { jp: "いかに {専門家|せんもんか} と いえども 、 {間違|まちが}える こと は ある 。", en: "However expert you are, you can still make mistakes." },
      { jp: "{一円|いちえん} と いえども 、 {無駄|むだ} に は できない 。", en: "Even a single yen shouldn't be wasted." },
    ],
    practice: [
      { q: "{親|おや} と ___ 、 {子|こ}ども の {手紙|てがみ} を {勝手|かって} に {読|よ}む べき で は ない 。", opts: ["いえども", "いうと", "いえば"], a: 0, en: "Even parents shouldn't read their children's letters without permission." },
      { q: "たとえ {社長|しゃちょう} と ___ 、 {規則|きそく} は {守|まも}らなければ ならない 。", opts: ["いえども", "すれば", "なると"], a: 0, en: "Even the company president has to follow the rules." },
    ],
  },
  {
    id: "n1-ni-hikikae",
    unit: "Contrast & concession",
    title: "〜にひきかえ",
    meaning: "In contrast to …",
    pattern: ["[noun] にひきかえ", "[plain form] のにひきかえ"],
    notes: [
      "Contrasts two things, often with a note of criticism: 真面目な兄にひきかえ、弟は遊んでばかりいる.",
      "It's the speaker's own, subjective comparison.",
    ],
    examples: [
      { jp: "{真面目|まじめ} な {兄|あに} に ひきかえ 、 {弟|おとうと} は {遊|あそ}んで ばかり いる 。", en: "Unlike his serious older brother, the younger one does nothing but play." },
      { jp: "{去年|きょねん} に ひきかえ 、 {今年|ことし} の {夏|なつ} は {涼|すず}しい 。", en: "Compared with last year, this summer is cool." },
      { jp: "{姉|あね} が {社交的|しゃこうてき} な の に ひきかえ 、 {妹|いもうと} は {内気|うちき} だ 。", en: "Whereas the older sister is outgoing, the younger one is shy." },
    ],
    practice: [
      { q: "{前|まえ} の {部屋|へや} ___ ひきかえ 、 {今|いま} の {部屋|へや} は {広|ひろ}くて {明|あか}るい 。", opts: ["に", "と", "を"], a: 0, en: "Unlike my old room, my current one is spacious and bright." },
      { q: "よく {働|はたら}く {妻|つま} に ___ 、 {夫|おっと} は {何|なに} も しない 。", opts: ["ひきかえ", "くわえ", "こたえ"], a: 0, en: "In contrast to his hardworking wife, the husband does nothing." },
    ],
  },
  {
    id: "n1-wo-yoso-ni",
    unit: "Contrast & concession",
    title: "〜をよそに",
    meaning: "Ignoring …, regardless of …",
    pattern: ["[noun] をよそに"],
    notes: [
      "Someone acts while ignoring others' worries or opposition: 親の心配をよそに、彼は一人で旅に出た.",
      "It's usually about another person's behavior.",
    ],
    examples: [
      { jp: "{親|おや} の {心配|しんぱい} を よそ に 、 {彼|かれ} は {一人|ひとり} で {旅|たび} に {出|で}た 。", en: "Ignoring his parents' worries, he set off on a trip alone." },
      { jp: "{住民|じゅうみん} の {反対|はんたい} を よそ に 、 {工事|こうじ} が {始|はじ}まった 。", en: "Despite residents' opposition, construction began." },
      { jp: "{周|まわ}り の {騒|さわ}ぎ を よそ に 、 {猫|ねこ} は {気持|きも}ち よさ そう に {寝|ね}て いる 。", en: "Oblivious to all the commotion, the cat is sleeping peacefully." },
    ],
    practice: [
      { q: "{医者|いしゃ} の {注意|ちゅうい} を ___ に 、 {父|ちち} は また タバコ を {吸|す}い{始|はじ}めた 。", opts: ["よそ", "もと", "ぬき"], a: 0, en: "Ignoring the doctor's warnings, my father started smoking again." },
      { q: "{家族|かぞく} の {期待|きたい} ___ よそ に 、 {彼女|かのじょ} は {歌手|かしゅ} の {道|みち} を {選|えら}んだ 。", opts: ["を", "に", "が"], a: 0, en: "Paying no heed to her family's expectations, she chose to become a singer." },
    ],
  },
  /* ---------- Limits & extremes ---------- */
  {
    id: "n1-ni-itaru-made",
    unit: "Limits & extremes",
    title: "〜に至るまで",
    meaning: "Right down to …, even …",
    pattern: ["[noun] から [noun] に至るまで"],
    notes: [
      "Stresses how far a range goes, often to a surprising detail: 子どもからお年寄りに至るまで、誰でも楽しめる.",
      "Related: 〜に至っては (as for X, it's even worse).",
    ],
    examples: [
      { jp: "{子|こ}ども から お{年寄|としよ}り に {至|いた}る まで 、 {誰|だれ} でも {楽|たの}しめる 。", en: "Everyone from children to the elderly can enjoy it." },
      { jp: "{彼女|かのじょ} は {服|ふく} から {靴|くつ} に {至|いた}る まで 、 すべて ブランド{品|ひん} だ 。", en: "From her clothes right down to her shoes, it's all brand-name." },
      { jp: "{会社|かいしゃ} の {規則|きそく} は 、 {服装|ふくそう} から {髪型|かみがた} に {至|いた}る まで {細|こま}かく {決|き}まって いる 。", en: "Company rules spell out everything, from dress right down to hairstyle." },
    ],
    practice: [
      { q: "{北海道|ほっかいどう} から {沖縄|おきなわ} に ___ まで 、 {全国|ぜんこく} から {人|ひと} が {集|あつ}まった 。", opts: ["いたる", "わたる", "かぎる"], a: 0, en: "People came from all over, from Hokkaido to Okinawa." },
      { q: "{食事|しょくじ} の {内容|ないよう} に {至|いた}る ___ 、 {医者|いしゃ} に {指示|しじ} された 。", opts: ["まで", "から", "ほど"], a: 0, en: "The doctor gave me instructions right down to what I should eat." },
    ],
  },
  {
    id: "n1-wo-kagiri-ni",
    unit: "Limits & extremes",
    title: "〜を限りに",
    meaning: "As of … (and never again)",
    pattern: ["[noun (time)] を限りに"],
    notes: [
      "Marks the last time something happens: 今日を限りに、タバコをやめる.",
      "Formal; common in announcements of endings.",
    ],
    examples: [
      { jp: "{今日|きょう} を {限|かぎ}り に 、 タバコ を やめる 。", en: "As of today, I'm quitting smoking." },
      { jp: "{本日|ほんじつ} を {限|かぎ}り に 、 この {店|みせ} は {閉店|へいてん} いたします 。", en: "This store will close for good after today." },
      { jp: "{彼|かれ} は {今|こん}シーズン を {限|かぎ}り に {引退|いんたい} する 。", en: "He's retiring at the end of this season." },
    ],
    practice: [
      { q: "{今月|こんげつ} ___ {限|かぎ}り に 、 {会社|かいしゃ} を {辞|や}める こと に した 。", opts: ["を", "に", "で"], a: 0, en: "I've decided to leave the company at the end of this month." },
      { q: "この {試合|しあい} を ___ に 、 {現役|げんえき} を {引退|いんたい} します 。", opts: ["かぎり", "かわきり", "めぐり"], a: 0, en: "I'll retire from competition after this match." },
    ],
  },
  {
    id: "n1-kiwamarinai",
    unit: "Limits & extremes",
    title: "〜極まりない・〜の極み",
    meaning: "Extremely …, the height of …",
    pattern: ["[な-adj] 極まりない / 極まる", "[noun] の極み"],
    notes: [
      "極まりない stresses that something is extreme, usually negative: 失礼極まりない (incredibly rude).",
      "の極み means \"the height of\": 光栄の極み (the greatest honor).",
    ],
    examples: [
      { jp: "{夜中|よなか} に {大声|おおごえ} で {騒|さわ}ぐ なんて 、 {迷惑|めいわく} {極|きわ}まりない 。", en: "Making a racket in the middle of the night is a terrible nuisance." },
      { jp: "{彼|かれ} の {態度|たいど} は {失礼|しつれい} {極|きわ}まりない 。", en: "His attitude is extremely rude." },
      { jp: "この よう な {賞|しょう} を いただき 、 {光栄|こうえい} の {極|きわ}み です 。", en: "Receiving an award like this is the greatest honor." },
    ],
    practice: [
      { q: "{信号|しんごう} を {無視|むし} する なんて 、 {危険|きけん} ___ 。", opts: ["きわまりない", "しだいだ", "しかない"], a: 0, en: "Ignoring traffic lights is extremely dangerous." },
      { q: "{皆様|みなさま} に {祝|いわ}って いただき 、 {感激|かんげき} の ___ です 。", opts: ["きわみ", "かぎり", "あまり"], a: 0, en: "Having you all celebrate me moves me deeply." },
    ],
  },
  {
    id: "n1-made-mo-nai",
    unit: "Limits & extremes",
    title: "〜までもない",
    meaning: "There's no need to …",
    pattern: ["[dictionary form] までもない", "[dictionary form] までもなく"],
    notes: [
      "Something is so obvious it doesn't need doing: 言うまでもない (needless to say).",
      "〜までもなく can start a sentence: 言うまでもなく、健康は大切だ.",
    ],
    examples: [
      { jp: "{健康|けんこう} が {大切|たいせつ} な の は 、 {言|い}う まで も ない 。", en: "It goes without saying that health is important." },
      { jp: "この {程度|ていど} の {傷|きず} なら 、 {病院|びょういん} に {行|い}く まで も ない 。", en: "A cut like this doesn't need a hospital visit." },
      { jp: "{説明|せつめい} する まで も なく 、 {彼|かれ} は すぐ {理解|りかい} した 。", en: "There was no need to explain; he understood right away." },
    ],
    practice: [
      { q: "{簡単|かんたん} な {用事|ようじ} だ から 、 わざわざ {会|あ}い に {行|い}く ___ も ない 。", opts: ["まで", "から", "ので"], a: 0, en: "It's a simple errand, so there's no need to go all the way to see them." },
      { q: "{言|い}う まで も ___ 、 {約束|やくそく} は {守|まも}る べき だ 。", opts: ["なく", "ある", "あり"], a: 0, en: "Needless to say, promises should be kept." },
    ],
  },
  {
    id: "n1-ni-taenai",
    unit: "Limits & extremes",
    title: "〜に堪えない・〜に堪える",
    meaning: "Can't bear to … / worth …ing",
    pattern: ["[見る / 聞く] に堪えない", "[feeling noun] に堪えない", "[noun / verb] に堪える"],
    notes: [
      "見るに堪えない: too awful to watch. 聞くに堪えない: too awful to listen to.",
      "After feeling nouns it means \"deeply\": 感謝に堪えない (I can't thank you enough). 〜に堪える means \"worth\": 大人の鑑賞に堪える作品.",
    ],
    examples: [
      { jp: "その {事故|じこ} の {映像|えいぞう} は {見|み}る に {堪|た}えない 。", en: "The footage of the accident is too awful to watch." },
      { jp: "{彼|かれ} の {悪口|わるくち} は {聞|き}く に {堪|た}えない 。", en: "His insults are unbearable to listen to." },
      { jp: "{皆様|みなさま} の ご{支援|しえん} に は 、 {感謝|かんしゃ} に {堪|た}えません 。", en: "I can't thank you all enough for your support." },
    ],
    practice: [
      { q: "{政治家|せいじか} の {言|い}い{訳|わけ} は {聞|き}く に ___ 。", opts: ["たえない", "すぎない", "ならない"], a: 0, en: "The politician's excuses are unbearable to listen to." },
      { q: "この {作品|さくひん} は {大人|おとな} の {鑑賞|かんしょう} に も ___ 。", opts: ["たえる", "たえない", "すぎる"], a: 0, en: "This work is worth watching even for adults." },
    ],
  },
  {
    id: "n1-te-yamanai",
    unit: "Limits & extremes",
    title: "〜てやまない",
    meaning: "Never cease to …, sincerely …",
    pattern: ["[て-form] やまない"],
    notes: [
      "A strong, lasting wish or feeling, common in speeches and letters: 皆様のご健康を願ってやみません.",
      "Used with verbs of feeling: 願う, 祈る, 愛する, 期待する.",
    ],
    examples: [
      { jp: "{皆様|みなさま} の ご{健康|けんこう} を {願|ねが}って やみません 。", en: "I sincerely wish you all good health." },
      { jp: "{彼|かれ} は {生涯|しょうがい} 、 {故郷|こきょう} を {愛|あい}して やまなかった 。", en: "He never stopped loving his hometown his whole life." },
      { jp: "{二人|ふたり} の {幸|しあわ}せ を {祈|いの}って やみません 。", en: "I wish the two of you every happiness." },
    ],
    practice: [
      { q: "{今後|こんご} の ご{活躍|かつやく} を {期待|きたい} して ___ 。", opts: ["やみません", "おきません", "いけません"], a: 0, en: "I look forward to your future success." },
      { q: "{平和|へいわ} を {願|ねが}って ___ {人々|ひとびと} が {集|あつ}まった 。", opts: ["やまない", "おかない", "たまらない"], a: 0, en: "People who long for peace gathered." },
    ],
  },
  /* ---------- Conditions ---------- */
  {
    id: "n1-you-dewa",
    unit: "Conditions",
    title: "〜ようでは",
    meaning: "If … (like that), then (bad result)",
    pattern: ["[plain form] ようでは", "[plain form] ようじゃ (casual)"],
    notes: [
      "A warning: if this goes on, the outcome will be bad: こんな簡単なミスをするようでは、合格は無理だ.",
      "The second half is negative: 〜ない, 困る, だめだ, 無理だ.",
    ],
    examples: [
      { jp: "こんな {簡単|かんたん} な ミス を する よう で は 、 {合格|ごうかく} は {無理|むり} だ 。", en: "If you make simple mistakes like this, you won't pass." },
      { jp: "{朝|あさ} {起|お}きられない よう で は 、 {社会人|しゃかいじん} と して {困|こま}る 。", en: "If you can't get up in the morning, that's a problem for a working adult." },
      { jp: "{人|ひと} の {話|はなし} を {聞|き}かない よう で は 、 {信頼|しんらい} されない 。", en: "If you don't listen to people, you won't be trusted." },
    ],
    practice: [
      { q: "{毎日|まいにち} {遅刻|ちこく} する よう ___ は 、 {仕事|しごと} を {任|まか}せられない 。", opts: ["で", "に", "と"], a: 0, en: "If you're late every day, I can't trust you with the work." },
      { q: "この {程度|ていど} で {疲|つか}れる ___ で は 、 {頂上|ちょうじょう} まで {行|い}けない よ 。", opts: ["よう", "はず", "まま"], a: 0, en: "If you're tired after this little, you'll never make it to the summit." },
    ],
  },
  {
    id: "n1-to-areba",
    unit: "Conditions",
    title: "〜とあれば",
    meaning: "If it's (for) …, (I'll even …)",
    pattern: ["[noun / plain form] とあれば"],
    notes: [
      "If it's for that special reason, you're willing to do anything: 子どものためとあれば、親は何でもする.",
      "Often with ため, 頼み or 必要.",
    ],
    examples: [
      { jp: "{子|こ}ども の ため と あれば 、 {親|おや} は {何|なん} でも する 。", en: "If it's for their children, parents will do anything." },
      { jp: "{社長|しゃちょう} の {命令|めいれい} と あれば 、 {従|したが}う しか ない 。", en: "If it's the president's order, I have no choice but to obey." },
      { jp: "{必要|ひつよう} と あれば 、 いつ でも {呼|よ}んで ください 。", en: "If you need me, call me anytime." },
    ],
    practice: [
      { q: "{君|きみ} の {頼|たの}み ___ あれば 、 {断|ことわ}れない な 。", opts: ["と", "で", "に"], a: 0, en: "If it's you asking, I can't refuse." },
      { q: "お{客様|きゃくさま} の ご{要望|ようぼう} と ___ 、 すぐ に {対応|たいおう} いたします 。", opts: ["あれば", "いえば", "すると"], a: 0, en: "If it's a customer's request, we'll respond right away." },
    ],
  },
  {
    id: "n1-naku-shite-wa",
    unit: "Conditions",
    title: "〜なくしては",
    meaning: "Without …, (impossible)",
    pattern: ["[noun] なくしては 〜ない", "[noun] なくして 〜ない"],
    notes: [
      "Without X, the result would be impossible: 皆さんのご協力なくしては、この成功はありませんでした.",
      "Formal; the second half is negative.",
    ],
    examples: [
      { jp: "{皆|みな}さん の ご{協力|きょうりょく} なくして は 、 この {成功|せいこう} は ありません でした 。", en: "Without everyone's cooperation, this success would not have been possible." },
      { jp: "{努力|どりょく} なくして は 、 {夢|ゆめ} は {実現|じつげん} できない 。", en: "Without effort, dreams can't come true." },
      { jp: "{愛|あい} なくして 、 {人|ひと} は {生|い}きられない 。", en: "People can't live without love." },
    ],
    practice: [
      { q: "{両親|りょうしん} の {支|ささ}え ___ は 、 {留学|りゅうがく} は できなかった 。", opts: ["なくして", "どころか", "ばかりか"], a: 0, en: "Without my parents' support, I couldn't have studied abroad." },
      { q: "{信頼|しんらい} ___ 、 {良|よ}い {関係|かんけい} は {築|きず}けない 。", opts: ["なくして", "ながら", "までも"], a: 0, en: "You can't build a good relationship without trust." },
    ],
  },
  {
    id: "n1-mono-nara",
    unit: "Conditions",
    title: "〜ものなら",
    meaning: "If (one could) … / if (you dare) …",
    pattern: ["[potential form] ものなら (if I could)", "[volitional form] ものなら (if you dare)"],
    notes: [
      "With the potential form: a wish that's hard to fulfill: できるものなら、もう一度やり直したい.",
      "With the volitional form: a warning of bad results: 口答えしようものなら、大変なことになる.",
    ],
    examples: [
      { jp: "{戻|もど}れる もの なら 、 {学生|がくせい} {時代|じだい} に {戻|もど}りたい 。", en: "If I could go back, I'd return to my student days." },
      { jp: "やれる もの なら 、 やって みろ 。", en: "Go ahead and try it, if you think you can." },
      { jp: "{母|はは} に {口答|くちごた}え しよう もの なら 、 {大変|たいへん} な こと に なる 。", en: "If you dare talk back to my mother, there'll be trouble." },
    ],
    practice: [
      { q: "できる ___ なら 、 {今|いま} すぐ {会|あ}い に {行|い}きたい 。", opts: ["もの", "こと", "はず"], a: 0, en: "If I could, I'd go see you right now." },
      { q: "{遅刻|ちこく} し___ もの なら 、 {先生|せんせい} に ひどく {怒|おこ}られる 。", opts: ["よう", "たい", "ない"], a: 0, en: "If you dare to be late, the teacher gets really angry." },
    ],
  },
  {
    id: "n1-tara-saigo",
    unit: "Conditions",
    title: "〜たら最後",
    meaning: "Once … (it's all over)",
    pattern: ["[た-form] ら最後", "[た-form] が最後"],
    notes: [
      "Once something happens, the bad or uncontrollable result follows: 弟は寝たら最後、何があっても起きない.",
      "〜たが最後 means the same.",
    ],
    examples: [
      { jp: "{弟|おとうと} は {寝|ね}たら {最後|さいご} 、 {何|なに} が あって も {起|お}きない 。", en: "Once my brother falls asleep, nothing will wake him." },
      { jp: "この {本|ほん} は {読|よ}み{始|はじ}めたら {最後|さいご} 、 {止|と}まらなく なる 。", en: "Once you start reading this book, you can't stop." },
      { jp: "{秘密|ひみつ} を {彼女|かのじょ} に {話|はな}したら {最後|さいご} 、 みんな に {知|し}られて しまう 。", en: "Once you tell her a secret, everyone will know." },
    ],
    practice: [
      { q: "{父|ちち} は {話|はな}し{始|はじ}めたら ___ 、 {何時間|なんじかん} も {止|と}まらない 。", opts: ["さいご", "さいちゅう", "しだい"], a: 0, en: "Once my father starts talking, he goes on for hours." },
      { q: "この {契約|けいやく} に サイン した ___ {最後|さいご} 、 {後戻|あともど}り は できない 。", opts: ["が", "と", "に"], a: 0, en: "Once you sign this contract, there's no turning back." },
    ],
  },
  {
    id: "n1-nai-made-mo",
    unit: "Conditions",
    title: "〜ないまでも",
    meaning: "Even if not …, at least …",
    pattern: ["[ない-form] までも 、 [lesser degree]"],
    notes: [
      "Not the full amount, but at least a lesser one: 毎日とは言わないまでも、週に一回は運動しよう.",
      "The second half is often a wish, duty or suggestion.",
    ],
    examples: [
      { jp: "{毎日|まいにち} と は {言|い}わない まで も 、 {週|しゅう} に {一回|いっかい} は {運動|うんどう} しよう 。", en: "Maybe not every day, but let's exercise at least once a week." },
      { jp: "{優勝|ゆうしょう} は できない まで も 、 {決勝|けっしょう} まで は {行|い}きたい 。", en: "We may not win it all, but I want to at least reach the final." },
      { jp: "{謝|あやま}らない まで も 、 {一言|ひとこと} {説明|せつめい} が ほしい 。", en: "Even if you won't apologize, I'd like at least a word of explanation." },
    ],
    practice: [
      { q: "{満点|まんてん} と は {言|い}わない ___ も 、 {八十点|はちじゅってん} は {取|と}りたい 。", opts: ["まで", "ほど", "だけ"], a: 0, en: "Maybe not a perfect score, but I want at least 80." },
      { q: "{完全|かんぜん} に は {治|なお}ら___ まで も 、 {痛|いた}み は {減|へ}る はず だ 。", opts: ["ない", "ず", "なく"], a: 0, en: "It may not heal completely, but the pain should ease." },
    ],
  },
  /* ---------- Judgment & feelings ---------- */
  {
    id: "n1-zu-ni-wa-okanai",
    unit: "Judgment & feelings",
    title: "〜ずにはおかない",
    meaning: "Can't help but (cause) …, will surely …",
    pattern: ["[ない-stem] ずにはおかない", "する → せずにはおかない"],
    notes: [
      "Something naturally causes a reaction: 彼の演説は聞く人を感動させずにはおかない.",
      "It can also show strong will: 必ず真相を明らかにせずにはおかない. Related: 〜ずにはすまない (must, out of duty).",
    ],
    examples: [
      { jp: "{彼|かれ} の {演説|えんぜつ} は {聞|き}く {人|ひと} を {感動|かんどう} させず に は おかない 。", en: "His speeches can't help but move whoever hears them." },
      { jp: "この {映画|えいが} は {見|み}る {人|ひと} を {考|かんが}えさせず に は おかない 。", en: "This film will make anyone who watches it think." },
      { jp: "{今度|こんど} こそ 、 {真相|しんそう} を {明|あき}らか に せず に は おかない 。", en: "This time, I'll get to the bottom of it no matter what." },
    ],
    practice: [
      { q: "あの {態度|たいど} は {人|ひと} を {怒|おこ}らせ___ に は おかない 。", opts: ["ず", "ない", "て"], a: 0, en: "That attitude is bound to make people angry." },
      { q: "{彼女|かのじょ} の {歌声|うたごえ} は {聞|き}く {人|ひと} の {心|こころ} を {動|うご}かさず に は ___ 。", opts: ["おかない", "ならない", "かぎらない"], a: 0, en: "Her singing voice is bound to move anyone who hears it." },
    ],
  },
  {
    id: "n1-wo-kinjienai",
    unit: "Judgment & feelings",
    title: "〜を禁じ得ない",
    meaning: "Can't help (feeling) …",
    pattern: ["[emotion noun] を禁じ得ない"],
    notes: [
      "A formal way to say a feeling wells up uncontrollably: 怒りを禁じ得ない, 涙を禁じ得ない.",
      "Used with emotion nouns: 同情, 驚き, 怒り, 涙.",
    ],
    examples: [
      { jp: "{被害者|ひがいしゃ} の {話|はなし} を {聞|き}いて 、 {涙|なみだ} を {禁|きん}じ{得|え}なかった 。", en: "Hearing the victims' stories, I couldn't hold back my tears." },
      { jp: "{政府|せいふ} の {対応|たいおう} に は 、 {怒|いか}り を {禁|きん}じ{得|え}ない 。", en: "I can't help feeling angry at the government's response." },
      { jp: "{彼|かれ} の {不運|ふうん} に は {同情|どうじょう} を {禁|きん}じ{得|え}ない 。", en: "I can't help but sympathize with his bad luck." },
    ],
    practice: [
      { q: "あまり の {変化|へんか} に 、 {驚|おどろ}き を ___ 。", opts: ["きんじえない", "えない", "かねない"], a: 0, en: "I can't help being amazed at how much it has changed." },
      { q: "{子|こ}ども たち の {状況|じょうきょう} に 、 {同情|どうじょう} ___ {禁|きん}じ{得|え}ない 。", opts: ["を", "が", "に"], a: 0, en: "I can't help feeling sympathy for the children's situation." },
    ],
  },
  {
    id: "n1-ni-koshita-koto-wa-nai",
    unit: "Judgment & feelings",
    title: "〜に越したことはない",
    meaning: "It's best to …, nothing beats …",
    pattern: ["[plain form / noun] に越したことはない"],
    notes: [
      "Common-sense advice: of course X is best: 用心するに越したことはない.",
      "It often hints \"but it isn't essential\".",
    ],
    examples: [
      { jp: "お{金|かね} は ある に {越|こ}した こと は ない 。", en: "It's always better to have money." },
      { jp: "{用心|ようじん} する に {越|こ}した こと は ない 。", en: "It never hurts to be careful." },
      { jp: "{値段|ねだん} は {安|やす}い に {越|こ}した こと は ない が 、 {品質|ひんしつ} も {大事|だいじ} だ 。", en: "Cheaper is better, of course, but quality matters too." },
    ],
    practice: [
      { q: "{早|はや}く {行|い}く に ___ こと は ない 。", opts: ["こした", "すぎた", "かぎった"], a: 0, en: "It's best to go early." },
      { q: "{健康|けんこう} に {気|き} を つける ___ {越|こ}した こと は ない 。", opts: ["に", "と", "で"], a: 0, en: "It's best to take care of your health." },
    ],
  },
  {
    id: "n1-ni-katakunai",
    unit: "Judgment & feelings",
    title: "〜に難くない",
    meaning: "It's not hard to (imagine) …",
    pattern: ["[想像 / 理解 / 察する] に難くない"],
    notes: [
      "Formal: something is easy to imagine or understand: 彼女の悲しみは想像に難くない.",
      "It's used with only a few words: 想像, 理解, 察する.",
    ],
    examples: [
      { jp: "{家族|かぞく} を {失|うしな}った {彼女|かのじょ} の {悲|かな}しみ は 、 {想像|そうぞう} に {難|かた}くない 。", en: "It's not hard to imagine her grief at losing her family." },
      { jp: "{彼|かれ} が {怒|おこ}った {理由|りゆう} は 、 {理解|りかい} に {難|かた}くない 。", en: "It's easy to understand why he got angry." },
      { jp: "{当時|とうじ} の {人々|ひとびと} の {苦労|くろう} は {察|さっ}する に {難|かた}くない 。", en: "It's easy to sense how hard things were for people back then." },
    ],
    practice: [
      { q: "{彼|かれ} が どれほど {努力|どりょく} した か は 、 {想像|そうぞう} に ___ 。", opts: ["かたくない", "すぎない", "ほかならない"], a: 0, en: "It's easy to imagine how hard he worked." },
      { q: "{試合|しあい} に {負|ま}けた {選手|せんしゅ} たち の {気持|きも}ち は {察|さっ}する ___ {難|かた}くない 。", opts: ["に", "と", "を"], a: 0, en: "It's not hard to imagine how the players who lost feel." },
    ],
  },
  {
    id: "n1-tomo-naru-to",
    unit: "Judgment & feelings",
    title: "〜ともなると",
    meaning: "When it comes to (a higher level) …",
    pattern: ["[noun] ともなると", "[noun] ともなれば"],
    notes: [
      "Once someone reaches a certain level or situation, things naturally change: 社長ともなると、毎日忙しくて休む暇もない.",
      "Used with status, age, times and seasons.",
    ],
    examples: [
      { jp: "{社長|しゃちょう} と も なる と 、 {毎日|まいにち} {忙|いそが}しくて {休|やす}む {暇|ひま} も ない 。", en: "Once you're the president, you're busy every day with no time to rest." },
      { jp: "{十二月|じゅうにがつ} と も なれば 、 {町|まち} は クリスマス {一色|いっしょく} だ 。", en: "Come December, the whole town turns to Christmas." },
      { jp: "プロ と も なる と 、 {練習|れんしゅう} の {量|りょう} が {違|ちが}う 。", en: "When it comes to pros, the amount they practice is on another level." },
    ],
    practice: [
      { q: "{大学生|だいがくせい} と も ___ と 、 {自分|じぶん} の こと は {自分|じぶん} で {決|き}める べき だ 。", opts: ["なる", "する", "ある"], a: 0, en: "Once you're a university student, you should make your own decisions." },
      { q: "{週末|しゅうまつ} と ___ なる と 、 この {公園|こうえん} は {家族連|かぞくづ}れ で にぎわう 。", opts: ["も", "が", "を"], a: 0, en: "On weekends, this park bustles with families." },
    ],
  },
  {
    id: "n1-taru-mono",
    unit: "Judgment & feelings",
    title: "〜たるもの",
    meaning: "Anyone who is (a) …, as a …",
    pattern: ["[noun] たるもの(は)", "[noun] たる [noun]"],
    notes: [
      "Says what someone in a role should be like: 教師たるもの、生徒の手本でなければならない.",
      "Formal and a little old-fashioned; usually followed by べきだ or なければならない.",
    ],
    examples: [
      { jp: "{教師|きょうし} たる もの 、 {生徒|せいと} の {手本|てほん} で なければ ならない 。", en: "A teacher must be a role model for students." },
      { jp: "{医者|いしゃ} たる もの 、 {患者|かんじゃ} の {気持|きも}ち を {考|かんが}える べき だ 。", en: "A doctor ought to consider the patient's feelings." },
      { jp: "{国|くに} の {代表|だいひょう} たる {者|もの} は 、 {言葉|ことば} に {気|き} を つける べき だ 。", en: "One who represents the nation should be careful with words." },
    ],
    practice: [
      { q: "{親|おや} ___ もの 、 {子|こ}ども を {守|まも}る べき だ 。", opts: ["たる", "なる", "する"], a: 0, en: "A parent should protect their children." },
      { q: "{社会人|しゃかいじん} たる ___ 、 {時間|じかん} を {守|まも}る の は {当然|とうぜん} だ 。", opts: ["もの", "こと", "はず"], a: 0, en: "As a working adult, being punctual is a given." },
    ],
  },
  /* ---------- Manner & means ---------- */
  {
    id: "n1-wo-motte",
    unit: "Manner & means",
    title: "〜をもって",
    meaning: "By means of … / as of …",
    pattern: ["[noun] をもって (by means of)", "[time] をもって (as of)"],
    notes: [
      "Means: a formal \"with / by\": 結果は書面をもってお知らせします.",
      "Time: marks an official end or start: 本日をもって、受付を終了いたします.",
    ],
    examples: [
      { jp: "{結果|けっか} は {書面|しょめん} を もって お{知|し}らせ します 。", en: "We will notify you of the results in writing." },
      { jp: "{本日|ほんじつ} を もって 、 {受付|うけつけ} を {終了|しゅうりょう} いたします 。", en: "Applications close as of today." },
      { jp: "{彼|かれ} は {誠意|せいい} を もって {謝罪|しゃざい} した 。", en: "He apologized with sincerity." },
    ],
    practice: [
      { q: "{三月|さんがつ} {三十一日|さんじゅういちにち} を ___ 、 {退職|たいしょく} いたします 。", opts: ["もって", "めぐって", "とおって"], a: 0, en: "I will retire as of March 31." },
      { q: "{拍手|はくしゅ} ___ もって 、 {新入生|しんにゅうせい} を {迎|むか}えましょう 。", opts: ["を", "で", "に"], a: 0, en: "Let's welcome the new students with applause." },
    ],
  },
  {
    id: "n1-nagara-ni",
    unit: "Manner & means",
    title: "〜ながらに(して)",
    meaning: "While (remaining) …, ever since …",
    pattern: ["[noun / ます-stem] ながらに(して)"],
    notes: [
      "A small set of fixed phrases meaning \"in that state\": 生まれながらに (from birth), 涙ながらに (in tears), 居ながらにして (without leaving where you are).",
      "Learn them as phrases rather than a pattern for any verb.",
    ],
    examples: [
      { jp: "{彼|かれ} は {生|う}まれながら に {才能|さいのう} に {恵|めぐ}まれて いた 。", en: "He was gifted with talent from birth." },
      { jp: "{彼女|かのじょ} は {涙|なみだ} ながら に {事故|じこ} の こと を {語|かた}った 。", en: "In tears, she told us about the accident." },
      { jp: "インターネット で 、 {家|いえ} に {居|い}ながら に して {世界中|せかいじゅう} の {物|もの} が {買|か}える 。", en: "With the internet, you can buy things from all over the world without leaving home." },
    ],
    practice: [
      { q: "{彼|かれ} は {涙|なみだ} ___ 、 {別|わか}れ の {言葉|ことば} を {述|の}べた 。", opts: ["ながらに", "ばかりに", "ごとくに"], a: 0, en: "In tears, he said his words of farewell." },
      { q: "{家|いえ} に {居|い}___ に して 、 {世界|せかい} の {映画|えいが} が {見|み}られる 。", opts: ["ながら", "つつ", "まま"], a: 0, en: "You can watch films from around the world without leaving home." },
    ],
  },
  {
    id: "n1-n-bakari",
    unit: "Manner & means",
    title: "〜んばかり",
    meaning: "As if about to …, almost …",
    pattern: ["[ない-stem] んばかり(に / の / だ)", "する → せんばかり"],
    notes: [
      "Describes something so extreme it looks about to happen: 泣かんばかりの顔 (a face on the verge of tears).",
      "Formed from the ない-stem: 泣か + んばかり, 言わ + んばかり.",
    ],
    examples: [
      { jp: "{彼女|かのじょ} は {泣|な}かん ばかり の {顔|かお} で {頼|たの}んで きた 。", en: "She asked me with a face as if she were about to cry." },
      { jp: "{彼|かれ} は {帰|かえ}れ と {言|い}わん ばかり に {時計|とけい} を {見|み}た 。", en: "He looked at his watch as if to say \"go home\"." },
      { jp: "{会場|かいじょう} は {割|わ}れん ばかり の {拍手|はくしゅ} に {包|つつ}まれた 。", en: "The hall was filled with thunderous applause." },
    ],
    practice: [
      { q: "{子|こ}ども は {飛|と}び{上|あ}がら___ ばかり に {喜|よろこ}んだ 。", opts: ["ん", "ない", "ず"], a: 0, en: "The child was so happy he practically jumped for joy." },
      { q: "{社長|しゃちょう} は お{前|まえ} の せい だ と {言|い}わ___ 、 {私|わたし} を にらんだ 。", opts: ["んばかりに", "んばかりの", "ないばかりに"], a: 0, en: "The president glared at me as if to say it was my fault." },
    ],
  },
  {
    id: "n1-mamire",
    unit: "Manner & means",
    title: "〜まみれ・〜ずくめ",
    meaning: "Covered in … / nothing but …",
    pattern: ["[noun] まみれ (covered in, unpleasant)", "[noun] ずくめ (nothing but)"],
    notes: [
      "まみれ: covered all over in something messy: 泥まみれ, 汗まみれ, 血まみれ.",
      "ずくめ: everything is X: 黒ずくめの服, いいことずくめ.",
    ],
    examples: [
      { jp: "{子|こ}ども たち は {泥|どろ} まみれ に なって {遊|あそ}んで いた 。", en: "The kids were playing, covered in mud." },
      { jp: "{一日中|いちにちじゅう} {働|はたら}いて 、 {汗|あせ} まみれ に なった 。", en: "I worked all day and got drenched in sweat." },
      { jp: "{今年|ことし} は {結婚|けっこん} に {昇進|しょうしん} に 、 いい こと ずくめ だった 。", en: "This year was nothing but good news, with a wedding and a promotion." },
    ],
    practice: [
      { q: "{事故|じこ} の {後|あと} 、 {彼|かれ} の シャツ は {血|ち} ___ だった 。", opts: ["まみれ", "ずくめ", "ぎみ"], a: 0, en: "After the accident, his shirt was covered in blood." },
      { q: "{彼女|かのじょ} は いつも {黒|くろ} ___ の {服|ふく} を {着|き}て いる 。", opts: ["ずくめ", "まみれ", "ぎみ"], a: 0, en: "She always dresses all in black." },
    ],
  },
  {
    id: "n1-gotoki",
    unit: "Manner & means",
    title: "〜ごとき・〜ごとく",
    meaning: "Like …, as if …",
    pattern: ["[noun] の ごとく / ごとき [noun]", "[plain form] (が) ごとく"],
    notes: [
      "A literary ように / ような: 風のごとく走り去った (ran off like the wind).",
      "After a person, ごとき can be humble or dismissive: 私ごとき (someone like me).",
    ],
    examples: [
      { jp: "{彼|かれ} は {風|かぜ} の ごとく {走|はし}り{去|さ}った 。", en: "He ran off like the wind." },
      { jp: "{前述|ぜんじゅつ} の ごとく 、 {計画|けいかく} は {変更|へんこう} された 。", en: "As stated above, the plan has been changed." },
      { jp: "{私|わたし} ごとき に 、 こんな {大役|たいやく} が {務|つと}まる でしょう か 。", en: "Can someone like me really handle such an important role?" },
    ],
    practice: [
      { q: "{時間|じかん} は {矢|や} の ___ {過|す}ぎて いく 。", opts: ["ごとく", "ごとき", "まみれ"], a: 0, en: "Time flies like an arrow." },
      { q: "{彼|かれ} は {何事|なにごと} も なかった か の ___ 、 {笑|わら}って いた 。", opts: ["ごとく", "ごとき", "ずくめ"], a: 0, en: "He was laughing as if nothing had happened." },
    ],
  },
  /* ---------- Emphasis ---------- */
  {
    id: "n1-sura",
    unit: "Emphasis",
    title: "〜すら・〜ですら",
    meaning: "Even …",
    pattern: ["[noun] (で) すら"],
    notes: [
      "A written さえ: even the most basic example fails: 自分の名前すら書けない.",
      "It usually comes with a negative: 先生ですら解けない問題.",
    ],
    examples: [
      { jp: "{疲|つか}れて 、 {立|た}つ こと すら できなかった 。", en: "I was so tired I couldn't even stand up." },
      { jp: "この {問題|もんだい} は {先生|せんせい} で すら {解|と}けない 。", en: "Even the teacher can't solve this problem." },
      { jp: "{彼|かれ} は {自分|じぶん} の {名前|なまえ} すら {書|か}けない 。", en: "He can't even write his own name." },
    ],
    practice: [
      { q: "{忙|いそが}しくて 、 {食事|しょくじ} を する {時間|じかん} ___ ない 。", opts: ["すら", "こそ", "ばかり"], a: 0, en: "I'm so busy I don't even have time to eat." },
      { q: "{専門家|せんもんか} ___ すら 、 {原因|げんいん} が わからない 。", opts: ["で", "に", "と"], a: 0, en: "Even experts don't know the cause." },
    ],
  },
  {
    id: "n1-tari-tomo",
    unit: "Emphasis",
    title: "〜たりとも",
    meaning: "Not even (a single) …",
    pattern: ["[一 + counter] たりとも 〜ない"],
    notes: [
      "Stresses that not even the smallest amount is allowed: 一円たりとも無駄にはできない.",
      "It always comes with 一 + a counter and a negative.",
    ],
    examples: [
      { jp: "{一円|いちえん} たり とも {無駄|むだ} に は できない 。", en: "I can't waste even a single yen." },
      { jp: "{試合中|しあいちゅう} は 、 {一瞬|いっしゅん} たり とも {油断|ゆだん} できない 。", en: "During the match, you can't let your guard down for even a second." },
      { jp: "{一日|いちにち} たり とも {練習|れんしゅう} を {休|やす}んだ こと は ない 。", en: "I've never skipped practice, not even for a single day." },
    ],
    practice: [
      { q: "{一人|ひとり} ___ とも 、 {遅刻|ちこく} は {許|ゆる}されない 。", opts: ["たり", "だけ", "さえ"], a: 0, en: "Not a single person is allowed to be late." },
      { q: "{試験中|しけんちゅう} は 、 {一分|いっぷん} ___ {無駄|むだ} に できない 。", opts: ["たりとも", "ばかりか", "ずつ"], a: 0, en: "During the exam, you can't waste even a single minute." },
    ],
  },
];

if (typeof registerLevel === "function") registerLevel("N1", { grammar: GRAMMAR_N1 });
