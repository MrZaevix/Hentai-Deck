const data = [
["Subject","Watashi","I / Me"],["Subject","Anata","You"],["Subject","Kare","He"],["Subject","Kanojo","She / Girlfriend"],["Subject","Tomodachi","Friend"],["Subject","Minna","Everyone"],["Subject","Watashitachi","We / Us"],["Subject","Sensei","Teacher"],["Subject","Gakusei","Student"],["Subject","Hito","Person"],["Subject","Okaasan","Mother"],["Subject","Otousan","Father"],["Subject","Oniisan","Older brother"],["Subject","Itouto","Younger brother"],["Subject","Oneesan","Older sister"],["Subject","Imouto","Younger sister"],["Subject","Kazoku","Family"],["Subject","Kodomo","Child"],["Subject","Ano hito","That person"],["Subject","Dareka","Someone"],["Subject","Otoko no hito","Man"],["Subject","Onna no hito","Woman"],["Subject","Otoko no ko","Boy"],["Subject","Onna no ko","Girl"],["Subject","Nihonjin","Japanese person"],["Subject","Gaikokujin","Foreigner"],["Subject","Isha","Doctor"],["Subject","Kono hito","This person"],["Subject","Watashi no tomodachi","My friend"],["Subject","Ano hitotachi","Those people"],
["Object","Gohan","Rice / Meal"],["Object","Mizu","Water"],["Object","Tabemono","Food"],["Object","Nihongo","Japanese language"],["Object","Eigo","English language"],["Object","Nooto","Notebook"],["Object","Hon","Book"],["Object","Ongaku","Music"],["Object","Anime","Anime"],["Object","Eiga","Movie"],["Object","Koohii","Coffee"],["Object","Ocha","Tea"],["Object","Gyuunyuu","Milk"],["Object","Denwa","Telephone"],["Object","Okane","Money"],["Object","Namae","Name"],["Object","Kore","This"],["Object","Sore","That"],["Object","Kaban","Bag"],["Object","Ringo","Apple"],["Object","Banana","Banana"],["Object","Tamago","Egg"],["Object","Niku","Meat"],["Object","Sakana","Fish"],["Object","Pan","Bread"],["Object","Chokoreeto","Chocolate"],["Object","Sumaho","Smartphone"],["Object","Pasokon","Computer / PC"],["Object","Geemu","Game"],["Object","Shashin","Photograph"],["Object","Fuku","Clothes"],["Object","Kutsu","Shoes"],["Object","Kuruma","Car"],["Object","Tegami","Letter"],
["Action","Taberu","To eat"],["Action","Nomu","To drink"],["Action","Miru","To see / watch"],["Action","Kiku","To listen / ask"],["Action","Hanasu","To speak / talk"],["Action","Benkyou suru","To study"],["Action","Neru","To sleep"],["Action","Okiru","To wake up / get up"],["Action","Iku","To go"],["Action","Kuru","To come"],["Action","Kau","To buy"],["Action","Matsu","To wait"],["Action","Yomu","To read"],["Action","Kaku","To write"],["Action","Asobu","To play / hang out"],["Action","Au","To meet"],["Action","Tsukuru","To make / create"],["Action","Tsukau","To use"],["Action","Shiru","To know / find out"],["Action","Wakaru","To understand"],["Action","Omou","To think"],["Action","Hataraku","To work"],["Action","Kaeru","To return / go home"],["Action","Hashiru","To run"],["Action","Aisuru","To love"],
["Grammar","Wa","Marks the topic"],["Grammar","O","Marks the direct object"],["Grammar","No","Of / possession / 's"],["Grammar","Ni","To / At / In, depending on context"],["Grammar","De","At / By / Using, depending on context"],["Grammar","To","And / With"],["Grammar","Mo","Also / Too"],["Grammar","Kara","From / Because"],["Grammar","Made","Until / Up to"],["Grammar","Ga","Marks the subject"],["Grammar","Desu","Polite 'is / am / are'"],["Grammar","Deshita","Polite past form of desu"],["Grammar","Ja arimasen","Is not / Am not / Are not"],["Grammar","-masu","Polite present / future verb ending"],["Grammar","-mashita","Polite past verb ending"],["Grammar","-masen","Polite negative verb ending"],["Grammar","-masen deshita","Polite past negative verb ending"],["Grammar","Takakunai","Not expensive / Not tall"],["Grammar","Takakatta","Was expensive / Was tall"],["Grammar","Takakunakatta","Was not expensive / Was not tall"],
["Want to","Tabetai","Want to eat"],["Want to","Nometai","Want to drink"],["Want to","Aitai","Want to meet / see someone"],
["Time","Kyou","Today"],["Time","Kinou","Yesterday"],["Time","Ashita","Tomorrow"],["Time","Asatte","Day after tomorrow"],["Time","Ototoi","Day before yesterday"],["Time","Ima","Now"],["Time","Asa","Morning"],["Time","Kesa","This morning"],["Time","Hiru","Noon / Daytime"],["Time","Yoru","Night"],["Time","Konya","Tonight"],["Time","Mainichi","Every day"],["Time","Maiasa","Every morning"],["Time","Maiban","Every night"],["Time","Itsumo","Always"],["Time","Tokidoki","Sometimes"],["Time","Sugu","Soon / Right away"],["Time","Ato de","Later"],["Time","Senshuu","Last week"],["Time","Konshuu","This week"],["Time","Raishuu","Next week"],["Time","Kotoshi","This year"],["Time","Kyonen","Last year"],["Time","Rainen","Next year"],["Time","Shuumatsu","Weekend"],
["Descriptions","Kirei","Beautiful / Clean"],["Descriptions","Kawaii","Cute"],["Descriptions","Kakkoii","Cool / Handsome"],["Descriptions","Yasashii","Kind / Gentle"],["Descriptions","Genki","Energetic / Healthy"],["Descriptions","Ookii","Big"],["Descriptions","Chiisai","Small"],["Descriptions","Atarashii","New"],["Descriptions","Furui","Old"],["Descriptions","Oishii","Delicious"],["Descriptions","Omoshiroi","Interesting / Funny"],["Descriptions","Muzukashii","Difficult"],["Descriptions","Kantan","Easy / Simple"],["Descriptions","Takai","Expensive / Tall"],["Descriptions","Yasui","Cheap"],["Descriptions","Shizuka","Quiet"],["Descriptions","Hayai","Fast / Early"],["Descriptions","Osoi","Slow / Late"],["Descriptions","Atsui","Hot"],["Descriptions","Samui","Cold (weather)"],["Descriptions","Yuumei","Famous"],["Descriptions","Benri","Convenient"],["Descriptions","Fuben","Inconvenient"],
["Emotions","Ureshii","Happy / Glad"],["Emotions","Kanashii","Sad"],["Emotions","Sabishii","Lonely"],["Emotions","Tanoshii","Enjoyable / Fun"],["Emotions","Shiawase","Happiness / Happy"],["Emotions","Kowai","Scared / Afraid"],["Emotions","Okotte iru","Angry"],["Emotions","Iraira suru","Irritated"],["Emotions","Shinpai shiteru","Worried"],["Emotions","Tsukareta","Tired"],["Emotions","Nemui","Sleepy"],["Emotions","Hazukashii","Embarrassed / Shy"],["Emotions","Daijoubu","Okay / All right"],["Emotions","Kirai","Dislike / Not fond of"],["Emotions","Suki","Like / Fond of"],["Emotions","Komatta","Troubled / In trouble"],
["Questions","Nani","What"],["Questions","Doko","Where"],["Questions","Itsu","When"],["Questions","Dare","Who"],["Questions","Dore","Which one"],["Questions","Dono","Which (before a noun)"],["Questions","Doushite","Why"],["Questions","Naze","Why"],["Questions","Dou","How"],["Questions","Ikura","How much"],["Questions","Ikutsu","How many / How old"],["Questions","Nanji","What time"],["Questions","Dochira","Which way / Where (polite)"],["Questions","Dono kurai","How long / How much"],["Questions","Donna","What kind of"],
["Connectors","Soshite","And / And then"],["Connectors","Demo","But"],["Connectors","Dakara","Therefore / So"],["Connectors","Sorekara","After that"],["Connectors","Shikashi","However"],["Connectors","Mata","Also / Again"],["Connectors","Tatoeba","For example"],["Connectors","Moshi","If"],["Connectors","Kedo","But / Although"],["Connectors","Sore ni","Besides / Furthermore"],["Connectors","Sore demo","Even so / Nevertheless"],
["Romance","Suki da yo","I like you"],["Romance","Daisuki da yo","I really like you / I love you"],["Romance","Aishiteru","I love you (deep / serious)"],["Romance","Aitakatta","I wanted to see you / I missed you"],["Romance","Issho ni itai","I want to be together"],["Romance","Zutto issho ni itai","I want to be with you forever"],["Romance","Dakishimetai","I want to hug you"],["Romance","Taisetsu da yo","You're important / precious to me"]
];
const decks=["Subject","Object","Action","Grammar","Want to","Time","Descriptions","Emotions","Questions","Connectors","Romance"];
const deckDescriptions={"Subject":"Who?","Object":"What?","Action":"What action?","Grammar":"Particles and word forms","Want to":"Things you want to do","Time":"When?","Descriptions":"What is it like?","Emotions":"How do you feel?","Questions":"Ask useful questions","Connectors":"Connect your ideas","Romance":"Affection and relationships"};
const japaneseWriting = {
  "Watashi": {
    "kana": "わたし",
    "kanji": "私"
  },
  "Anata": {
    "kana": "あなた"
  },
  "Kare": {
    "kana": "かれ",
    "kanji": "彼"
  },
  "Kanojo": {
    "kana": "かのじょ",
    "kanji": "彼女"
  },
  "Tomodachi": {
    "kana": "ともだち",
    "kanji": "友達"
  },
  "Minna": {
    "kana": "みんな"
  },
  "Watashitachi": {
    "kana": "わたしたち",
    "kanji": "私たち"
  },
  "Sensei": {
    "kana": "せんせい",
    "kanji": "先生"
  },
  "Gakusei": {
    "kana": "がくせい",
    "kanji": "学生"
  },
  "Hito": {
    "kana": "ひと",
    "kanji": "人"
  },
  "Okaasan": {
    "kana": "おかあさん",
    "kanji": "お母さん"
  },
  "Otousan": {
    "kana": "おとうさん",
    "kanji": "お父さん"
  },
  "Oniisan": {
    "kana": "おにいさん",
    "kanji": "お兄さん"
  },
  "Itouto": {
    "kana": "おとうと",
    "kanji": "弟"
  },
  "Oneesan": {
    "kana": "おねえさん",
    "kanji": "お姉さん"
  },
  "Imouto": {
    "kana": "いもうと",
    "kanji": "妹"
  },
  "Kazoku": {
    "kana": "かぞく",
    "kanji": "家族"
  },
  "Kodomo": {
    "kana": "こども",
    "kanji": "子供"
  },
  "Ano hito": {
    "kana": "あのひと",
    "kanji": "あの人"
  },
  "Dareka": {
    "kana": "だれか",
    "kanji": "誰か"
  },
  "Otoko no hito": {
    "kana": "おとこのひと",
    "kanji": "男の人"
  },
  "Onna no hito": {
    "kana": "おんなのひと",
    "kanji": "女の人"
  },
  "Otoko no ko": {
    "kana": "おとこのこ",
    "kanji": "男の子"
  },
  "Onna no ko": {
    "kana": "おんなのこ",
    "kanji": "女の子"
  },
  "Nihonjin": {
    "kana": "にほんじん",
    "kanji": "日本人"
  },
  "Gaikokujin": {
    "kana": "がいこくじん",
    "kanji": "外国人"
  },
  "Isha": {
    "kana": "いしゃ",
    "kanji": "医者"
  },
  "Kono hito": {
    "kana": "このひと",
    "kanji": "この人"
  },
  "Watashi no tomodachi": {
    "kana": "わたしのともだち",
    "kanji": "私の友達"
  },
  "Ano hitotachi": {
    "kana": "あのひとたち",
    "kanji": "あの人たち"
  },
  "Gohan": {
    "kana": "ごはん",
    "kanji": "ご飯"
  },
  "Mizu": {
    "kana": "みず",
    "kanji": "水"
  },
  "Tabemono": {
    "kana": "たべもの",
    "kanji": "食べ物"
  },
  "Nihongo": {
    "kana": "にほんご",
    "kanji": "日本語"
  },
  "Eigo": {
    "kana": "えいご",
    "kanji": "英語"
  },
  "Nooto": {
    "kana": "ノート"
  },
  "Hon": {
    "kana": "ほん",
    "kanji": "本"
  },
  "Ongaku": {
    "kana": "おんがく",
    "kanji": "音楽"
  },
  "Anime": {
    "kana": "アニメ"
  },
  "Eiga": {
    "kana": "えいが",
    "kanji": "映画"
  },
  "Koohii": {
    "kana": "コーヒー"
  },
  "Ocha": {
    "kana": "おちゃ",
    "kanji": "お茶"
  },
  "Gyuunyuu": {
    "kana": "ぎゅうにゅう",
    "kanji": "牛乳"
  },
  "Denwa": {
    "kana": "でんわ",
    "kanji": "電話"
  },
  "Okane": {
    "kana": "おかね",
    "kanji": "お金"
  },
  "Namae": {
    "kana": "なまえ",
    "kanji": "名前"
  },
  "Kore": {
    "kana": "これ"
  },
  "Sore": {
    "kana": "それ"
  },
  "Kaban": {
    "kana": "かばん"
  },
  "Ringo": {
    "kana": "りんご",
    "kanji": "林檎"
  },
  "Banana": {
    "kana": "バナナ"
  },
  "Tamago": {
    "kana": "たまご",
    "kanji": "卵"
  },
  "Niku": {
    "kana": "にく",
    "kanji": "肉"
  },
  "Sakana": {
    "kana": "さかな",
    "kanji": "魚"
  },
  "Pan": {
    "kana": "パン"
  },
  "Chokoreeto": {
    "kana": "チョコレート"
  },
  "Sumaho": {
    "kana": "スマホ"
  },
  "Pasokon": {
    "kana": "パソコン"
  },
  "Geemu": {
    "kana": "ゲーム"
  },
  "Shashin": {
    "kana": "しゃしん",
    "kanji": "写真"
  },
  "Fuku": {
    "kana": "ふく",
    "kanji": "服"
  },
  "Kutsu": {
    "kana": "くつ",
    "kanji": "靴"
  },
  "Kuruma": {
    "kana": "くるま",
    "kanji": "車"
  },
  "Tegami": {
    "kana": "てがみ",
    "kanji": "手紙"
  },
  "Taberu": {
    "kana": "たべる",
    "kanji": "食べる"
  },
  "Nomu": {
    "kana": "のむ",
    "kanji": "飲む"
  },
  "Miru": {
    "kana": "みる",
    "kanji": "見る"
  },
  "Kiku": {
    "kana": "きく",
    "kanji": "聞く"
  },
  "Hanasu": {
    "kana": "はなす",
    "kanji": "話す"
  },
  "Benkyou suru": {
    "kana": "べんきょうする",
    "kanji": "勉強する"
  },
  "Neru": {
    "kana": "ねる",
    "kanji": "寝る"
  },
  "Okiru": {
    "kana": "おきる",
    "kanji": "起きる"
  },
  "Iku": {
    "kana": "いく",
    "kanji": "行く"
  },
  "Kuru": {
    "kana": "くる",
    "kanji": "来る"
  },
  "Kau": {
    "kana": "かう",
    "kanji": "買う"
  },
  "Matsu": {
    "kana": "まつ",
    "kanji": "待つ"
  },
  "Yomu": {
    "kana": "よむ",
    "kanji": "読む"
  },
  "Kaku": {
    "kana": "かく",
    "kanji": "書く"
  },
  "Asobu": {
    "kana": "あそぶ",
    "kanji": "遊ぶ"
  },
  "Au": {
    "kana": "あう",
    "kanji": "会う"
  },
  "Tsukuru": {
    "kana": "つくる",
    "kanji": "作る"
  },
  "Tsukau": {
    "kana": "つかう",
    "kanji": "使う"
  },
  "Shiru": {
    "kana": "しる",
    "kanji": "知る"
  },
  "Wakaru": {
    "kana": "わかる",
    "kanji": "分かる"
  },
  "Omou": {
    "kana": "おもう",
    "kanji": "思う"
  },
  "Hataraku": {
    "kana": "はたらく",
    "kanji": "働く"
  },
  "Kaeru": {
    "kana": "かえる",
    "kanji": "帰る"
  },
  "Hashiru": {
    "kana": "はしる",
    "kanji": "走る"
  },
  "Aisuru": {
    "kana": "あいする",
    "kanji": "愛する"
  },
  "Wa": {
    "kana": "は"
  },
  "O": {
    "kana": "を"
  },
  "No": {
    "kana": "の"
  },
  "Ni": {
    "kana": "に"
  },
  "De": {
    "kana": "で"
  },
  "To": {
    "kana": "と"
  },
  "Mo": {
    "kana": "も"
  },
  "Kara": {
    "kana": "から"
  },
  "Made": {
    "kana": "まで"
  },
  "Ga": {
    "kana": "が"
  },
  "Desu": {
    "kana": "です"
  },
  "Deshita": {
    "kana": "でした"
  },
  "Ja arimasen": {
    "kana": "じゃありません"
  },
  "-masu": {
    "kana": "ます"
  },
  "-mashita": {
    "kana": "ました"
  },
  "-masen": {
    "kana": "ません"
  },
  "-masen deshita": {
    "kana": "ませんでした"
  },
  "Takakunai": {
    "kana": "たかくない",
    "kanji": "高くない"
  },
  "Takakatta": {
    "kana": "たかかった",
    "kanji": "高かった"
  },
  "Takakunakatta": {
    "kana": "たかくなかった",
    "kanji": "高くなかった"
  },
  "Tabetai": {
    "kana": "たべたい",
    "kanji": "食べたい"
  },
  "Nometai": {
    "kana": "のみたい",
    "kanji": "飲みたい"
  },
  "Aitai": {
    "kana": "あいたい",
    "kanji": "会いたい"
  },
  "Kyou": {
    "kana": "きょう",
    "kanji": "今日"
  },
  "Kinou": {
    "kana": "きのう",
    "kanji": "昨日"
  },
  "Ashita": {
    "kana": "あした",
    "kanji": "明日"
  },
  "Asatte": {
    "kana": "あさって",
    "kanji": "明後日"
  },
  "Ototoi": {
    "kana": "おととい",
    "kanji": "一昨日"
  },
  "Ima": {
    "kana": "いま",
    "kanji": "今"
  },
  "Asa": {
    "kana": "あさ",
    "kanji": "朝"
  },
  "Kesa": {
    "kana": "けさ",
    "kanji": "今朝"
  },
  "Hiru": {
    "kana": "ひる",
    "kanji": "昼"
  },
  "Yoru": {
    "kana": "よる",
    "kanji": "夜"
  },
  "Konya": {
    "kana": "こんや",
    "kanji": "今夜"
  },
  "Mainichi": {
    "kana": "まいにち",
    "kanji": "毎日"
  },
  "Maiasa": {
    "kana": "まいあさ",
    "kanji": "毎朝"
  },
  "Maiban": {
    "kana": "まいばん",
    "kanji": "毎晩"
  },
  "Itsumo": {
    "kana": "いつも"
  },
  "Tokidoki": {
    "kana": "ときどき",
    "kanji": "時々"
  },
  "Sugu": {
    "kana": "すぐ"
  },
  "Ato de": {
    "kana": "あとで",
    "kanji": "後で"
  },
  "Senshuu": {
    "kana": "せんしゅう",
    "kanji": "先週"
  },
  "Konshuu": {
    "kana": "こんしゅう",
    "kanji": "今週"
  },
  "Raishuu": {
    "kana": "らいしゅう",
    "kanji": "来週"
  },
  "Kotoshi": {
    "kana": "ことし",
    "kanji": "今年"
  },
  "Kyonen": {
    "kana": "きょねん",
    "kanji": "去年"
  },
  "Rainen": {
    "kana": "らいねん",
    "kanji": "来年"
  },
  "Shuumatsu": {
    "kana": "しゅうまつ",
    "kanji": "週末"
  },
  "Kirei": {
    "kana": "きれい",
    "kanji": "綺麗"
  },
  "Kawaii": {
    "kana": "かわいい",
    "kanji": "可愛い"
  },
  "Kakkoii": {
    "kana": "かっこいい"
  },
  "Yasashii": {
    "kana": "やさしい",
    "kanji": "優しい"
  },
  "Genki": {
    "kana": "げんき",
    "kanji": "元気"
  },
  "Ookii": {
    "kana": "おおきい",
    "kanji": "大きい"
  },
  "Chiisai": {
    "kana": "ちいさい",
    "kanji": "小さい"
  },
  "Atarashii": {
    "kana": "あたらしい",
    "kanji": "新しい"
  },
  "Furui": {
    "kana": "ふるい",
    "kanji": "古い"
  },
  "Oishii": {
    "kana": "おいしい",
    "kanji": "美味しい"
  },
  "Omoshiroi": {
    "kana": "おもしろい",
    "kanji": "面白い"
  },
  "Muzukashii": {
    "kana": "むずかしい",
    "kanji": "難しい"
  },
  "Kantan": {
    "kana": "かんたん",
    "kanji": "簡単"
  },
  "Takai": {
    "kana": "たかい",
    "kanji": "高い"
  },
  "Yasui": {
    "kana": "やすい",
    "kanji": "安い"
  },
  "Shizuka": {
    "kana": "しずか",
    "kanji": "静か"
  },
  "Hayai": {
    "kana": "はやい",
    "kanji": "早い／速い"
  },
  "Osoi": {
    "kana": "おそい",
    "kanji": "遅い"
  },
  "Atsui": {
    "kana": "あつい",
    "kanji": "暑い／熱い"
  },
  "Samui": {
    "kana": "さむい",
    "kanji": "寒い"
  },
  "Yuumei": {
    "kana": "ゆうめい",
    "kanji": "有名"
  },
  "Benri": {
    "kana": "べんり",
    "kanji": "便利"
  },
  "Fuben": {
    "kana": "ふべん",
    "kanji": "不便"
  },
  "Ureshii": {
    "kana": "うれしい",
    "kanji": "嬉しい"
  },
  "Kanashii": {
    "kana": "かなしい",
    "kanji": "悲しい"
  },
  "Sabishii": {
    "kana": "さびしい",
    "kanji": "寂しい"
  },
  "Tanoshii": {
    "kana": "たのしい",
    "kanji": "楽しい"
  },
  "Shiawase": {
    "kana": "しあわせ",
    "kanji": "幸せ"
  },
  "Kowai": {
    "kana": "こわい",
    "kanji": "怖い"
  },
  "Okotte iru": {
    "kana": "おこっている",
    "kanji": "怒っている"
  },
  "Iraira suru": {
    "kana": "イライラする"
  },
  "Shinpai shiteru": {
    "kana": "しんぱいしてる",
    "kanji": "心配してる"
  },
  "Tsukareta": {
    "kana": "つかれた",
    "kanji": "疲れた"
  },
  "Nemui": {
    "kana": "ねむい",
    "kanji": "眠い"
  },
  "Hazukashii": {
    "kana": "はずかしい",
    "kanji": "恥ずかしい"
  },
  "Daijoubu": {
    "kana": "だいじょうぶ",
    "kanji": "大丈夫"
  },
  "Kirai": {
    "kana": "きらい",
    "kanji": "嫌い"
  },
  "Suki": {
    "kana": "すき",
    "kanji": "好き"
  },
  "Komatta": {
    "kana": "こまった",
    "kanji": "困った"
  },
  "Nani": {
    "kana": "なに",
    "kanji": "何"
  },
  "Doko": {
    "kana": "どこ"
  },
  "Itsu": {
    "kana": "いつ"
  },
  "Dare": {
    "kana": "だれ",
    "kanji": "誰"
  },
  "Dore": {
    "kana": "どれ"
  },
  "Dono": {
    "kana": "どの"
  },
  "Doushite": {
    "kana": "どうして"
  },
  "Naze": {
    "kana": "なぜ"
  },
  "Dou": {
    "kana": "どう"
  },
  "Ikura": {
    "kana": "いくら"
  },
  "Ikutsu": {
    "kana": "いくつ"
  },
  "Nanji": {
    "kana": "なんじ",
    "kanji": "何時"
  },
  "Dochira": {
    "kana": "どちら"
  },
  "Dono kurai": {
    "kana": "どのくらい"
  },
  "Donna": {
    "kana": "どんな"
  },
  "Soshite": {
    "kana": "そして"
  },
  "Demo": {
    "kana": "でも"
  },
  "Dakara": {
    "kana": "だから"
  },
  "Sorekara": {
    "kana": "それから"
  },
  "Shikashi": {
    "kana": "しかし"
  },
  "Mata": {
    "kana": "また"
  },
  "Tatoeba": {
    "kana": "たとえば",
    "kanji": "例えば"
  },
  "Moshi": {
    "kana": "もし"
  },
  "Kedo": {
    "kana": "けど"
  },
  "Sore ni": {
    "kana": "それに"
  },
  "Sore demo": {
    "kana": "それでも"
  },
  "Suki da yo": {
    "kana": "すきだよ",
    "kanji": "好きだよ"
  },
  "Daisuki da yo": {
    "kana": "だいすきだよ",
    "kanji": "大好きだよ"
  },
  "Aishiteru": {
    "kana": "あいしてる",
    "kanji": "愛してる"
  },
  "Aitakatta": {
    "kana": "あいたかった",
    "kanji": "会いたかった"
  },
  "Issho ni itai": {
    "kana": "いっしょにいたい",
    "kanji": "一緒にいたい"
  },
  "Zutto issho ni itai": {
    "kana": "ずっといっしょにいたい",
    "kanji": "ずっと一緒にいたい"
  },
  "Dakishimetai": {
    "kana": "だきしめたい",
    "kanji": "抱きしめたい"
  },
  "Taisetsu da yo": {
    "kana": "たいせつだよ",
    "kanji": "大切だよ"
  }
};

