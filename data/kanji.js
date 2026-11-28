// ============================================================
//  KANJI N5 — HÁN TỰ (Marugoto A1)
// ============================================================
//  🔹 Cách thêm Kanji mới:
//     1. Copy một object mẫu bên dưới
//     2. Đổi id, điền character, onyomi, kunyomi, meanings...
//     3. Thêm ví dụ từ ghép
//     4. Save file → Refresh trang → Tự động xuất hiện!
//
//  📌 Mẫu:
//  {
//    id: "k_xxx",
//    character: "漢",
//    onyomi: "カン",
//    kunyomi: "",
//    meaning_vi: "nghĩa tiếng Việt",
//    meaning_en: "English meaning",
//    strokes: 13,
//    radical: "bộ thủ",
//    mnemonic_vi: "mẹo nhớ tiếng Việt",
//    mnemonic_en: "English mnemonic",
//    examples: [
//      { word: "漢字", reading: "かんじ", meaning_vi: "chữ Hán", meaning_en: "kanji" }
//    ],
//    lesson: 1,
//    level: "N5"
//  },
// ============================================================

window.KANJI_DATA = [
  {
    id: "k001", character: "日", onyomi: "ニチ、ジツ", kunyomi: "ひ、び、か",
    meaning_vi: "Ngày, mặt trời", meaning_en: "Day, sun",
    strokes: 4, radical: "日",
    mnemonic_vi: "Hình mặt trời (cửa sổ nhìn ra nắng)", mnemonic_en: "A window looking at the sun",
    examples: [
      { word: "日本", reading: "にほん", meaning_vi: "Nhật Bản", meaning_en: "Japan" },
      { word: "日曜日", reading: "にちようび", meaning_vi: "Chủ nhật", meaning_en: "Sunday" },
      { word: "毎日", reading: "まいにち", meaning_vi: "Mỗi ngày", meaning_en: "Every day" }
    ],
    lesson: 1, level: "N5"
  },
  {
    id: "k002", character: "本", onyomi: "ホン", kunyomi: "もと",
    meaning_vi: "Sách, gốc, nguồn", meaning_en: "Book, origin, base",
    strokes: 5, radical: "木",
    mnemonic_vi: "Cái cây (木) có gạch ở gốc = nguồn gốc", mnemonic_en: "A tree (木) with a line at the root = origin",
    examples: [
      { word: "日本", reading: "にほん", meaning_vi: "Nhật Bản", meaning_en: "Japan" },
      { word: "本", reading: "ほん", meaning_vi: "Sách", meaning_en: "Book" },
      { word: "日本語", reading: "にほんご", meaning_vi: "Tiếng Nhật", meaning_en: "Japanese language" }
    ],
    lesson: 1, level: "N5"
  },
  {
    id: "k003", character: "人", onyomi: "ジン、ニン", kunyomi: "ひと",
    meaning_vi: "Người", meaning_en: "Person, people",
    strokes: 2, radical: "人",
    mnemonic_vi: "Hình người đang bước đi", mnemonic_en: "A person walking with two legs",
    examples: [
      { word: "日本人", reading: "にほんじん", meaning_vi: "Người Nhật", meaning_en: "Japanese person" },
      { word: "一人", reading: "ひとり", meaning_vi: "Một người", meaning_en: "One person" },
      { word: "大人", reading: "おとな", meaning_vi: "Người lớn", meaning_en: "Adult" }
    ],
    lesson: 1, level: "N5"
  },
  {
    id: "k004", character: "大", onyomi: "ダイ、タイ", kunyomi: "おお（きい）",
    meaning_vi: "Lớn, to", meaning_en: "Big, large",
    strokes: 3, radical: "大",
    mnemonic_vi: "Người (人) giang hai tay = TO", mnemonic_en: "A person spreading arms wide = BIG",
    examples: [
      { word: "大きい", reading: "おおきい", meaning_vi: "To, lớn", meaning_en: "Big" },
      { word: "大学", reading: "だいがく", meaning_vi: "Đại học", meaning_en: "University" },
      { word: "大人", reading: "おとな", meaning_vi: "Người lớn", meaning_en: "Adult" }
    ],
    lesson: 2, level: "N5"
  },
  {
    id: "k005", character: "小", onyomi: "ショウ", kunyomi: "ちい（さい）、こ、お",
    meaning_vi: "Nhỏ, bé", meaning_en: "Small, little",
    strokes: 3, radical: "小",
    mnemonic_vi: "Vật bị chia nhỏ ra hai bên", mnemonic_en: "Something being divided into small pieces",
    examples: [
      { word: "小さい", reading: "ちいさい", meaning_vi: "Nhỏ, bé", meaning_en: "Small" },
      { word: "小学校", reading: "しょうがっこう", meaning_vi: "Trường tiểu học", meaning_en: "Elementary school" }
    ],
    lesson: 2, level: "N5"
  },
  {
    id: "k006", character: "一", onyomi: "イチ", kunyomi: "ひと（つ）",
    meaning_vi: "Một", meaning_en: "One",
    strokes: 1, radical: "一",
    mnemonic_vi: "Một gạch ngang = số 1", mnemonic_en: "One horizontal stroke = number 1",
    examples: [
      { word: "一つ", reading: "ひとつ", meaning_vi: "Một (cái)", meaning_en: "One (thing)" },
      { word: "一人", reading: "ひとり", meaning_vi: "Một người", meaning_en: "One person" },
      { word: "一月", reading: "いちがつ", meaning_vi: "Tháng 1", meaning_en: "January" }
    ],
    lesson: 3, level: "N5"
  },
  {
    id: "k007", character: "二", onyomi: "ニ", kunyomi: "ふた（つ）",
    meaning_vi: "Hai", meaning_en: "Two",
    strokes: 2, radical: "二",
    mnemonic_vi: "Hai gạch ngang = số 2", mnemonic_en: "Two horizontal strokes = number 2",
    examples: [
      { word: "二つ", reading: "ふたつ", meaning_vi: "Hai (cái)", meaning_en: "Two (things)" },
      { word: "二月", reading: "にがつ", meaning_vi: "Tháng 2", meaning_en: "February" }
    ],
    lesson: 3, level: "N5"
  },
  {
    id: "k008", character: "三", onyomi: "サン", kunyomi: "みっ（つ）",
    meaning_vi: "Ba", meaning_en: "Three",
    strokes: 3, radical: "一",
    mnemonic_vi: "Ba gạch ngang = số 3", mnemonic_en: "Three horizontal strokes = number 3",
    examples: [
      { word: "三つ", reading: "みっつ", meaning_vi: "Ba (cái)", meaning_en: "Three (things)" },
      { word: "三月", reading: "さんがつ", meaning_vi: "Tháng 3", meaning_en: "March" }
    ],
    lesson: 3, level: "N5"
  },
  {
    id: "k009", character: "月", onyomi: "ゲツ、ガツ", kunyomi: "つき",
    meaning_vi: "Tháng, mặt trăng", meaning_en: "Month, moon",
    strokes: 4, radical: "月",
    mnemonic_vi: "Hình mặt trăng lưỡi liềm", mnemonic_en: "A crescent moon shape",
    examples: [
      { word: "月曜日", reading: "げつようび", meaning_vi: "Thứ Hai", meaning_en: "Monday" },
      { word: "一月", reading: "いちがつ", meaning_vi: "Tháng 1", meaning_en: "January" },
      { word: "今月", reading: "こんげつ", meaning_vi: "Tháng này", meaning_en: "This month" }
    ],
    lesson: 3, level: "N5"
  },
  {
    id: "k010", character: "水", onyomi: "スイ", kunyomi: "みず",
    meaning_vi: "Nước", meaning_en: "Water",
    strokes: 4, radical: "水",
    mnemonic_vi: "Dòng nước chảy với những giọt bắn", mnemonic_en: "Water flowing with splashes",
    examples: [
      { word: "水", reading: "みず", meaning_vi: "Nước", meaning_en: "Water" },
      { word: "水曜日", reading: "すいようび", meaning_vi: "Thứ Tư", meaning_en: "Wednesday" }
    ],
    lesson: 3, level: "N5"
  },
  {
    id: "k011", character: "火", onyomi: "カ", kunyomi: "ひ",
    meaning_vi: "Lửa", meaning_en: "Fire",
    strokes: 4, radical: "火",
    mnemonic_vi: "Ngọn lửa cháy với tia lửa", mnemonic_en: "A flame with sparks",
    examples: [
      { word: "火曜日", reading: "かようび", meaning_vi: "Thứ Ba", meaning_en: "Tuesday" },
      { word: "花火", reading: "はなび", meaning_vi: "Pháo hoa", meaning_en: "Fireworks" }
    ],
    lesson: 3, level: "N5"
  },
  {
    id: "k012", character: "木", onyomi: "モク、ボク", kunyomi: "き、こ",
    meaning_vi: "Cây, gỗ", meaning_en: "Tree, wood",
    strokes: 4, radical: "木",
    mnemonic_vi: "Hình cái cây có thân và cành", mnemonic_en: "A tree with trunk and branches",
    examples: [
      { word: "木曜日", reading: "もくようび", meaning_vi: "Thứ Năm", meaning_en: "Thursday" },
      { word: "木", reading: "き", meaning_vi: "Cây", meaning_en: "Tree" }
    ],
    lesson: 4, level: "N5"
  },
  {
    id: "k013", character: "金", onyomi: "キン、コン", kunyomi: "かね、かな",
    meaning_vi: "Vàng, tiền", meaning_en: "Gold, money",
    strokes: 8, radical: "金",
    mnemonic_vi: "Nóc nhà (人) che kho vàng (王) dưới đất", mnemonic_en: "A roof sheltering gold nuggets underground",
    examples: [
      { word: "金曜日", reading: "きんようび", meaning_vi: "Thứ Sáu", meaning_en: "Friday" },
      { word: "お金", reading: "おかね", meaning_vi: "Tiền", meaning_en: "Money" }
    ],
    lesson: 4, level: "N5"
  },
  {
    id: "k014", character: "土", onyomi: "ド、ト", kunyomi: "つち",
    meaning_vi: "Đất", meaning_en: "Earth, soil",
    strokes: 3, radical: "土",
    mnemonic_vi: "Cây mọc lên (+) từ mặt đất (一)", mnemonic_en: "A plant sprouting (+) from the ground (一)",
    examples: [
      { word: "土曜日", reading: "どようび", meaning_vi: "Thứ Bảy", meaning_en: "Saturday" },
      { word: "土地", reading: "とち", meaning_vi: "Đất đai", meaning_en: "Land" }
    ],
    lesson: 4, level: "N5"
  },
  {
    id: "k015", character: "山", onyomi: "サン", kunyomi: "やま",
    meaning_vi: "Núi", meaning_en: "Mountain",
    strokes: 3, radical: "山",
    mnemonic_vi: "Hình ba ngọn núi nhấp nhô", mnemonic_en: "Three mountain peaks",
    examples: [
      { word: "山", reading: "やま", meaning_vi: "Núi", meaning_en: "Mountain" },
      { word: "富士山", reading: "ふじさん", meaning_vi: "Núi Phú Sĩ", meaning_en: "Mt. Fuji" }
    ],
    lesson: 5, level: "N5"
  },
  {
    id: "k016", character: "川", onyomi: "セン", kunyomi: "かわ",
    meaning_vi: "Sông", meaning_en: "River",
    strokes: 3, radical: "川",
    mnemonic_vi: "Ba dòng nước chảy song song", mnemonic_en: "Three streams flowing in parallel",
    examples: [
      { word: "川", reading: "かわ", meaning_vi: "Sông", meaning_en: "River" }
    ],
    lesson: 5, level: "N5"
  },
  {
    id: "k017", character: "学", onyomi: "ガク", kunyomi: "まな（ぶ）",
    meaning_vi: "Học", meaning_en: "Study, learn",
    strokes: 8, radical: "子",
    mnemonic_vi: "Đứa trẻ (子) dưới mái trường học tập", mnemonic_en: "A child (子) learning under a roof",
    examples: [
      { word: "学生", reading: "がくせい", meaning_vi: "Sinh viên", meaning_en: "Student" },
      { word: "大学", reading: "だいがく", meaning_vi: "Đại học", meaning_en: "University" },
      { word: "学校", reading: "がっこう", meaning_vi: "Trường học", meaning_en: "School" }
    ],
    lesson: 1, level: "N5"
  },
  {
    id: "k018", character: "生", onyomi: "セイ、ショウ", kunyomi: "い（きる）、う（まれる）、なま",
    meaning_vi: "Sống, sinh ra, tươi", meaning_en: "Life, birth, raw",
    strokes: 5, radical: "生",
    mnemonic_vi: "Cây non (mầm) mọc lên từ đất = sự sống", mnemonic_en: "A sprout growing from earth = life",
    examples: [
      { word: "学生", reading: "がくせい", meaning_vi: "Sinh viên", meaning_en: "Student" },
      { word: "先生", reading: "せんせい", meaning_vi: "Giáo viên", meaning_en: "Teacher" },
      { word: "生まれる", reading: "うまれる", meaning_vi: "Được sinh ra", meaning_en: "To be born" }
    ],
    lesson: 1, level: "N5"
  },
  {
    id: "k019", character: "先", onyomi: "セン", kunyomi: "さき",
    meaning_vi: "Trước, đầu tiên", meaning_en: "Before, ahead, previous",
    strokes: 6, radical: "儿",
    mnemonic_vi: "Người đi (儿) phía trước, dẫn đầu", mnemonic_en: "A person walking ahead, leading the way",
    examples: [
      { word: "先生", reading: "せんせい", meaning_vi: "Giáo viên", meaning_en: "Teacher" },
      { word: "先週", reading: "せんしゅう", meaning_vi: "Tuần trước", meaning_en: "Last week" }
    ],
    lesson: 1, level: "N5"
  },
  {
    id: "k020", character: "食", onyomi: "ショク、ジキ", kunyomi: "た（べる）、く（う）",
    meaning_vi: "Ăn, thức ăn", meaning_en: "Eat, food",
    strokes: 9, radical: "食",
    mnemonic_vi: "Nắp (人) đậy bát cơm (良) = đồ ăn", mnemonic_en: "A lid covering a bowl of rice = food",
    examples: [
      { word: "食べる", reading: "たべる", meaning_vi: "Ăn", meaning_en: "To eat" },
      { word: "食べ物", reading: "たべもの", meaning_vi: "Đồ ăn", meaning_en: "Food" },
      { word: "朝食", reading: "ちょうしょく", meaning_vi: "Bữa sáng", meaning_en: "Breakfast" }
    ],
    lesson: 3, level: "N5"
  }
];
