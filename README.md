# 🎌 Nihongo N5 — Học Tiếng Nhật N5

Website học tiếng Nhật trình độ N5, dựa trên giáo trình **Marugoto A1** (Japan Foundation).

## ✨ Tính năng

- 📝 **Từ vựng** — Danh sách + Flashcard, lọc theo bài/chủ đề
- 📖 **Ngữ pháp** — Mẫu câu N5 với giải thích chi tiết + ví dụ
- 🈶 **Kanji** — 20 Kanji N5 cơ bản với mẹo nhớ, nét viết, từ ghép
- ❓ **Quiz** — Trắc nghiệm (từ vựng, kanji, hỗn hợp)
- 🔄 **Spaced Repetition** — Ôn tập theo thuật toán SM-2 (giống Anki)
- 🌐 **Song ngữ** — Giao diện Việt / English, chuyển đổi 1 click
- 📱 **Responsive** — Hoạt động tốt trên PC và điện thoại
- ⚡ **Siêu nhẹ** — Không cần server, mở file là chạy

## 🚀 Cách chạy

### Cách 1: Mở trực tiếp (cần server nhẹ)
Do trình duyệt chặn file JS khi mở từ `file://`, bạn cần dùng một server nhẹ:

```bash
# Python (có sẵn trên hầu hết máy)
cd japanese-n5
python -m http.server 8080

# Hoặc dùng Node.js
npx serve .

# Hoặc dùng VS Code extension "Live Server"
```

Rồi mở: **http://localhost:8080**

### Cách 2: Đưa lên mạng bằng Render Static Site (Miễn phí, mở mọi lúc)
1. Đẩy thư mục `japanese-n5` lên một repo **GitHub** (Public hoặc Private đều được).
2. Vào [Render](https://render.com) → **New +** → **Static Site** (hoặc dùng **Blueprint** với file `render.yaml` có sẵn).
3. Chọn repo GitHub của bạn, điền:
   - **Build Command**: để trống
   - **Publish Directory**: `.`
4. Bấm **Create Static Site** → chờ ~30 giây là có link `https://ten-web.onrender.com` dùng trên cả điện thoại lẫn máy tính.

### Cách 3: VS Code Live Server
1. Cài extension **Live Server** trong VS Code
2. Chuột phải vào `index.html` → **Open with Live Server**

## 📌 Cách thêm dữ liệu mới

### Thêm từ vựng
Mở file `data/vocabulary.js`, thêm vào cuối mảng:

```javascript
{
  id: "v_xxx",           // ID unique (bắt buộc)
  word: "ともだち",        // Từ bằng hiragana/katakana
  kanji: "友達",          // Kanji (để '' nếu không có)
  reading: "ともだち",     // Cách đọc
  meaning_vi: "Bạn bè",  // Nghĩa tiếng Việt
  meaning_en: "Friend",  // Nghĩa tiếng Anh
  example_ja: "ともだちと あそびます。",  // Câu ví dụ
  example_vi: "Tôi chơi với bạn.",       // Dịch Việt
  example_en: "I play with friends.",     // Dịch Anh
  lesson: 2,             // Số bài (1-9)
  topic: "watashi",      // ID chủ đề (xem topics.js)
  pos: "n"               // Từ loại: n/v/adj/adv/phr
},
```

### Thêm ngữ pháp
Mở file `data/grammar.js`, thêm vào cuối mảng:

```javascript
{
  id: "g_xxx",
  pattern: "〜てください",
  meaning_vi: "Hãy làm ~",
  meaning_en: "Please do ~",
  explanation_vi: "Dùng để yêu cầu lịch sự...",
  explanation_en: "Used for polite requests...",
  formation_vi: "Động từ thể て + ください",
  formation_en: "Verb て-form + ください",
  examples: [
    { ja: "ここに すわって ください。", vi: "Hãy ngồi đây.", en: "Please sit here." }
  ],
  lesson: 4,
  topic: "ie",
  level: "N5"
},
```

### Thêm Kanji
Mở file `data/kanji.js`, thêm vào cuối mảng:

```javascript
{
  id: "k_xxx",
  character: "口",
  onyomi: "コウ、ク",
  kunyomi: "くち",
  meaning_vi: "Miệng",
  meaning_en: "Mouth",
  strokes: 3,
  radical: "口",
  mnemonic_vi: "Hình cái miệng mở ra",
  mnemonic_en: "An open mouth shape",
  examples: [
    { word: "入口", reading: "いりぐち", meaning_vi: "Lối vào", meaning_en: "Entrance" }
  ],
  lesson: 5,
  level: "N5"
},
```

### Thêm chủ đề/bài học mới
Mở file `data/topics.js`, thêm vào cuối mảng:

```javascript
{
  id: "new_topic",      // ID unique
  lesson: 10,
  title_ja: "しごと",
  title_vi: "Công việc",
  title_en: "Work",
  desc_vi: "Mô tả tiếng Việt",
  desc_en: "English description",
  icon: "💼"
},
```

## 📁 Cấu trúc project

```
japanese-n5/
├── index.html          ← Trang chính
├── README.md           ← File này
├── css/
│   └── style.css       ← Toàn bộ CSS
├── js/
│   ├── app.js          ← Vue 3 app + components
│   ├── i18n.js         ← Hệ thống đa ngôn ngữ
│   └── sr.js           ← Spaced Repetition (SM-2)
└── data/
    ├── topics.js       ← Danh sách chủ đề/bài học
    ├── vocabulary.js   ← Từ vựng (90 từ)
    ├── grammar.js      ← Ngữ pháp (19 mẫu)
    └── kanji.js        ← Kanji (20 chữ)
```

## 🔧 Công nghệ

- **Vue 3** (CDN, không cần build)
- **Vue Router 4** (hash-based routing)
- **localStorage** (lưu tiến trình học)
- **SM-2 Algorithm** (Spaced Repetition như Anki)
- **Vanilla CSS** (responsive, Japanese-inspired design)
- Không cần Node.js, không cần npm install!

## 💡 Lưu ý

- **Tiến trình học** được lưu trong trình duyệt (localStorage). Nếu xóa cache trình duyệt, tiến trình sẽ mất.
- **Thêm dữ liệu** chỉ cần sửa file JS → save → refresh trang. Mục mới sẽ tự động xuất hiện!
- **ID phải unique** — mỗi từ vựng/ngữ pháp/kanji cần có id riêng.