let currentDeck="Subject", deckCards=[], reviewedCount=0, revealed=false;
let quizPool=[], quizIndex=0, score=0, quizQuestionCount=0, quizCategory="All";
let cardDirection=localStorage.getItem("jpBuddyCardDirection")==="english-to-romaji"?"english-to-romaji":"romaji-to-english";

function readLearnedWords(){
 try{
  const parsed=JSON.parse(localStorage.getItem("jpBuddyLearned")||"[]");
  return Array.isArray(parsed)?parsed.filter(x=>typeof x==="string"):[];
 }catch{return [];}
}
const learned=new Set(readLearnedWords());
const $=id=>document.getElementById(id);

function applyTheme(theme){
 document.documentElement.dataset.theme=theme;
 const dark=theme==="dark";
 $("themeToggle").textContent=dark?"☀️ Light mode":"🌙 Dark mode";
 $("themeToggle").setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");
 $("themeToggle").setAttribute("aria-pressed",String(dark));
}
const savedTheme=localStorage.getItem("jpBuddyTheme");
applyTheme(savedTheme==="dark"?"dark":"light");
$("themeToggle").addEventListener("click",()=>{
 const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
 localStorage.setItem("jpBuddyTheme",next);
 applyTheme(next);
});

function japaneseText(romaji){
 const entry=japaneseWriting[romaji];
 if(!entry)return "";
 return entry.kanji?`${entry.kana} · ${entry.kanji}`:entry.kana;
}
function updateDirectionButton(){
 const reverse=cardDirection==="english-to-romaji";
 $("cardDirectionButton").textContent=reverse?"Switch to Romaji → English":"Switch to English → Romaji";
 $("cardDirectionButton").setAttribute("aria-pressed",String(reverse));
}
$("cardDirectionButton").addEventListener("click",()=>{
 cardDirection=cardDirection==="romaji-to-english"?"english-to-romaji":"romaji-to-english";
 localStorage.setItem("jpBuddyCardDirection",cardDirection);
 updateDirectionButton();
 renderCard();
});
updateDirectionButton();

