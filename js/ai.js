// ============================================================
//  GEMINI AI GRADER — Chấm bài dịch Nhật <-> Việt qua REST API
//  Không cần thư viện ngoài, chỉ dùng fetch() có sẵn
// ============================================================

window.AIGrader = {
  KEY_STORAGE: 'nihongo_gemini_key',
  MODELS: ['gemini-3.8-flash', 'gemini-2.5-flash'],

  getApiKey() {
    return (localStorage.getItem(this.KEY_STORAGE) || '').trim();
  },

  setApiKey(key) {
    const clean = (key || '').trim();
    if (clean) {
      localStorage.setItem(this.KEY_STORAGE, clean);
    } else {
      localStorage.removeItem(this.KEY_STORAGE);
    }
  },

  hasKey() {
    return this.getApiKey().length > 0;
  },

  async callGemini(prompt) {
    const apiKey = this.getApiKey();
    if (!apiKey) throw new Error('NO_API_KEY');

    let lastError = null;

    for (const model of this.MODELS) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json'
          }
        })
      });

      if (res.ok) {
        return await res.json();
      }

      let msg = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson?.error?.message) msg = errJson.error.message;
      } catch (_) {}

      lastError = new Error(msg);
      const isModelIssue = res.status === 404 || /no longer available|not found/i.test(msg);
      if (!isModelIssue) throw lastError;
    }

    // Dynamic fallback: query available models for this key
    try {
      const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
      if (listRes.ok) {
        const listJson = await listRes.json();
        const flashModel = (listJson.models || []).find(m =>
          (m.supportedGenerationMethods || []).includes('generateContent') &&
          /flash/i.test(m.name)
        ) || (listJson.models || []).find(m =>
          (m.supportedGenerationMethods || []).includes('generateContent')
        );
        if (flashModel && flashModel.name) {
          const url = `https://generativelanguage.googleapis.com/v1beta/${flashModel.name}:generateContent?key=${encodeURIComponent(apiKey)}`;
          const res2 = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
            })
          });
          if (res2.ok) return await res2.json();
        }
      }
    } catch (_) {}

    throw lastError || new Error('Unknown API error');
  },

  async testConnection() {
    const data = await this.callGemini('Return JSON: {"ok": true}');
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return raw.length > 0;
  },

  async gradeTranslation({ sourceText, referenceAnswer, userAnswer, direction, locale }) {
    const dirText = direction === 'vi2ja'
      ? 'Vietnamese to Japanese (JLPT N5 level)'
      : 'Japanese (JLPT N5) to Vietnamese';

    const replyLang = locale === 'vi' ? 'Vietnamese' : 'English';

    const prompt = `You are a Japanese N5 teacher grading a student's translation.
Direction: ${dirText}
Source text: "${sourceText}"
Reference answer: "${referenceAnswer}"
Student answer: "${userAnswer}"

Evaluate if the student's answer conveys the right meaning (synonyms like "cha mẹ" vs "bố mẹ", polite/plain variations, or natural phrasing with the same meaning MUST be marked "correct").
For Japanese answers, accept hiragana-only or kanji+kana if natural.

Return ONLY valid JSON with this exact schema:
{
  "verdict": "correct" | "partial" | "wrong",
  "feedback": "Short 1-2 sentence explanation in ${replyLang}",
  "suggestion": "Best natural translation in target language"
}`;

    const data = await this.callGemini(prompt);
    let rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    rawText = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

    const parsed = JSON.parse(rawText);

    return {
      verdict: ['correct', 'partial', 'wrong'].includes(parsed.verdict) ? parsed.verdict : 'wrong',
      feedback: parsed.feedback || '',
      suggestion: parsed.suggestion || referenceAnswer
    };
  }
};
