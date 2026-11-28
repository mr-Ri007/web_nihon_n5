// ============================================================
//  NGỮ PHÁP N5 — GRAMMAR (Marugoto A1 Starter)
// ============================================================
//  🔹 Cách thêm mẫu ngữ pháp mới:
//     1. Copy một object mẫu bên dưới
//     2. Đổi id (phải unique), điền pattern, meaning, explanation...
//     3. Thêm ít nhất 2 ví dụ
//     4. Save file → Refresh trang → Tự động xuất hiện!
//
//  📌 Mẫu:
//  {
//    id: "g_xxx",
//    pattern: "〜は 〜です",
//    meaning_vi: "~ là ~",
//    meaning_en: "~ is ~",
//    explanation_vi: "Giải thích tiếng Việt...",
//    explanation_en: "English explanation...",
//    formation_vi: "Cách chia: ...",
//    formation_en: "Formation: ...",
//    examples: [
//      { ja: "...", vi: "...", en: "..." }
//    ],
//    lesson: 1,
//    topic: "nihongo",
//    level: "N5"
//  },
// ============================================================

window.GRAMMAR_DATA = [

  // ─── TOPIC 1: にほんご ───

  {
    id: "g001",
    pattern: "〜は 〜です",
    meaning_vi: "~ là ~",
    meaning_en: "~ is ~",
    explanation_vi: "Dùng để giới thiệu hoặc mô tả. 「は」(đọc là 'wa') là trợ từ chủ đề, 「です」là động từ tobe lịch sự.",
    explanation_en: "Used to introduce or describe something. 「は」(pronounced 'wa') marks the topic, 「です」is the polite copula (to be).",
    formation_vi: "Danh từ + は + Danh từ/Tính từ + です",
    formation_en: "Noun + は + Noun/Adjective + です",
    examples: [
      { ja: "わたしは マリアです。", vi: "Tôi là Maria.", en: "I am Maria." },
      { ja: "これは ほんです。", vi: "Đây là quyển sách.", en: "This is a book." },
      { ja: "やまださんは せんせいです。", vi: "Anh Yamada là giáo viên.", en: "Mr. Yamada is a teacher." }
    ],
    lesson: 1, topic: "nihongo", level: "N5"
  },
  {
    id: "g002",
    pattern: "〜は 〜じゃないです",
    meaning_vi: "~ không phải là ~",
    meaning_en: "~ is not ~",
    explanation_vi: "Dạng phủ định của 「〜は〜です」. 「じゃないです」hoặc「ではありません」(lịch sự hơn) nghĩa là 'không phải'.",
    explanation_en: "Negative form of 「〜は〜です」. 「じゃないです」or the more formal「ではありません」means 'is not'.",
    formation_vi: "Danh từ + は + Danh từ + じゃないです",
    formation_en: "Noun + は + Noun + じゃないです",
    examples: [
      { ja: "わたしは がくせいじゃないです。", vi: "Tôi không phải là sinh viên.", en: "I am not a student." },
      { ja: "これは コーヒーじゃないです。", vi: "Đây không phải là cà phê.", en: "This is not coffee." }
    ],
    lesson: 1, topic: "nihongo", level: "N5"
  },
  {
    id: "g003",
    pattern: "〜は 〜ですか",
    meaning_vi: "~ có phải là ~ không?",
    meaning_en: "Is ~ ...?",
    explanation_vi: "Thêm「か」vào cuối câu để tạo câu hỏi. Ngữ điệu đi lên cuối câu.",
    explanation_en: "Add「か」at the end of a statement to form a question. Intonation rises at the end.",
    formation_vi: "Câu khẳng định + か",
    formation_en: "Statement + か",
    examples: [
      { ja: "たなかさんは にほんじんですか。", vi: "Anh Tanaka có phải là người Nhật không?", en: "Is Mr. Tanaka Japanese?" },
      { ja: "これは なんですか。", vi: "Đây là cái gì?", en: "What is this?" }
    ],
    lesson: 1, topic: "nihongo", level: "N5"
  },
  {
    id: "g004",
    pattern: "〜の〜",
    meaning_vi: "~ của ~ / ~ thuộc ~",
    meaning_en: "~'s ~ / ~ of ~",
    explanation_vi: "Trợ từ「の」nối hai danh từ, thể hiện quan hệ sở hữu hoặc thuộc tính.",
    explanation_en: "The particle「の」connects two nouns, showing possession or attribution.",
    formation_vi: "Danh từ 1 + の + Danh từ 2",
    formation_en: "Noun1 + の + Noun2",
    examples: [
      { ja: "わたしの かばんです。", vi: "Đây là túi của tôi.", en: "This is my bag." },
      { ja: "にほんごの ほんです。", vi: "Đây là sách tiếng Nhật.", en: "This is a Japanese book." },
      { ja: "とうきょうだいがくの がくせいです。", vi: "Tôi là sinh viên đại học Tokyo.", en: "I am a Tokyo University student." }
    ],
    lesson: 1, topic: "nihongo", level: "N5"
  },

  // ─── TOPIC 2: わたし ───

  {
    id: "g005",
    pattern: "〜が すきです",
    meaning_vi: "Thích ~",
    meaning_en: "Like ~",
    explanation_vi: "Dùng để nói về sở thích. Trợ từ「が」đánh dấu đối tượng được thích.",
    explanation_en: "Used to express likes. The particle「が」marks the object of affection.",
    formation_vi: "Danh từ + が + すきです",
    formation_en: "Noun + が + すきです",
    examples: [
      { ja: "おんがくが すきです。", vi: "Tôi thích âm nhạc.", en: "I like music." },
      { ja: "にほんの たべものが すきです。", vi: "Tôi thích đồ ăn Nhật.", en: "I like Japanese food." },
      { ja: "スポーツが すきじゃないです。", vi: "Tôi không thích thể thao.", en: "I don't like sports." }
    ],
    lesson: 2, topic: "watashi", level: "N5"
  },
  {
    id: "g006",
    pattern: "〜を します",
    meaning_vi: "Làm ~",
    meaning_en: "To do ~",
    explanation_vi: "Dùng「します」để diễn tả việc làm hoạt động nào đó. Trợ từ「を」đánh dấu đối tượng của hành động.",
    explanation_en: "Use「します」to express doing an activity. The particle「を」marks the object of the action.",
    formation_vi: "Danh từ + を + します",
    formation_en: "Noun + を + します",
    examples: [
      { ja: "サッカーを します。", vi: "Tôi chơi bóng đá.", en: "I play soccer." },
      { ja: "べんきょうを します。", vi: "Tôi học bài.", en: "I study." },
      { ja: "りょうりを します。", vi: "Tôi nấu ăn.", en: "I cook." }
    ],
    lesson: 2, topic: "watashi", level: "N5"
  },

  // ─── TOPIC 3: たべもの ───

  {
    id: "g007",
    pattern: "〜を たべます / のみます",
    meaning_vi: "Ăn ~ / Uống ~",
    meaning_en: "To eat ~ / To drink ~",
    explanation_vi: "Trợ từ「を」đánh dấu đối tượng trực tiếp. Dùng với động từ ăn uống.",
    explanation_en: "The particle「を」marks the direct object. Used with eating/drinking verbs.",
    formation_vi: "Danh từ + を + たべます/のみます",
    formation_en: "Noun + を + たべます/のみます",
    examples: [
      { ja: "あさごはんを たべます。", vi: "Tôi ăn sáng.", en: "I eat breakfast." },
      { ja: "コーヒーを のみます。", vi: "Tôi uống cà phê.", en: "I drink coffee." },
      { ja: "にくを たべません。", vi: "Tôi không ăn thịt.", en: "I don't eat meat." }
    ],
    lesson: 3, topic: "tabemono", level: "N5"
  },
  {
    id: "g008",
    pattern: "〜が ほしいです",
    meaning_vi: "Muốn có ~",
    meaning_en: "Want ~",
    explanation_vi: "Dùng để nói muốn sở hữu một vật gì đó. Trợ từ「が」đánh dấu vật muốn có.",
    explanation_en: "Used to say you want to have something. The particle「が」marks the desired object.",
    formation_vi: "Danh từ + が + ほしいです",
    formation_en: "Noun + が + ほしいです",
    examples: [
      { ja: "みずが ほしいです。", vi: "Tôi muốn nước.", en: "I want water." },
      { ja: "あたらしい パソコンが ほしいです。", vi: "Tôi muốn máy tính mới.", en: "I want a new computer." }
    ],
    lesson: 3, topic: "tabemono", level: "N5"
  },
  {
    id: "g009",
    pattern: "〜ませんか",
    meaning_vi: "~ không? (mời)",
    meaning_en: "Won't you ~? / Would you like to ~?",
    explanation_vi: "Dùng để mời ai đó làm gì. Thể phủ định lịch sự + か thể hiện lời mời nhẹ nhàng.",
    explanation_en: "Used to invite someone to do something. Polite negative + か expresses a gentle invitation.",
    formation_vi: "Động từ thể ます bỏ ます + ませんか",
    formation_en: "Verb masu-stem + ませんか",
    examples: [
      { ja: "いっしょに おちゃを のみませんか。", vi: "Cùng uống trà không?", en: "Would you like to have tea together?" },
      { ja: "えいがを みませんか。", vi: "Xem phim không?", en: "Would you like to watch a movie?" }
    ],
    lesson: 3, topic: "tabemono", level: "N5"
  },

  // ─── TOPIC 4: いえ ───

  {
    id: "g010",
    pattern: "〜に 〜が あります / います",
    meaning_vi: "Ở ~ có ~",
    meaning_en: "There is/are ~ at/in ~",
    explanation_vi: "「あります」dùng cho vật vô sinh, 「います」dùng cho sinh vật. Trợ từ「に」chỉ nơi chốn.",
    explanation_en: "「あります」for inanimate objects, 「います」for living things. Particle「に」marks location.",
    formation_vi: "Nơi chốn + に + Vật/Người + が + あります/います",
    formation_en: "Place + に + Thing/Person + が + あります/います",
    examples: [
      { ja: "つくえの うえに ほんが あります。", vi: "Trên bàn có quyển sách.", en: "There is a book on the desk." },
      { ja: "にわに ねこが います。", vi: "Trong vườn có con mèo.", en: "There is a cat in the garden." },
      { ja: "へやに テレビが あります。", vi: "Trong phòng có TV.", en: "There is a TV in the room." }
    ],
    lesson: 4, topic: "ie", level: "N5"
  },
  {
    id: "g011",
    pattern: "〜は 〜に あります / います",
    meaning_vi: "~ ở ~",
    meaning_en: "~ is at/in ~",
    explanation_vi: "Dùng khi muốn nói một vật/người ở đâu. Chủ đề đi trước, vị trí đi sau「に」.",
    explanation_en: "Used to state where something/someone is. Topic comes first, location follows「に」.",
    formation_vi: "Vật/Người + は + Nơi chốn + に + あります/います",
    formation_en: "Thing/Person + は + Place + に + あります/います",
    examples: [
      { ja: "ほんは つくえの うえに あります。", vi: "Sách ở trên bàn.", en: "The book is on the desk." },
      { ja: "ねこは にわに います。", vi: "Con mèo ở trong vườn.", en: "The cat is in the garden." }
    ],
    lesson: 4, topic: "ie", level: "N5"
  },

  // ─── TOPIC 5: せいかつ ───

  {
    id: "g012",
    pattern: "〜に 〜ます",
    meaning_vi: "~ vào lúc ~ (thời gian)",
    meaning_en: "At ~ (time), do ~",
    explanation_vi: "Trợ từ「に」đi sau thời gian cụ thể (giờ, thứ, ngày). Không dùng「に」với きょう、あした、まいにち...",
    explanation_en: "Particle「に」follows specific times (hours, days). Don't use「に」with きょう, あした, まいにち...",
    formation_vi: "Thời gian + に + Động từ",
    formation_en: "Time + に + Verb",
    examples: [
      { ja: "7じに おきます。", vi: "Tôi thức dậy lúc 7 giờ.", en: "I wake up at 7." },
      { ja: "にちようびに やすみます。", vi: "Chủ nhật tôi nghỉ.", en: "I rest on Sunday." },
      { ja: "12じに ひるごはんを たべます。", vi: "Tôi ăn trưa lúc 12 giờ.", en: "I eat lunch at 12." }
    ],
    lesson: 5, topic: "seikatsu", level: "N5"
  },
  {
    id: "g013",
    pattern: "〜から 〜まで",
    meaning_vi: "Từ ~ đến ~",
    meaning_en: "From ~ to ~",
    explanation_vi: "「から」= từ, 「まで」= đến. Dùng cho thời gian hoặc địa điểm.",
    explanation_en: "「から」= from, 「まで」= to/until. Used for time or place.",
    formation_vi: "Thời gian/Nơi 1 + から + Thời gian/Nơi 2 + まで",
    formation_en: "Time/Place 1 + から + Time/Place 2 + まで",
    examples: [
      { ja: "9じから 5じまで はたらきます。", vi: "Tôi làm việc từ 9 giờ đến 5 giờ.", en: "I work from 9 to 5." },
      { ja: "げつようびから きんようびまで がっこうに いきます。", vi: "Tôi đi học từ thứ Hai đến thứ Sáu.", en: "I go to school from Monday to Friday." }
    ],
    lesson: 5, topic: "seikatsu", level: "N5"
  },
  {
    id: "g014",
    pattern: "〜で 〜ます",
    meaning_vi: "~ bằng ~ / ~ ở ~ (phương tiện/nơi chốn)",
    meaning_en: "By/at ~ do ~ (means/place of action)",
    explanation_vi: "Trợ từ「で」chỉ phương tiện (bằng xe bus) hoặc nơi diễn ra hành động (ở nhà).",
    explanation_en: "Particle「で」indicates means (by bus) or place of action (at home).",
    formation_vi: "Phương tiện/Nơi chốn + で + Động từ",
    formation_en: "Means/Place + で + Verb",
    examples: [
      { ja: "バスで がっこうに いきます。", vi: "Tôi đi đến trường bằng xe bus.", en: "I go to school by bus." },
      { ja: "うちで べんきょうします。", vi: "Tôi học ở nhà.", en: "I study at home." },
      { ja: "はしで たべます。", vi: "Tôi ăn bằng đũa.", en: "I eat with chopsticks." }
    ],
    lesson: 5, topic: "seikatsu", level: "N5"
  },

  // ─── TOPIC 6: やすみのひ ───

  {
    id: "g015",
    pattern: "〜ましょう",
    meaning_vi: "Hãy cùng ~ nào!",
    meaning_en: "Let's ~!",
    explanation_vi: "Dùng để rủ ai đó cùng làm gì. Thể hiện lời đề nghị tích cực.",
    explanation_en: "Used to suggest doing something together. Expresses a positive proposal.",
    formation_vi: "Động từ thể ます bỏ ます + ましょう",
    formation_en: "Verb masu-stem + ましょう",
    examples: [
      { ja: "いっしょに いきましょう。", vi: "Hãy cùng đi nào!", en: "Let's go together!" },
      { ja: "ひるごはんを たべましょう。", vi: "Hãy ăn trưa nào!", en: "Let's eat lunch!" }
    ],
    lesson: 6, topic: "yasumi", level: "N5"
  },
  {
    id: "g016",
    pattern: "〜たいです",
    meaning_vi: "Muốn làm ~",
    meaning_en: "Want to ~",
    explanation_vi: "Dùng để nói muốn làm hành động nào đó. Chia từ thể ます: bỏ ます + たいです.",
    explanation_en: "Used to express wanting to do an action. Conjugate from masu-form: drop ます + たいです.",
    formation_vi: "Động từ thể ます bỏ ます + たいです",
    formation_en: "Verb masu-stem + たいです",
    examples: [
      { ja: "にほんに いきたいです。", vi: "Tôi muốn đi Nhật.", en: "I want to go to Japan." },
      { ja: "すしを たべたいです。", vi: "Tôi muốn ăn sushi.", en: "I want to eat sushi." },
      { ja: "にほんごを はなしたいです。", vi: "Tôi muốn nói tiếng Nhật.", en: "I want to speak Japanese." }
    ],
    lesson: 6, topic: "yasumi", level: "N5"
  },

  // ─── TOPIC 7-8: まち & かいもの ───

  {
    id: "g017",
    pattern: "〜に いきます / きます / かえります",
    meaning_vi: "Đi đến ~ / Đến ~ / Về ~",
    meaning_en: "Go to ~ / Come to ~ / Return to ~",
    explanation_vi: "Trợ từ「に」sau danh từ chỉ nơi đến với các động từ di chuyển.",
    explanation_en: "Particle「に」after a noun indicating destination with movement verbs.",
    formation_vi: "Nơi đến + に + いきます/きます/かえります",
    formation_en: "Destination + に + いきます/きます/かえります",
    examples: [
      { ja: "えきに いきます。", vi: "Tôi đi đến ga.", en: "I go to the station." },
      { ja: "にほんに きました。", vi: "Tôi đã đến Nhật Bản.", en: "I came to Japan." },
      { ja: "うちに かえります。", vi: "Tôi về nhà.", en: "I go home." }
    ],
    lesson: 7, topic: "machi", level: "N5"
  },
  {
    id: "g018",
    pattern: "いくらですか",
    meaning_vi: "Bao nhiêu tiền?",
    meaning_en: "How much is it?",
    explanation_vi: "Câu hỏi về giá tiền. Dùng khi mua sắm.",
    explanation_en: "Question about price. Used when shopping.",
    formation_vi: "(Vật) + は + いくらですか",
    formation_en: "(Item) + は + いくらですか",
    examples: [
      { ja: "これは いくらですか。", vi: "Cái này bao nhiêu tiền?", en: "How much is this?" },
      { ja: "この ほんは いくらですか。", vi: "Quyển sách này bao nhiêu?", en: "How much is this book?" }
    ],
    lesson: 8, topic: "kaimono", level: "N5"
  },
  {
    id: "g019",
    pattern: "〜を ください",
    meaning_vi: "Cho tôi ~",
    meaning_en: "Please give me ~",
    explanation_vi: "Dùng khi muốn yêu cầu hoặc mua một vật gì đó. Rất thông dụng khi mua sắm hoặc gọi món.",
    explanation_en: "Used to request or buy something. Very common when shopping or ordering food.",
    formation_vi: "Danh từ + を + ください",
    formation_en: "Noun + を + ください",
    examples: [
      { ja: "みずを ください。", vi: "Cho tôi nước.", en: "Water, please." },
      { ja: "これを ください。", vi: "Cho tôi cái này.", en: "This one, please." },
      { ja: "メニューを ください。", vi: "Cho tôi thực đơn.", en: "The menu, please." }
    ],
    lesson: 8, topic: "kaimono", level: "N5"
  }
];