function save(){localStorage.setItem("jpBuddyLearned",JSON.stringify([...learned]));updateStats();}
function updateStats(){
 const knownCount=data.filter(x=>learned.has(x[1])).length;
 $("totalCount").textContent=data.length;
 $("learnedCount").textContent=knownCount;
 $("percentCount").textContent=Math.round(knownCount/data.length*100)+"%";
}
function showTab(name){
 document.querySelectorAll(".section").forEach(x=>x.classList.toggle("active",x.id===name));
 document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===name));
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));

function renderDecks(){
 $("deckGrid").innerHTML=decks.map(d=>{
  const items=data.filter(x=>x[0]===d);
  const known=items.filter(x=>learned.has(x[1])).length;
  return `<button class="deck" type="button" data-deck="${d}"><h3>${d}</h3><p>${deckDescriptions[d]}</p><span class="count">${items.length} cards · ${known} known</span></button>`;
 }).join("");
 document.querySelectorAll(".deck").forEach(b=>b.addEventListener("click",()=>startDeck(b.dataset.deck)));
}
function startDeck(deck){
 currentDeck=deck;
 deckCards=data.filter(x=>x[0]===deck).map(x=>[...x]);
 reviewedCount=0;
 $("deckSelect").value=deck;
 showTab("cards");
 renderCard();
}
function renderCard(){
 const done=deckCards.length===0;
 $("studyArea").hidden=done;
 $("deckComplete").hidden=!done;
 if(done){
  $("cardPosition").textContent="Deck complete";
  $("completionMessage").textContent=`You reviewed ${reviewedCount} cards in the ${currentDeck} deck. Your known-word progress has been saved.`;
  return;
 }
 const item=deckCards[0];
 const script=japaneseText(item[1]);
 const reverse=cardDirection==="english-to-romaji";
 revealed=false;
 $("cardLabel").textContent=reverse?"ENGLISH":"ROMAJI";
 $("cardWord").textContent=reverse?item[2]:item[1];
 $("cardScript").textContent=reverse?"":script;
 $("cardScript").hidden=reverse||!script;
 $("cardMeaning").textContent=reverse?item[1]:item[2];
 $("cardMeaningScript").textContent=reverse?script:"";
 $("cardMeaningScript").hidden=!reverse||!script;
 $("cardMeaning").style.display="none";
 $("cardMeaningScript").style.display="none";
 $("flashcard").classList.toggle("answer-romaji",reverse);
 $("cardHint").textContent=reverse?"Tap the card to reveal the romaji":"Tap the card to reveal the meaning";
 $("flipCard").textContent=reverse?"Reveal romaji":"Reveal meaning";
 $("flashcard").setAttribute("aria-label",reverse?"Reveal romaji for "+item[2]:"Reveal meaning for "+item[1]);
 $("ratingHint").textContent="Reveal the answer, then choose how well you remembered it.";
 ["gotIt","forgotIt","repeatIt"].forEach(id=>$(id).disabled=true);
 $("cardPosition").textContent=`Reviewed ${reviewedCount} · ${deckCards.length} left`;
 const total=reviewedCount+deckCards.length;
 $("cardProgress").style.width=(total?reviewedCount/total*100:0)+"%";
}
function flip(){
 if(!deckCards.length)return;
 revealed=!revealed;
 ["gotIt","forgotIt","repeatIt"].forEach(id=>$(id).disabled=!revealed);
 $("cardMeaning").style.display=revealed?"block":"none";
 $("cardMeaningScript").style.display=revealed&&!$("cardMeaningScript").hidden?"block":"none";
 $("cardHint").textContent=revealed?"Choose how well you remembered":"Tap the card to reveal the answer";
 $("flipCard").textContent=revealed?"Hide answer":(cardDirection==="english-to-romaji"?"Reveal romaji":"Reveal meaning");
}
function rateCard(rating){
 if(!deckCards.length)return;
 if(!revealed)return;
 const current=deckCards[0];
 if(rating==="known")learned.add(current[1]);
 if(rating==="forgot")learned.delete(current[1]);
 if(rating==="forgot")deckCards.push(current);
 if(rating==="repeat")deckCards.splice(Math.min(3,deckCards.length),0,current);
 deckCards.shift();
 reviewedCount++;
 save();
 renderDecks();
 renderList();
 renderCard();
}
$("flashcard").onclick=flip;
$("flashcard").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip();}};
$("flipCard").onclick=flip;
$("gotIt").onclick=()=>rateCard("known");
$("forgotIt").onclick=()=>rateCard("forgot");
$("repeatIt").onclick=()=>rateCard("repeat");
$("shuffleCards").onclick=()=>{for(let i=deckCards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deckCards[i],deckCards[j]]=[deckCards[j],deckCards[i]];}renderCard();};
$("restartDeck").onclick=()=>startDeck(currentDeck);
$("backToDecks").onclick=()=>showTab("decks");
$("deckSelect").innerHTML=decks.map(d=>`<option value="${d}">${d}</option>`).join("");
$("deckSelect").onchange=e=>startDeck(e.target.value);

