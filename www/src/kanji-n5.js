/* JLPT N5 kanji (the 79-kanji list from Jonathan Waller's JLPT resources,
 * tanos.co.uk), grouped into study sets.
 *
 * Readings are a learner-sized subset of KANJIDIC (EDRDG, CC BY-SA 4.0);
 * tools/check_kanji.js verifies every reading below appears in KANJIDIC.
 *   on  — on'yomi in hiragana (shown in katakana)
 *   kun — kun'yomi; "." separates the stem from okurigana (た.べる → 食べる)
 *   ex  — [word, reading, meaning]
 *
 * Exposes globals: KANJI_N5, KANJI_GROUPS, kanjiByChar(ch), kanjiGroupOf(ch)
 */

const KANJI_GROUPS = [
  { id: "numbers", title: "Numbers", jp: "すうじ", chars: "一二三四五六七八九十百千万円" },
  { id: "calendar", title: "Days of the week", jp: "ようび", chars: "日月火水木金土" },
  { id: "time", title: "Time", jp: "じかん", chars: "年時今毎午半間" },
  { id: "people", title: "People", jp: "ひと", chars: "人男女子父母友先生名" },
  { id: "position", title: "Places & directions", jp: "ばしょ", chars: "上下中外右左前後東西南北" },
  { id: "nature", title: "Nature & weather", jp: "しぜん", chars: "山川天気雨" },
  { id: "school", title: "School & language", jp: "がっこう", chars: "学校語本書読話聞" },
  { id: "verbs", title: "Actions", jp: "どうし", chars: "行来見食出入休" },
  { id: "describe", title: "Describing things", jp: "けいようし", chars: "大小高長白" },
  { id: "everyday", title: "Everyday words", jp: "まいにち", chars: "国電車何" },
];

