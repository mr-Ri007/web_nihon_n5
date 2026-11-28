// ============================================================
//  JAPANESE SPEECH ENGINE (Web Speech API + Bunsetsu Tokenizer)
//  Tối ưu ngắt nhịp tự nhiên như người bản xứ
// ============================================================

window.Speech = {
  isSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  },

  formatJapaneseSpeechText(rawText) {
    if (!rawText) return '';
    let text = rawText.trim();

    // Nếu chỉ là từ đơn ngắn, đọc liền mạch không chèn dấu ngắt
    if (text.length <= 6 && !text.includes(' ') && !/[、。]/.test(text)) {
      return text;
    }

    // 1. Trạng từ thời gian & liên từ mở đầu câu
    const timeKeywords = [
      'きょうは', 'きょう', 'きのうは', 'きのう', 'あしたは', 'あした',
      'まいあさは', 'まいあさ', 'まいばんは', 'まいばん', 'まいにち',
      'こんしゅうは', 'こんしゅう', 'らいしゅうは', 'らいしゅう', 'せんしゅうは', 'せんしゅう',
      '毎朝', '毎晩', '毎日', '今日', '昨日', '明日', '今週', '来週', '先週',
      'そして', 'それでは', 'では', 'それから'
    ];
    for (const kw of timeKeywords) {
      const regex = new RegExp(`^(${kw})(?!、)`, 'g');
      if (regex.test(text)) {
        text = text.replace(regex, '$1、');
        break;
      }
    }

    // 2. Mệnh đề phụ: から, ので, けれども, けど
    text = text.replace(/(から|ので|けれども|けど)(?!、)/g, '$1、');

    // 3. Trợ từ chủ ngữ / chủ đề: は, が
    text = text.replace(/([^、。\s]{2,})([はが])(?!、)/g, '$1$2、');

    // 4. Bổ ngữ nơi chốn / phương tiện: で, に, へ
    text = text.replace(/([^、。\s]{3,})([でにへ])(?!、)/g, '$1$2、');

    // Dọn dẹp dấu phẩy thừa
    text = text.replace(/、+/g, '、');
    return text;
  },

  speak(text, rate = 0.85) {
    if (!this.isSupported() || !text) return;
    window.speechSynthesis.cancel();

    const naturalText = this.formatJapaneseSpeechText(text);
    const utterance = new SpeechSynthesisUtterance(naturalText);
    utterance.lang = 'ja-JP';
    utterance.rate = rate;

    const voices = window.speechSynthesis.getVoices();
    const jaVoice = voices.find(v => v.lang === 'ja-JP' || v.lang.startsWith('ja'));
    if (jaVoice) {
      utterance.voice = jaVoice;
    }

    window.speechSynthesis.speak(utterance);
  },

  stop() {
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
  }
};