function renderList(){
 const query=$("searchInput").value.toLowerCase();
 const category=$("categoryFilter").value;
 const rows=data.filter(x=>(category==="All"||x[0]===category)&&(x[1].toLowerCase().includes(query)||x[2].toLowerCase().includes(query)));
 $("vocabBody").innerHTML=rows.length?rows.map(x=>`<tr><td><b>${x[1]}</b></td><td>${x[2]}</td><td>${x[0]}</td><td><input class="learned" type="checkbox" data-word="${x[1]}" ${learned.has(x[1])?"checked":""} aria-label="Mark ${x[1]} learned"></td></tr>`).join(""):`<tr><td colspan="4" class="empty">No matching words found.</td></tr>`;
 document.querySelectorAll("[data-word]").forEach(c=>c.onchange=()=>{
  c.checked?learned.add(c.dataset.word):learned.delete(c.dataset.word);
  save();renderDecks();
 });
}
$("searchInput").oninput=renderList;
$("categoryFilter").onchange=renderList;

function shuffle(items){
 const copy=[...items];
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
 return copy;
}
function currentQuizItems(){return quizCategory==="All"?data:data.filter(x=>x[0]===quizCategory);}
function newQuiz(){
 quizPool=shuffle(currentQuizItems());
 quizIndex=0;
 score=0;
 quizQuestionCount=0;
 renderQuiz();
}
function renderQuiz(){
 const item=quizPool[quizIndex];
 if(!item){$("quizQuestion").textContent="No vocabulary is available for this topic.";return;}
 const meanings=[...new Set(currentQuizItems().map(x=>x[2]))];
 const distractors=shuffle(meanings.filter(meaning=>meaning!==item[2])).slice(0,3);
 const options=shuffle([item[2],...distractors]);
 $("quizCount").textContent=`QUESTION ${quizQuestionCount+1} · SCORE ${score}`;
 $("quizQuestion").textContent=`What does “${item[1]}” mean?`;
 $("quizFeedback").textContent="";
 $("quizFeedback").className="feedback";
 $("nextQuestion").disabled=true;
 $("nextQuestion").textContent="Next question";
 $("quizAnswers").innerHTML=options.map(option=>`<button type="button" class="quiz-answer">${option}</button>`).join("");
 document.querySelectorAll("#quizAnswers button").forEach(button=>button.onclick=()=>{
  document.querySelectorAll("#quizAnswers button").forEach(choice=>{choice.disabled=true;if(choice.textContent===item[2])choice.classList.add("correct-answer");});
  if(button.textContent===item[2]){
   score++;
   $("quizFeedback").textContent="Correct! Nice work.";
   $("quizFeedback").classList.add("correct-feedback");
  }else{
   button.classList.add("wrong-answer");
   $("quizFeedback").textContent=`Not quite — the answer is: ${item[2]}`;
   $("quizFeedback").classList.add("wrong-feedback");
  }
  quizQuestionCount++;
  $("quizCount").textContent=`QUESTION ${quizQuestionCount} ANSWERED · SCORE ${score}`;
  $("nextQuestion").disabled=false;
 });
}
$("nextQuestion").onclick=()=>{
 if(quizIndex<quizPool.length-1){quizIndex++;}
 else{quizPool=shuffle(currentQuizItems());quizIndex=0;}
 renderQuiz();
};
$("restartQuiz").onclick=newQuiz;
$("quizTopicSelect").innerHTML=["All",...decks].map(topic=>`<option value="${topic}">${topic==="All"?"All topics":topic}</option>`).join("");
$("quizTopicSelect").onchange=e=>{quizCategory=e.target.value;newQuiz();};