const KANJI_N5 = [
  // numbers
  { k: "一", m: ["one"], on: "いち いつ", kun: "ひと ひと.つ", ex: [["一つ", "ひとつ", "one (thing)"], ["一人", "ひとり", "one person, alone"], ["一月", "いちがつ", "January"]] },
  { k: "二", m: ["two"], on: "に", kun: "ふた ふた.つ", ex: [["二つ", "ふたつ", "two (things)"], ["二人", "ふたり", "two people"], ["二月", "にがつ", "February"]] },
  { k: "三", m: ["three"], on: "さん", kun: "み みっ.つ", ex: [["三つ", "みっつ", "three (things)"], ["三月", "さんがつ", "March"], ["三人", "さんにん", "three people"]] },
  { k: "四", m: ["four"], on: "し", kun: "よ よん よっ.つ", ex: [["四つ", "よっつ", "four (things)"], ["四月", "しがつ", "April"], ["四人", "よにん", "four people"]] },
  { k: "五", m: ["five"], on: "ご", kun: "いつ いつ.つ", ex: [["五つ", "いつつ", "five (things)"], ["五月", "ごがつ", "May"], ["五分", "ごふん", "five minutes"]] },
  { k: "六", m: ["six"], on: "ろく", kun: "む むっ.つ", ex: [["六つ", "むっつ", "six (things)"], ["六月", "ろくがつ", "June"], ["六百", "ろっぴゃく", "six hundred"]] },
  { k: "七", m: ["seven"], on: "しち", kun: "なな なな.つ", ex: [["七つ", "ななつ", "seven (things)"], ["七月", "しちがつ", "July"], ["七時", "しちじ", "seven o'clock"]] },
  { k: "八", m: ["eight"], on: "はち", kun: "や やっ.つ", ex: [["八つ", "やっつ", "eight (things)"], ["八月", "はちがつ", "August"], ["八百", "はっぴゃく", "eight hundred"]] },
  { k: "九", m: ["nine"], on: "きゅう く", kun: "ここの ここの.つ", ex: [["九つ", "ここのつ", "nine (things)"], ["九月", "くがつ", "September"], ["九時", "くじ", "nine o'clock"]] },
  { k: "十", m: ["ten"], on: "じゅう", kun: "とお", ex: [["十", "とお", "ten (things)"], ["十月", "じゅうがつ", "October"], ["二十", "にじゅう", "twenty"]] },
  { k: "百", m: ["hundred"], on: "ひゃく", kun: "", ex: [["百", "ひゃく", "one hundred"], ["三百", "さんびゃく", "three hundred"], ["百円", "ひゃくえん", "100 yen"]] },
  { k: "千", m: ["thousand"], on: "せん", kun: "", ex: [["千", "せん", "one thousand"], ["三千", "さんぜん", "three thousand"], ["千円", "せんえん", "1,000 yen"]] },
  { k: "万", m: ["ten thousand"], on: "まん ばん", kun: "", ex: [["一万", "いちまん", "ten thousand"], ["一万円", "いちまんえん", "10,000 yen"], ["万年筆", "まんねんひつ", "fountain pen"]] },
  { k: "円", m: ["yen", "circle"], on: "えん", kun: "まる.い", ex: [["百円", "ひゃくえん", "100 yen"], ["円", "えん", "yen"], ["円い", "まるい", "round"]] },
  // calendar
  { k: "日", m: ["day", "sun", "Japan"], on: "にち じつ", kun: "ひ か", ex: [["日本", "にほん", "Japan"], ["毎日", "まいにち", "every day"], ["日曜日", "にちようび", "Sunday"]] },
  { k: "月", m: ["moon", "month"], on: "げつ がつ", kun: "つき", ex: [["月曜日", "げつようび", "Monday"], ["一月", "いちがつ", "January"], ["月", "つき", "the moon"]] },
  { k: "火", m: ["fire"], on: "か", kun: "ひ", ex: [["火曜日", "かようび", "Tuesday"], ["火", "ひ", "fire"], ["花火", "はなび", "fireworks"]] },
  { k: "水", m: ["water"], on: "すい", kun: "みず", ex: [["水曜日", "すいようび", "Wednesday"], ["水", "みず", "water"], ["お水", "おみず", "water (polite)"]] },
  { k: "木", m: ["tree", "wood"], on: "もく ぼく", kun: "き", ex: [["木曜日", "もくようび", "Thursday"], ["木", "き", "tree"]] },
  { k: "金", m: ["gold", "money"], on: "きん", kun: "かね", ex: [["金曜日", "きんようび", "Friday"], ["お金", "おかね", "money"]] },
  { k: "土", m: ["earth", "soil"], on: "ど と", kun: "つち", ex: [["土曜日", "どようび", "Saturday"], ["土", "つち", "soil, ground"]] },
  // time
  { k: "年", m: ["year"], on: "ねん", kun: "とし", ex: [["来年", "らいねん", "next year"], ["毎年", "まいとし", "every year"], ["今年", "ことし", "this year"]] },
  { k: "時", m: ["time", "hour"], on: "じ", kun: "とき", ex: [["時間", "じかん", "time, hours"], ["一時", "いちじ", "one o'clock"], ["時々", "ときどき", "sometimes"]] },
  { k: "今", m: ["now"], on: "こん", kun: "いま", ex: [["今", "いま", "now"], ["今週", "こんしゅう", "this week"], ["今日", "きょう", "today"]] },
  { k: "毎", m: ["every"], on: "まい", kun: "", ex: [["毎日", "まいにち", "every day"], ["毎朝", "まいあさ", "every morning"], ["毎週", "まいしゅう", "every week"]] },
  { k: "午", m: ["noon"], on: "ご", kun: "", ex: [["午前", "ごぜん", "morning, a.m."], ["午後", "ごご", "afternoon, p.m."]] },
  { k: "半", m: ["half"], on: "はん", kun: "なか.ば", ex: [["半分", "はんぶん", "half"], ["三時半", "さんじはん", "half past three"]] },
  { k: "間", m: ["interval", "between"], on: "かん けん", kun: "あいだ ま", ex: [["時間", "じかん", "time, hours"], ["一時間", "いちじかん", "one hour"], ["間", "あいだ", "between"]] },
  // people
  { k: "人", m: ["person"], on: "じん にん", kun: "ひと", ex: [["日本人", "にほんじん", "Japanese person"], ["三人", "さんにん", "three people"], ["人", "ひと", "person"]] },
  { k: "男", m: ["man", "male"], on: "だん なん", kun: "おとこ", ex: [["男の人", "おとこのひと", "man"], ["男の子", "おとこのこ", "boy"]] },
  { k: "女", m: ["woman", "female"], on: "じょ", kun: "おんな", ex: [["女の人", "おんなのひと", "woman"], ["女の子", "おんなのこ", "girl"]] },
  { k: "子", m: ["child"], on: "し", kun: "こ", ex: [["子ども", "こども", "child"], ["女の子", "おんなのこ", "girl"]] },
  { k: "父", m: ["father"], on: "ふ", kun: "ちち", ex: [["父", "ちち", "(my) father"], ["お父さん", "おとうさん", "father"]] },
  { k: "母", m: ["mother"], on: "ぼ", kun: "はは", ex: [["母", "はは", "(my) mother"], ["お母さん", "おかあさん", "mother"]] },
  { k: "友", m: ["friend"], on: "ゆう", kun: "とも", ex: [["友だち", "ともだち", "friend"], ["友人", "ゆうじん", "friend (formal)"]] },
  { k: "先", m: ["ahead", "previous"], on: "せん", kun: "さき", ex: [["先生", "せんせい", "teacher"], ["先週", "せんしゅう", "last week"], ["先月", "せんげつ", "last month"]] },
  { k: "生", m: ["life", "birth"], on: "せい", kun: "い.きる う.まれる", ex: [["学生", "がくせい", "student"], ["先生", "せんせい", "teacher"], ["生まれる", "うまれる", "to be born"]] },
  { k: "名", m: ["name"], on: "めい", kun: "な", ex: [["名前", "なまえ", "name"], ["有名", "ゆうめい", "famous"]] },
  // position
  { k: "上", m: ["up", "above"], on: "じょう", kun: "うえ あ.がる", ex: [["上", "うえ", "above, on top"], ["上手", "じょうず", "good at"]] },
  { k: "下", m: ["down", "below"], on: "か げ", kun: "した くだ.さる", ex: [["下", "した", "below, under"], ["地下鉄", "ちかてつ", "subway"], ["下さい", "ください", "please (give me)"]] },
  { k: "中", m: ["middle", "inside"], on: "ちゅう", kun: "なか", ex: [["中", "なか", "inside"], ["中国", "ちゅうごく", "China"]] },
  { k: "外", m: ["outside"], on: "がい", kun: "そと", ex: [["外", "そと", "outside"], ["外国", "がいこく", "foreign country"], ["外国人", "がいこくじん", "foreigner"]] },
  { k: "右", m: ["right"], on: "う ゆう", kun: "みぎ", ex: [["右", "みぎ", "right"], ["右手", "みぎて", "right hand"]] },
  { k: "左", m: ["left"], on: "さ", kun: "ひだり", ex: [["左", "ひだり", "left"], ["左手", "ひだりて", "left hand"]] },
  { k: "前", m: ["front", "before"], on: "ぜん", kun: "まえ", ex: [["前", "まえ", "front, before"], ["午前", "ごぜん", "a.m."], ["名前", "なまえ", "name"]] },
  { k: "後", m: ["behind", "after"], on: "ご こう", kun: "うし.ろ あと", ex: [["後ろ", "うしろ", "behind"], ["午後", "ごご", "p.m."], ["後で", "あとで", "later"]] },
  { k: "東", m: ["east"], on: "とう", kun: "ひがし", ex: [["東", "ひがし", "east"], ["東京", "とうきょう", "Tokyo"]] },
  { k: "西", m: ["west"], on: "せい さい", kun: "にし", ex: [["西", "にし", "west"], ["関西", "かんさい", "the Kansai region"]] },
  { k: "南", m: ["south"], on: "なん", kun: "みなみ", ex: [["南", "みなみ", "south"], ["南口", "みなみぐち", "south exit"]] },
  { k: "北", m: ["north"], on: "ほく", kun: "きた", ex: [["北", "きた", "north"], ["北口", "きたぐち", "north exit"], ["東北", "とうほく", "the Tohoku region"]] },
  // nature
  { k: "山", m: ["mountain"], on: "さん", kun: "やま", ex: [["山", "やま", "mountain"], ["富士山", "ふじさん", "Mt. Fuji"]] },
  { k: "川", m: ["river"], on: "せん", kun: "かわ", ex: [["川", "かわ", "river"], ["小川", "おがわ", "stream, brook"]] },
  { k: "天", m: ["heaven", "sky"], on: "てん", kun: "あめ", ex: [["天気", "てんき", "weather"], ["天ぷら", "てんぷら", "tempura"]] },
  { k: "気", m: ["spirit", "air"], on: "き け", kun: "", ex: [["天気", "てんき", "weather"], ["元気", "げんき", "healthy, well"], ["電気", "でんき", "electricity, lights"]] },
  { k: "雨", m: ["rain"], on: "う", kun: "あめ", ex: [["雨", "あめ", "rain"], ["大雨", "おおあめ", "heavy rain"]] },
  // school
  { k: "学", m: ["study", "learning"], on: "がく", kun: "まな.ぶ", ex: [["学生", "がくせい", "student"], ["大学", "だいがく", "university"], ["学校", "がっこう", "school"]] },
  { k: "校", m: ["school"], on: "こう", kun: "", ex: [["学校", "がっこう", "school"], ["高校", "こうこう", "high school"]] },
  { k: "語", m: ["language", "word"], on: "ご", kun: "", ex: [["日本語", "にほんご", "Japanese (language)"], ["英語", "えいご", "English"], ["何語", "なにご", "what language"]] },
  { k: "本", m: ["book", "origin"], on: "ほん", kun: "もと", ex: [["本", "ほん", "book"], ["日本", "にほん", "Japan"], ["本だな", "ほんだな", "bookshelf"]] },
  { k: "書", m: ["write"], on: "しょ", kun: "か.く", ex: [["書く", "かく", "to write"], ["辞書", "じしょ", "dictionary"], ["図書館", "としょかん", "library"]] },
  { k: "読", m: ["read"], on: "どく", kun: "よ.む", ex: [["読む", "よむ", "to read"], ["読書", "どくしょ", "reading (books)"]] },
  { k: "話", m: ["talk", "story"], on: "わ", kun: "はな.す はなし", ex: [["話す", "はなす", "to speak"], ["電話", "でんわ", "telephone"], ["話", "はなし", "talk, story"]] },
  { k: "聞", m: ["hear", "ask"], on: "ぶん", kun: "き.く", ex: [["聞く", "きく", "to listen, to ask"], ["新聞", "しんぶん", "newspaper"]] },
  // verbs
  { k: "行", m: ["go"], on: "こう ぎょう", kun: "い.く", ex: [["行く", "いく", "to go"], ["銀行", "ぎんこう", "bank"], ["旅行", "りょこう", "trip, travel"]] },
  { k: "来", m: ["come"], on: "らい", kun: "く.る", ex: [["来る", "くる", "to come"], ["来年", "らいねん", "next year"], ["来週", "らいしゅう", "next week"]] },
  { k: "見", m: ["see", "look"], on: "けん", kun: "み.る み.せる", ex: [["見る", "みる", "to see, to watch"], ["見せる", "みせる", "to show"]] },
  { k: "食", m: ["eat", "food"], on: "しょく", kun: "た.べる", ex: [["食べる", "たべる", "to eat"], ["食べ物", "たべもの", "food"], ["食堂", "しょくどう", "dining hall"]] },
  { k: "出", m: ["exit", "go out"], on: "しゅつ", kun: "で.る だ.す", ex: [["出る", "でる", "to leave, to go out"], ["出口", "でぐち", "exit"], ["出す", "だす", "to take out, to send"]] },
  { k: "入", m: ["enter"], on: "にゅう", kun: "はい.る い.れる", ex: [["入る", "はいる", "to enter"], ["入口", "いりぐち", "entrance"], ["入れる", "いれる", "to put in"]] },
  { k: "休", m: ["rest"], on: "きゅう", kun: "やす.む", ex: [["休む", "やすむ", "to rest, to take time off"], ["休み", "やすみ", "holiday, break"]] },
  // describing
  { k: "大", m: ["big", "large"], on: "だい たい", kun: "おお.きい", ex: [["大きい", "おおきい", "big"], ["大学", "だいがく", "university"], ["大切", "たいせつ", "important"]] },
  { k: "小", m: ["small", "little"], on: "しょう", kun: "ちい.さい こ", ex: [["小さい", "ちいさい", "small"], ["小学校", "しょうがっこう", "elementary school"]] },
  { k: "高", m: ["tall", "expensive"], on: "こう", kun: "たか.い", ex: [["高い", "たかい", "tall, expensive"], ["高校", "こうこう", "high school"]] },
  { k: "長", m: ["long", "leader"], on: "ちょう", kun: "なが.い", ex: [["長い", "ながい", "long"], ["社長", "しゃちょう", "company president"]] },
  { k: "白", m: ["white"], on: "はく", kun: "しろ しろ.い", ex: [["白い", "しろい", "white"], ["白", "しろ", "white (colour)"]] },
  // everyday
  { k: "国", m: ["country"], on: "こく", kun: "くに", ex: [["国", "くに", "country"], ["外国", "がいこく", "foreign country"], ["中国", "ちゅうごく", "China"]] },
  { k: "電", m: ["electricity"], on: "でん", kun: "", ex: [["電車", "でんしゃ", "train"], ["電気", "でんき", "electricity, lights"], ["電話", "でんわ", "telephone"]] },
  { k: "車", m: ["car", "vehicle"], on: "しゃ", kun: "くるま", ex: [["車", "くるま", "car"], ["電車", "でんしゃ", "train"], ["自転車", "じてんしゃ", "bicycle"]] },
  { k: "何", m: ["what"], on: "", kun: "なに なん", ex: [["何", "なに", "what"], ["何時", "なんじ", "what time"], ["何人", "なんにん", "how many people"]] },
];

const KANJI_BY_CHAR = Object.fromEntries(KANJI_N5.map((k) => [k.k, k]));

function kanjiByChar(ch) {
  return KANJI_BY_CHAR[ch] || null;
}

function kanjiGroupOf(ch) {
  return KANJI_GROUPS.find((g) => g.chars.includes(ch)) || null;
}

/** "た.べる" → { stem: "た", okuri: "べる" } */
function splitKunReading(r) {
  const [stem, okuri = ""] = String(r).split(".");
  return { stem, okuri };
}