updateStats();
renderDecks();
renderList();
startDeck("Subject");
newQuiz();


// Built-in 18-track playlist. Put these audio files in assets/music/.
// The extension is detected by trying common web-audio formats, so the
// original file extension can remain unchanged.
const musicFolder = "assets/music/";
const musicExtensions = [".mp3", ".m4a", ".webm", ".ogg", ".wav", ".aac", ".opus", ".flac"];
const musicTracks = [
  { title: "Sunday in Blue", file: "you got a lot to finish. let's lock in - 001 Sunday in Blue [ym3vhEBCzkA]" },
  { title: "Velvet Afternoon", file: "you got a lot to finish. let's lock in - 002 Velvet Afternoon [ym3vhEBCzkA]" },
  { title: "Little by Little", file: "you got a lot to finish. let's lock in - 003 Little by Little [ym3vhEBCzkA]" },
  { title: "After the Rain", file: "you got a lot to finish. let's lock in - 004 After the Rain [ym3vhEBCzkA]" },
  { title: "Golden Hour", file: "you got a lot to finish. let's lock in - 005 Golden Hour [ym3vhEBCzkA]" },
  { title: "Midnight Stroll", file: "you got a lot to finish. let's lock in - 006 Midnight Stroll [ym3vhEBCzkA]" },
  { title: "Blueberry Skies", file: "you got a lot to finish. let's lock in - 007 Blueberry Skies [ym3vhEBCzkA]" },
  { title: "Coffee Break", file: "you got a lot to finish. let's lock in - 008 Coffee Break [ym3vhEBCzkA]" },
  { title: "Somewhere in June", file: "you got a lot to finish. let's lock in - 009 Somewhere in June [ym3vhEBCzkA]" },
  { title: "Soft Landing", file: "you got a lot to finish. let's lock in - 010 Soft Landing [ym3vhEBCzkA]" },
  { title: "Tokyo Memories", file: "you got a lot to finish. let's lock in - 011 Tokyo Memories [ym3vhEBCzkA]" },
  { title: "Slow Motion", file: "you got a lot to finish. let's lock in - 012 Slow Motion [ym3vhEBCzkA]" },
  { title: "Paper Lanterns", file: "you got a lot to finish. let's lock in - 013 Paper Lanterns [ym3vhEBCzkA]" },
  { title: "A Quiet Place", file: "you got a lot to finish. let's lock in - 014 A Quiet Place [ym3vhEBCzkA]" },
  { title: "Tangerine Dreams", file: "you got a lot to finish. let's lock in - 015 Tangerine Dreams [ym3vhEBCzkA]" },
  { title: "Last Summer", file: "you got a lot to finish. let's lock in - 016 Last Summer [ym3vhEBCzkA]" },
  { title: "Moonlit Avenue", file: "you got a lot to finish. let's lock in - 017 Moonlit Avenue [ym3vhEBCzkA]" },
  { title: "See You Tomorrow", file: "you got a lot to finish. let's lock in - 018 See You Tomorrow [ym3vhEBCzkA]" }
];

const musicToggleButton = $("musicToggleButton");
const previousMusicButton = $("previousMusicButton");
const nextMusicButton = $("nextMusicButton");
const musicTrackSelect = $("musicTrackSelect");
const backgroundAudio = $("backgroundAudio");
let currentMusicIndex = 0;
let currentExtensionIndex = 0;
let currentMusicSource = "";
let wantsMusicPlayback = false;

function setMusicStatus(message) {
  $("musicStatus").textContent = message;
}

function updateMusicButton(isPlaying) {
  musicToggleButton.textContent = isPlaying ? "♫ Pause music" : "♫ Play music";
  musicToggleButton.setAttribute("aria-pressed", String(isPlaying));
}

function getMusicSource() {
  const track = musicTracks[currentMusicIndex];
  return musicFolder + encodeURIComponent(track.file + musicExtensions[currentExtensionIndex]);
}

function populateMusicPlaylist() {
  musicTrackSelect.innerHTML = musicTracks
    .map((track, index) => `<option value="${index}">${String(index + 1).padStart(2, "0")} · ${track.title}</option>`)
    .join("");
  musicTrackSelect.value = "0";
}

function playCurrentTrack() {
  const track = musicTracks[currentMusicIndex];
  wantsMusicPlayback = true;
  updateMusicButton(false);

  // Resume the current song when paused; don't restart it from the beginning.
  if (backgroundAudio.src && backgroundAudio.dataset.trackIndex === String(currentMusicIndex)) {
    backgroundAudio.play().catch(handleMusicPlayError);
    return;
  }

  currentExtensionIndex = 0;
  currentMusicSource = getMusicSource();
  backgroundAudio.dataset.trackIndex = String(currentMusicIndex);
  backgroundAudio.src = currentMusicSource;
  backgroundAudio.load();
  setMusicStatus(`Loading ${track.title}…`);
  backgroundAudio.play().catch(handleMusicPlayError);
}

function handleMusicPlayError(error) {
  if (error && error.name === "NotAllowedError") {
    wantsMusicPlayback = false;
    updateMusicButton(false);
    setMusicStatus("Press Play music to start listening.");
  }
  // Missing files and unsupported formats are handled by the audio error event,
  // which tries the next common file extension.
}

function selectMusicTrack(index, autoplay = false) {
  currentMusicIndex = (index + musicTracks.length) % musicTracks.length;
  musicTrackSelect.value = String(currentMusicIndex);
  backgroundAudio.pause();
  backgroundAudio.removeAttribute("src");
  delete backgroundAudio.dataset.trackIndex;
  backgroundAudio.load();
  currentMusicSource = "";
  currentExtensionIndex = 0;
  wantsMusicPlayback = false;
  updateMusicButton(false);
  setMusicStatus(`Selected: ${musicTracks[currentMusicIndex].title}`);
  if (autoplay) playCurrentTrack();
}

musicToggleButton.addEventListener("click", () => {
  if (backgroundAudio.paused) {
    playCurrentTrack();
  } else {
    wantsMusicPlayback = false;
    backgroundAudio.pause();
    updateMusicButton(false);
    setMusicStatus(`Paused: ${musicTracks[currentMusicIndex].title}`);
  }
});

previousMusicButton.addEventListener("click", () => {
  selectMusicTrack(currentMusicIndex - 1, !backgroundAudio.paused);
});

nextMusicButton.addEventListener("click", () => {
  selectMusicTrack(currentMusicIndex + 1, !backgroundAudio.paused);
});

musicTrackSelect.addEventListener("change", (event) => {
  selectMusicTrack(Number(event.target.value), !backgroundAudio.paused);
});

backgroundAudio.addEventListener("play", () => {
  updateMusicButton(true);
  setMusicStatus(`Playing: ${musicTracks[currentMusicIndex].title}`);
});

backgroundAudio.addEventListener("pause", () => {
  updateMusicButton(false);
});

backgroundAudio.addEventListener("ended", () => {
  // Continue through the playlist and return to the first song after song 18.
  selectMusicTrack(currentMusicIndex + 1, true);
});

backgroundAudio.addEventListener("error", () => {
  if (!currentMusicSource) return;

  if (currentExtensionIndex < musicExtensions.length - 1) {
    currentExtensionIndex += 1;
    currentMusicSource = getMusicSource();
    backgroundAudio.src = currentMusicSource;
    backgroundAudio.load();
    if (wantsMusicPlayback) backgroundAudio.play().catch(handleMusicPlayError);
    return;
  }

  wantsMusicPlayback = false;
  updateMusicButton(false);
  setMusicStatus(`Couldn't find ${musicTracks[currentMusicIndex].title} in assets/music. Check its filename.`);
});

populateMusicPlaylist();
setMusicStatus("18 songs ready — press Play music");
