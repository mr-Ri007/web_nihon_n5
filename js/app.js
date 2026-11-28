// ============================================================
//  NIHONGO N5 — Main Vue 3 Application
// ============================================================

const { createApp, ref, computed, watch } = Vue;
const { createRouter, createWebHashHistory } = VueRouter;

// ═══════════════════════════════════════════════════════════
//  SHARED HELPERS & MONOCHROME SVG ICONS
// ═══════════════════════════════════════════════════════════

const locale = ref(localStorage.getItem('nihongo_locale') || 'vi');
watch(locale, (v) => localStorage.setItem('nihongo_locale', v));

function t(key) {
  return (I18N[locale.value] && I18N[locale.value][key]) || key;
}

function localStr(obj, field) {
  if (!obj) return '';
  const viKey = field + '_vi';
  const enKey = field + '_en';
  if (locale.value === 'vi') return obj[viKey] || obj[enKey] || '';
  return obj[enKey] || obj[viKey] || '';
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const SpeakerIcon = {
  template: `
    <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
    </svg>
  `
};

// ═══════════════════════════════════════════════════════════
//  NAVBAR COMPONENT
// ═══════════════════════════════════════════════════════════

const NavbarComponent = {
  template: `
    <nav class="navbar">
      <div class="navbar-inner">
        <a class="nav-brand" @click="$router.push('/')">
          <span class="nav-brand-mark">日</span>
          <span>Nihongo N5</span>
        </a>
        <button class="nav-mobile-toggle" @click="menuOpen = !menuOpen" aria-label="Menu">
          <svg class="icon" viewBox="0 0 24 24">
            <line v-if="!menuOpen" x1="3" y1="6" x2="21" y2="6"></line>
            <line v-if="!menuOpen" x1="3" y1="12" x2="21" y2="12"></line>
            <line v-if="!menuOpen" x1="3" y1="18" x2="21" y2="18"></line>
            <line v-if="menuOpen" x1="18" y1="6" x2="6" y2="18"></line>
            <line v-if="menuOpen" x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <ul class="nav-links" :class="{ open: menuOpen }" @click="menuOpen = false">
          <li><router-link to="/">{{ t('nav_home') }}</router-link></li>
          <li><router-link to="/vocabulary">{{ t('nav_vocab') }}</router-link></li>
          <li><router-link to="/grammar">{{ t('nav_grammar') }}</router-link></li>
          <li><router-link to="/kanji">{{ t('nav_kanji') }}</router-link></li>
          <li><router-link to="/quiz">{{ t('nav_quiz') }}</router-link></li>
          <li>
            <button class="lang-toggle" @click.stop="toggleLocale">{{ t('lang_switch') }}</button>
          </li>
        </ul>
      </div>
    </nav>
  `,
  setup() {
    const menuOpen = ref(false);
    function toggleLocale() {
      locale.value = locale.value === 'vi' ? 'en' : 'vi';
    }
    return { menuOpen, toggleLocale, t };
  }
};

// ═══════════════════════════════════════════════════════════
//  HOME COMPONENT (Thông tin về web)
// ═══════════════════════════════════════════════════════════

const HomeComponent = {
  template: `
    <div>
      <div class="card home-hero">
        <h1>{{ t('home_title') }}</h1>
        <p class="subtitle">{{ t('home_subtitle') }}</p>
        <div class="about-box">
          <h3>{{ t('home_about_title') }}</h3>
          <p>{{ t('home_about_desc') }}</p>
        </div>
      </div>

      <div class="stats-grid">
        <div class="card stat-card">
          <div class="stat-value">{{ vocabCount }}</div>
          <div class="stat-label">{{ t('home_stats_vocab') }}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">{{ grammarCount }}</div>
          <div class="stat-label">{{ t('home_stats_grammar') }}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">{{ kanjiCount }}</div>
          <div class="stat-label">{{ t('home_stats_kanji') }}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">{{ topicCount }}</div>
          <div class="stat-label">{{ t('home_stats_topics') }}</div>
        </div>
      </div>

      <h2 class="section-heading">{{ t('home_features_title') }}</h2>
      <div class="features-grid">
        <router-link to="/vocabulary" class="card card-clickable feature-card">
          <h3>{{ t('home_feat_vocab_title') }}</h3>
          <p>{{ t('home_feat_vocab_desc') }}</p>
        </router-link>
        <router-link to="/grammar" class="card card-clickable feature-card">
          <h3>{{ t('home_feat_grammar_title') }}</h3>
          <p>{{ t('home_feat_grammar_desc') }}</p>
        </router-link>
        <router-link to="/kanji" class="card card-clickable feature-card">
          <h3>{{ t('home_feat_kanji_title') }}</h3>
          <p>{{ t('home_feat_kanji_desc') }}</p>
        </router-link>
        <router-link to="/quiz" class="card card-clickable feature-card">
          <h3>{{ t('home_feat_quiz_title') }}</h3>
          <p>{{ t('home_feat_quiz_desc') }}</p>
        </router-link>
      </div>

      <div class="card">
        <h2 class="section-heading">{{ t('home_howto_title') }}</h2>
        <ul class="howto-list">
          <li><span class="howto-num">1</span><span>{{ t('home_howto_1') }}</span></li>
          <li><span class="howto-num">2</span><span>{{ t('home_howto_2') }}</span></li>
          <li><span class="howto-num">3</span><span>{{ t('home_howto_3') }}</span></li>
        </ul>
      </div>
    </div>
  `,
  setup() {
    return {
      vocabCount: VOCAB_DATA.length,
      grammarCount: GRAMMAR_DATA.length,
      kanjiCount: KANJI_DATA.length,
      topicCount: TOPICS_DATA.length,
      t
    };
  }
};

// ═══════════════════════════════════════════════════════════
//  VOCABULARY COMPONENT (Với âm thanh từ & ví dụ)
// ═══════════════════════════════════════════════════════════

const VocabularyComponent = {
  components: { SpeakerIcon },
  template: `
    <div>
      <div class="page-title">
        <h1>{{ t('vocab_title') }} <span class="count">({{ filteredVocab.length }} {{ t('vocab_items') }})</span></h1>
        <div class="mode-toggle">
          <button :class="{ active: mode === 'list' }" @click="mode = 'list'">{{ t('vocab_mode_list') }}</button>
          <button :class="{ active: mode === 'card' }" @click="mode = 'card'">{{ t('vocab_mode_card') }}</button>
        </div>
      </div>

      <div class="filter-bar">
        <input type="text" :placeholder="t('vocab_search')" v-model="search" />
        <div class="filter-chips">
          <span class="chip" :class="{ active: selectedTopic === '' }" @click="selectedTopic = ''">{{ t('vocab_all') }}</span>
          <span v-for="topic in topics" :key="topic.id" class="chip" :class="{ active: selectedTopic === topic.id }"
                @click="selectedTopic = topic.id">
            {{ localStr(topic, 'title') }}
          </span>
        </div>
      </div>

      <!-- List Mode -->
      <div v-if="mode === 'list'" class="vocab-grid">
        <div v-for="v in filteredVocab" :key="v.id" class="card vocab-card card-clickable" @click="detailItem = v">
          <div class="vocab-card-top">
            <div>
              <div class="word-main ja">{{ v.word }}</div>
              <div v-if="v.reading && v.reading !== v.word" class="word-reading ja">{{ v.reading }}</div>
            </div>
            <button class="speak-btn" @click.stop="speak(v.word)" :title="t('vocab_speak_word')">
              <speaker-icon />
            </button>
          </div>
          <div class="word-meaning">{{ localStr(v, 'meaning') }}</div>
          <span class="word-pos">{{ v.pos }}</span>
        </div>
        <div v-if="filteredVocab.length === 0" class="empty-state" style="grid-column: 1/-1;">
          <p>{{ t('vocab_no_results') }}</p>
        </div>
      </div>

      <!-- Flashcard Mode -->
      <div v-if="mode === 'card' && filteredVocab.length > 0" class="flashcard-container">
        <div class="flashcard-wrapper" @click="flipped = !flipped">
          <div class="flashcard" :class="{ flipped }">
            <div class="flashcard-face flashcard-front">
              <button class="speak-btn flashcard-speak-corner" @click.stop="speak(currentCard.word)" :title="t('vocab_speak_word')">
                <speaker-icon />
              </button>
              <div class="flashcard-word ja">{{ currentCard.word }}</div>
              <div v-if="currentCard.reading && currentCard.reading !== currentCard.word" class="flashcard-reading ja">
                {{ currentCard.reading }}
              </div>
              <div style="margin-top: 14px; font-size: 0.85rem; color: var(--text-light);">{{ t('vocab_flip') }}</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div class="flashcard-meaning">{{ localStr(currentCard, 'meaning') }}</div>
              <div v-if="currentCard.example_ja" class="flashcard-example-box" @click.stop>
                <div class="flashcard-example-row">
                  <div class="example-ja ja">{{ currentCard.example_ja }}</div>
                  <button class="speak-btn" @click.stop="speak(currentCard.example_ja)" :title="t('vocab_speak_example')">
                    <speaker-icon />
                  </button>
                </div>
                <div class="example-trans" style="margin-top: 4px;">
                  {{ localStr(currentCard, 'example') }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="flashcard-nav">
          <button class="btn btn-outline btn-sm" @click="prevCard" :disabled="cardIndex <= 0">{{ t('vocab_prev') }}</button>
          <span class="flashcard-counter">{{ cardIndex + 1 }} / {{ filteredVocab.length }}</span>
          <button class="btn btn-outline btn-sm" @click="nextCard" :disabled="cardIndex >= filteredVocab.length - 1">{{ t('vocab_next') }}</button>
        </div>
      </div>

      <!-- Detail Modal -->
      <div v-if="detailItem" class="modal-overlay" @click.self="detailItem = null">
        <div class="modal-content">
          <button class="modal-close" @click="detailItem = null">✕</button>
          <div style="display:flex; align-items:center; gap:12px; margin-bottom:6px;">
            <div class="flashcard-word ja" style="font-size: 2.2rem; margin-bottom: 0;">{{ detailItem.word }}</div>
            <button class="speak-btn" @click="speak(detailItem.word)" :title="t('vocab_speak_word')">
              <speaker-icon />
            </button>
          </div>
          <div style="color: var(--text-light); margin-bottom: 14px;" class="ja">{{ detailItem.reading }}</div>
          <div style="font-size: 1.25rem; font-weight: 700; color: var(--primary); margin-bottom: 18px;">
            {{ localStr(detailItem, 'meaning') }}
          </div>
          <div v-if="detailItem.example_ja" class="flashcard-example-box">
            <div class="grammar-label">{{ t('vocab_example') }}</div>
            <div class="flashcard-example-row" style="margin-top: 6px;">
              <div class="example-ja ja">{{ detailItem.example_ja }}</div>
              <button class="speak-btn" @click="speak(detailItem.example_ja)" :title="t('vocab_speak_example')">
                <speaker-icon />
              </button>
            </div>
            <div class="example-trans" style="margin-top: 4px;">{{ localStr(detailItem, 'example') }}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  setup() {
    const mode = ref('list');
    const search = ref('');
    const selectedTopic = ref('');
    const flipped = ref(false);
    const cardIndex = ref(0);
    const detailItem = ref(null);
    const topics = TOPICS_DATA;

    const filteredVocab = computed(() => {
      let list = VOCAB_DATA;
      if (selectedTopic.value) {
        list = list.filter(v => v.topic === selectedTopic.value);
      }
      if (search.value.trim()) {
        const q = search.value.trim().toLowerCase();
        list = list.filter(v =>
          v.word.toLowerCase().includes(q) ||
          v.reading.toLowerCase().includes(q) ||
          (v.kanji && v.kanji.toLowerCase().includes(q)) ||
          v.meaning_vi.toLowerCase().includes(q) ||
          v.meaning_en.toLowerCase().includes(q)
        );
      }
      return list;
    });

    const currentCard = computed(() => {
      if (filteredVocab.value.length === 0) return {};
      return filteredVocab.value[Math.min(cardIndex.value, filteredVocab.value.length - 1)];
    });

    watch([selectedTopic, search], () => { cardIndex.value = 0; flipped.value = false; });

    function nextCard() {
      if (cardIndex.value < filteredVocab.value.length - 1) {
        cardIndex.value++;
        flipped.value = false;
      }
    }
    function prevCard() {
      if (cardIndex.value > 0) {
        cardIndex.value--;
        flipped.value = false;
      }
    }
    function speak(text) {
      Speech.speak(text);
    }

    return {
      mode, search, selectedTopic, flipped, cardIndex, detailItem,
      topics, filteredVocab, currentCard, nextCard, prevCard, speak, t, localStr
    };
  }
};

// ═══════════════════════════════════════════════════════════
//  GRAMMAR COMPONENT (Đánh số thứ tự + Tam giác xổ chi tiết)
// ═══════════════════════════════════════════════════════════

const GrammarComponent = {
  components: { SpeakerIcon },
  template: `
    <div>
      <div class="page-title">
        <h1>{{ t('grammar_title') }} <span class="count">({{ GRAMMAR_DATA.length }} {{ t('grammar_items') }})</span></h1>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-outline btn-sm" @click="expandAll">{{ t('grammar_expand_all') }}</button>
          <button class="btn btn-outline btn-sm" @click="collapseAll">{{ t('grammar_collapse_all') }}</button>
        </div>
      </div>

      <div class="grammar-list">
        <div v-for="(g, idx) in GRAMMAR_DATA" :key="g.id" class="grammar-accordion" :class="{ open: openMap[g.id] }">
          <div class="grammar-header" @click="toggle(g.id)">
            <span class="grammar-triangle"></span>
            <span class="grammar-num">{{ idx + 1 }}</span>
            <div class="grammar-header-main">
              <span class="grammar-pattern-title ja">{{ g.pattern }}</span>
              <span class="grammar-meaning-short">{{ localStr(g, 'meaning') }}</span>
            </div>
          </div>

          <div v-if="openMap[g.id]" class="grammar-body">
            <div class="grammar-detail-block">
              <div class="grammar-label">{{ t('grammar_formation') }}</div>
              <div class="grammar-formation-box">{{ localStr(g, 'formation') }}</div>
            </div>

            <div class="grammar-detail-block">
              <div class="grammar-label">{{ t('grammar_explanation') }}</div>
              <p class="grammar-explanation-text">{{ localStr(g, 'explanation') }}</p>
            </div>

            <div class="grammar-detail-block">
              <div class="grammar-label">{{ t('grammar_examples') }}</div>
              <div v-for="(ex, i) in g.examples" :key="i" class="example-item">
                <div>
                  <div class="example-ja ja">{{ ex.ja }}</div>
                  <div class="example-trans">{{ locale === 'vi' ? ex.vi : ex.en }}</div>
                </div>
                <button class="speak-btn" @click="speak(ex.ja)" :title="t('vocab_speak_example')">
                  <speaker-icon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  setup() {
    const openMap = ref({});

    function toggle(id) {
      openMap.value[id] = !openMap.value[id];
    }

    function expandAll() {
      const next = {};
      GRAMMAR_DATA.forEach(g => { next[g.id] = true; });
      openMap.value = next;
    }

    function collapseAll() {
      openMap.value = {};
    }

    function speak(text) {
      Speech.speak(text);
    }

    return { GRAMMAR_DATA, openMap, toggle, expandAll, collapseAll, speak, t, localStr, locale };
  }
};

// ═══════════════════════════════════════════════════════════
//  KANJI COMPONENT (Hiển thị nét viết KanjiVG + Audio)
// ═══════════════════════════════════════════════════════════

const KanjiComponent = {
  components: { SpeakerIcon },
  template: `
    <div>
      <div class="page-title">
        <h1>{{ t('kanji_title') }} <span class="count">({{ KANJI_DATA.length }} {{ t('kanji_items') }})</span></h1>
      </div>

      <div class="kanji-grid">
        <div v-for="k in KANJI_DATA" :key="k.id" class="card kanji-card card-clickable" @click="openKanji(k)">
          <div class="kanji-char ja">{{ k.character }}</div>
          <div class="kanji-meaning-preview">{{ localStr(k, 'meaning') }}</div>
          <div class="kanji-strokes-preview">{{ k.strokes }} {{ t('kanji_strokes') }}</div>
        </div>
      </div>

      <!-- Kanji Detail Modal -->
      <div v-if="selectedKanji" class="modal-overlay" @click.self="selectedKanji = null">
        <div class="modal-content">
          <button class="modal-close" @click="selectedKanji = null">✕</button>

          <div style="margin-bottom: 16px;">
            <div style="font-size: 1.5rem; font-weight: 700; color: var(--secondary);">
              <span class="ja" style="font-size: 1.8rem; margin-right: 8px;">{{ selectedKanji.character }}</span>
              <span>— {{ localStr(selectedKanji, 'meaning') }}</span>
            </div>
          </div>

          <div class="kanji-modal-grid">
            <div class="kanji-stroke-box">
              <div class="grammar-label" style="margin-bottom: 8px;">{{ t('kanji_stroke_order') }}</div>
              <div class="kanji-svg-host" ref="svgHost">
                <div v-if="strokeLoading" style="font-size: 0.78rem; color: var(--text-light); padding: 8px;">
                  {{ t('kanji_stroke_loading') }}
                </div>
                <div v-else-if="strokeError" class="kanji-fallback-char">
                  {{ selectedKanji.character }}
                </div>
              </div>
              <button v-if="!strokeLoading && !strokeError" class="btn btn-outline btn-sm btn-block" @click="animateStrokes">
                {{ t('kanji_animate') }}
              </button>
              <div v-if="strokeError" style="font-size: 0.75rem; color: var(--text-light); margin-top: 6px;">
                {{ t('kanji_stroke_fallback') }}
              </div>
            </div>

            <div class="kanji-info-grid">
              <div class="kanji-info-item">
                <div class="label">{{ t('kanji_onyomi') }}</div>
                <div class="value ja">{{ selectedKanji.onyomi }}</div>
              </div>
              <div class="kanji-info-item">
                <div class="label">{{ t('kanji_kunyomi') }}</div>
                <div class="value ja">{{ selectedKanji.kunyomi || '—' }}</div>
              </div>
              <div class="kanji-info-item">
                <div class="label">{{ t('kanji_strokes') }}</div>
                <div class="value">{{ selectedKanji.strokes }}</div>
              </div>
              <div class="kanji-info-item">
                <div class="label">{{ t('kanji_radical') }}</div>
                <div class="value ja">{{ selectedKanji.radical }}</div>
              </div>
            </div>
          </div>

          <div v-if="selectedKanji.mnemonic_vi || selectedKanji.mnemonic_en" class="kanji-mnemonic">
            <div class="grammar-label">{{ t('kanji_mnemonic') }}</div>
            <div>{{ localStr(selectedKanji, 'mnemonic') }}</div>
          </div>

          <div v-if="selectedKanji.examples && selectedKanji.examples.length">
            <div class="grammar-label">{{ t('kanji_examples') }}</div>
            <div v-for="(ex, i) in selectedKanji.examples" :key="i" class="example-item">
              <div>
                <div class="example-ja ja">{{ ex.word }}（{{ ex.reading }}）</div>
                <div class="example-trans">{{ localStr(ex, 'meaning') }}</div>
              </div>
              <button class="speak-btn" @click="speak(ex.reading || ex.word)" :title="t('vocab_speak_word')">
                <speaker-icon />
              </button>
            </div>
          </div>

          <div style="margin-top: 16px; text-align: right;">
            <a :href="'https://jisho.org/search/' + encodeURIComponent(selectedKanji.character + ' #kanji')"
               target="_blank" rel="noopener" class="btn btn-outline btn-sm">
              {{ t('kanji_ref_jpf') }} ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
  setup() {
    const selectedKanji = ref(null);
    const svgHost = ref(null);
    const strokeLoading = ref(false);
    const strokeError = ref(false);
    const svgCache = {};

    async function openKanji(k) {
      selectedKanji.value = k;
      strokeLoading.value = true;
      strokeError.value = false;

      const codeHex = k.character.codePointAt(0).toString(16).padStart(5, '0');
      const url = `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${codeHex}.svg`;

      try {
        let svgText = svgCache[codeHex];
        if (!svgText) {
          const res = await fetch(url);
          if (!res.ok) throw new Error('Network error');
          svgText = await res.text();
          // Strip XML declaration and DOCTYPE
          svgText = svgText.replace(/<\?xml[\s\S]*?\?>/i, '').replace(/<!DOCTYPE[\s\S]*?\]>/i, '');
          svgCache[codeHex] = svgText;
        }
        strokeLoading.value = false;
        await Vue.nextTick();
        if (svgHost.value) {
          svgHost.value.innerHTML = svgText;
          animateStrokes();
        }
      } catch (e) {
        strokeLoading.value = false;
        strokeError.value = true;
      }
    }

    function animateStrokes() {
      if (!svgHost.value) return;
      const paths = svgHost.value.querySelectorAll('path');
      let delay = 0;
      paths.forEach((p) => {
        const len = p.getTotalLength ? p.getTotalLength() : 100;
        p.style.transition = 'none';
        p.style.strokeDasharray = len;
        p.style.strokeDashoffset = len;
        p.getBoundingClientRect(); // force reflow
        p.style.transition = `stroke-dashoffset 0.35s ease ${delay}s`;
        p.style.strokeDashoffset = '0';
        delay += 0.38;
      });
    }

    function speak(text) {
      Speech.speak(text);
    }

    return {
      KANJI_DATA, selectedKanji, svgHost, strokeLoading, strokeError,
      openKanji, animateStrokes, speak, t, localStr
    };
  }
};

// ═══════════════════════════════════════════════════════════
//  QUIZ COMPONENT (Giao diện kiểu Quizlet, hỗ trợ mở rộng JLPT)
// ═══════════════════════════════════════════════════════════

const QuizComponent = {
  components: { SpeakerIcon },
  template: `
    <div>
      <!-- Setup Screen -->
      <div v-if="phase === 'setup'" class="quiz-setup card">
        <h2>{{ t('quiz_title') }}</h2>
        <p class="quiz-sub">{{ t('quiz_subtitle') }}</p>

        <div class="quiz-option-group">
          <label>{{ t('quiz_mode_label') }}</label>
          <div class="quiz-mode-cards">
            <div class="quiz-mode-card" :class="{ active: quizMode === 'mc' }" @click="quizMode = 'mc'">
              <div class="mode-title">{{ t('quiz_mode_mc') }}</div>
              <div class="mode-desc">{{ t('quiz_mode_mc_desc') }}</div>
            </div>
            <div class="quiz-mode-card" :class="{ active: quizMode === 'written' }" @click="quizMode = 'written'">
              <div class="mode-title">{{ t('quiz_mode_written') }}</div>
              <div class="mode-desc">{{ t('quiz_mode_written_desc') }}</div>
            </div>
            <div class="quiz-mode-card" :class="{ active: quizMode === 'sentence' }" @click="quizMode = 'sentence'">
              <div class="mode-title">{{ t('quiz_mode_sentence') }}</div>
              <div class="mode-desc">{{ t('quiz_mode_sentence_desc') }}</div>
            </div>
          </div>
        </div>

        <div class="quiz-option-row">
          <div class="quiz-option-group" v-if="quizMode !== 'sentence'">
            <label>{{ t('quiz_source_label') }}</label>
            <select v-model="quizSource">
              <option value="vocab">{{ t('quiz_vocab') }}</option>
              <option value="kanji">{{ t('quiz_kanji') }}</option>
              <option value="mixed">{{ t('quiz_mixed') }}</option>
            </select>
          </div>

          <div class="quiz-option-group" v-if="quizMode !== 'mc'">
            <label>{{ t('quiz_dir_label') }}</label>
            <select v-model="direction">
              <option value="ja2vi">{{ t('quiz_dir_ja2vi') }}</option>
              <option value="vi2ja">{{ t('quiz_dir_vi2ja') }}</option>
            </select>
          </div>

          <div class="quiz-option-group" v-if="quizSource !== 'kanji' || quizMode === 'sentence'">
            <label>{{ t('quiz_choose_topic') }}</label>
            <select v-model="quizTopic">
              <option value="">{{ t('quiz_all_topics') }}</option>
              <option v-for="topic in topics" :key="topic.id" :value="topic.id">
                {{ localStr(topic, 'title') }}
              </option>
            </select>
          </div>

          <div class="quiz-option-group">
            <label>{{ t('quiz_num_questions') }}</label>
            <input type="number" v-model.number="numQuestions" min="5" max="50" />
          </div>
        </div>

        <div class="ai-key-box">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
            <label style="font-size: 0.85rem; font-weight: 600; color: var(--secondary);">
              {{ t('quiz_ai_key_label') }}
            </label>
            <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener"
               style="font-size: 0.8rem; color: var(--primary); text-decoration: underline;">
              {{ t('quiz_ai_get_key') }} ↗
            </a>
          </div>
          <div class="ai-key-row">
            <input type="password" v-model="apiKeyInput" :placeholder="t('quiz_ai_key_placeholder')" @input="saveApiKey" />
            <button v-if="apiKeyInput" class="btn btn-outline btn-sm" @click="testApiKey" :disabled="testingKey">
              {{ testingKey ? '...' : 'Test' }}
            </button>
            <button v-if="apiKeyInput" class="btn btn-outline btn-sm" @click="clearApiKey">{{ t('close') }}</button>
          </div>
          <div class="ai-status-text" :style="{ color: keyTestStatus ? (keyTestOk ? 'var(--success)' : 'var(--danger)') : '' }">
            {{ keyTestStatus || (hasApiKey ? t('quiz_ai_key_saved') : t('quiz_ai_key_empty')) }}
          </div>
        </div>

        <button class="btn btn-primary btn-block btn-lg" @click="startQuiz">{{ t('quiz_start') }}</button>
      </div>

      <!-- Active Quiz Screen (Quizlet style) -->
      <div v-if="phase === 'question'" class="quiz-question-area">
        <div class="quiz-progress">
          <span>{{ t('quiz_question') }} {{ currentQ + 1 }} {{ t('quiz_of') }} {{ questions.length }}</span>
          <div class="quiz-progress-bar">
            <div class="quiz-progress-fill" :style="{ width: ((currentQ + 1) / questions.length * 100) + '%' }"></div>
          </div>
          <span>{{ correctCount }}/{{ currentQ + (answered ? 1 : 0) }}</span>
        </div>

        <div class="card quizlet-card">
          <div class="quizlet-term-header">
            <span class="quizlet-prompt-label">{{ questions[currentQ].prompt }}</span>
            <button v-if="questions[currentQ].speakText" class="speak-btn" @click="speak(questions[currentQ].speakText)" :title="t('vocab_speak_word')">
              <speaker-icon />
            </button>
          </div>

          <div class="quiz-word ja">{{ questions[currentQ].question }}</div>
          <div v-if="questions[currentQ].sub" class="quiz-subword ja">{{ questions[currentQ].sub }}</div>

          <!-- Mode 1: Multiple Choice -->
          <div v-if="quizMode === 'mc'" class="quiz-options">
            <button v-for="(opt, i) in questions[currentQ].options" :key="i"
                    class="quiz-option"
                    :class="{
                      correct: answered && i === questions[currentQ].correctIndex,
                      wrong: answered && selectedOption === i && i !== questions[currentQ].correctIndex,
                      disabled: answered
                    }"
                    @click="answerMC(i)"
                    :disabled="answered">
              <span class="quiz-opt-num">{{ i + 1 }}</span>
              <span>{{ opt }}</span>
            </button>
          </div>

          <!-- Mode 2 & 3: Written / Sentence Translation -->
          <div v-else class="quiz-written-form">
            <input type="text"
                   class="quiz-written-input"
                   v-model="writtenInput"
                   :placeholder="t('quiz_type_answer')"
                   :disabled="answered || aiLoading"
                   @keyup.enter="answerWritten" />
            <div v-if="!answered" style="display: flex; gap: 10px; align-items: center;">
              <button class="btn btn-primary" @click="answerWritten" :disabled="aiLoading || !writtenInput.trim()">
                {{ aiLoading ? t('quiz_ai_grading') : t('quiz_check') }}
              </button>
              <button class="btn btn-outline" @click="skipWritten" :disabled="aiLoading">{{ t('quiz_dont_know') }}</button>
            </div>
          </div>

          <!-- Feedback -->
          <div v-if="answered" class="quiz-feedback" :class="verdict">
            <div v-if="verdict === 'correct'"><strong>{{ t('quiz_correct') }}</strong></div>
            <div v-else-if="verdict === 'partial'"><strong>{{ t('quiz_partial') }}</strong></div>
            <div v-else>
              <strong>{{ t('quiz_wrong') }}</strong> — {{ t('quiz_correct_answer') }}:
              <strong>{{ questions[currentQ].answer }}</strong>
            </div>
            <div v-if="aiFeedback" style="margin-top: 6px; font-size: 0.9rem;">{{ aiFeedback }}</div>
            <div v-if="aiSuggestion && verdict !== 'correct'" style="margin-top: 4px; font-size: 0.88rem;">
              {{ t('quiz_suggestion') }}: <strong class="ja">{{ aiSuggestion }}</strong>
            </div>
          </div>

          <div v-if="answered" class="mt-16" style="display:flex; justify-content: flex-end;">
            <button class="btn btn-primary" @click="nextQuestion">
              {{ currentQ < questions.length - 1 ? t('quiz_next') : t('quiz_finish') }}
            </button>
          </div>
        </div>
      </div>

      <!-- Result Screen -->
      <div v-if="phase === 'result'" class="quiz-result card">
        <div class="quiz-result-summary">
          <h2>{{ t('quiz_result_title') }}</h2>
          <div class="score-circle" :class="scorePercent >= 70 ? 'good' : (scorePercent < 40 ? 'bad' : '')">
            <span>{{ correctCount }}/{{ questions.length }}</span>
            <span class="score-label">{{ scorePercent }}%</span>
          </div>
          <div class="flex-center gap-12 mt-16">
            <button class="btn btn-primary" @click="startQuiz">{{ t('quiz_retry') }}</button>
            <button class="btn btn-outline" @click="phase = 'setup'">{{ t('quiz_back') }}</button>
          </div>
        </div>

        <h3 class="section-heading">{{ t('quiz_review_mistakes') }}</h3>
        <div v-for="(h, idx) in history" :key="idx" class="review-mistake-item">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong class="ja">{{ h.question }}</strong>
            <span :style="{ color: h.isCorrect ? 'var(--success)' : 'var(--danger)', fontWeight: 600, fontSize: '0.85rem' }">
              {{ h.isCorrect ? t('quiz_correct') : t('quiz_wrong') }}
            </span>
          </div>
          <div style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 4px;">
            {{ t('quiz_correct_answer') }}: <strong>{{ h.answer }}</strong>
            <span v-if="!h.isCorrect && h.userAnswer"> | {{ t('quiz_your_answer') }}: {{ h.userAnswer }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  setup() {
    const phase = ref('setup');
    const quizMode = ref('mc'); // mc | written | sentence
    const quizSource = ref('vocab');
    const direction = ref('ja2vi'); // ja2vi | vi2ja
    const quizTopic = ref('');
    const numQuestions = ref(10);
    const questions = ref([]);
    const currentQ = ref(0);
    const answered = ref(false);
    const selectedOption = ref(-1);
    const writtenInput = ref('');
    const verdict = ref('wrong'); // correct | partial | wrong
    const aiLoading = ref(false);
    const aiFeedback = ref('');
    const aiSuggestion = ref('');
    const apiKeyInput = ref(AIGrader.getApiKey());
    const testingKey = ref(false);
    const keyTestStatus = ref('');
    const keyTestOk = ref(false);
    const correctCount = ref(0);
    const history = ref([]);
    const topics = TOPICS_DATA;

    const hasApiKey = computed(() => apiKeyInput.value.trim().length > 0);

    function saveApiKey() {
      AIGrader.setApiKey(apiKeyInput.value);
      keyTestStatus.value = '';
    }

    function clearApiKey() {
      apiKeyInput.value = '';
      AIGrader.setApiKey('');
      keyTestStatus.value = '';
    }

    async function testApiKey() {
      AIGrader.setApiKey(apiKeyInput.value);
      testingKey.value = true;
      keyTestStatus.value = '';
      try {
        await AIGrader.testConnection();
        keyTestOk.value = true;
        keyTestStatus.value = 'API Key OK!';
      } catch (e) {
        keyTestOk.value = false;
        keyTestStatus.value = 'Error: ' + (e.message || 'Failed');
      } finally {
        testingKey.value = false;
      }
    }

    const scorePercent = computed(() => {
      if (questions.value.length === 0) return 0;
      return Math.round((correctCount.value / questions.value.length) * 100);
    });

    function normalizeText(str) {
      return (str || '').toLowerCase().trim()
        .replace(/[.,!?;:()\[\]]/g, '')
        .replace(/\s+/g, ' ');
    }

    function generateQuestions() {
      let pool = [];
      const dir = quizMode.value === 'mc' ? 'ja2vi' : direction.value;

      if (quizMode.value === 'sentence') {
        const vocabPool = (quizTopic.value
          ? VOCAB_DATA.filter(v => v.topic === quizTopic.value)
          : VOCAB_DATA).filter(v => v.example_ja && localStr(v, 'example'));

        vocabPool.forEach(v => {
          if (dir === 'vi2ja') {
            pool.push({
              question: localStr(v, 'example'),
              sub: '',
              speakText: '',
              answer: v.example_ja,
              prompt: t('quiz_translate_sentence')
            });
          } else {
            pool.push({
              question: v.example_ja,
              sub: `${v.word} (${v.reading})`,
              speakText: v.example_ja,
              answer: localStr(v, 'example'),
              prompt: t('quiz_translate_sentence')
            });
          }
        });
      } else {
        if (quizSource.value === 'vocab' || quizSource.value === 'mixed') {
          const vocabPool = quizTopic.value
            ? VOCAB_DATA.filter(v => v.topic === quizTopic.value)
            : VOCAB_DATA;
          vocabPool.forEach(v => {
            if (dir === 'vi2ja') {
              pool.push({
                question: localStr(v, 'meaning'),
                sub: '',
                speakText: '',
                answer: v.word,
                prompt: t('quiz_translate_word')
              });
            } else {
              pool.push({
                question: v.word,
                sub: v.reading !== v.word ? v.reading : '',
                speakText: v.word,
                answer: localStr(v, 'meaning'),
                prompt: t('quiz_what_meaning'),
                allAnswers: VOCAB_DATA.map(x => localStr(x, 'meaning'))
              });
            }
          });
        }

        if (quizSource.value === 'kanji' || quizSource.value === 'mixed') {
          KANJI_DATA.forEach(k => {
            if (dir === 'vi2ja') {
              pool.push({
                question: localStr(k, 'meaning'),
                sub: '',
                speakText: '',
                answer: k.character,
                prompt: t('quiz_translate_word')
              });
            } else {
              pool.push({
                question: k.character,
                sub: '',
                speakText: k.kunyomi ? k.kunyomi.split('、')[0].replace(/[（）]/g, '') : k.onyomi.split('、')[0],
                answer: localStr(k, 'meaning'),
                prompt: t('quiz_what_meaning'),
                allAnswers: KANJI_DATA.map(x => localStr(x, 'meaning'))
              });
            }
          });
        }
      }

      pool = shuffleArray(pool).slice(0, numQuestions.value);

      return pool.map(item => {
        if (quizMode.value === 'mc') {
          const wrongAnswers = shuffleArray(
            [...new Set(item.allAnswers.filter(a => a !== item.answer))]
          ).slice(0, 3);
          const options = shuffleArray([item.answer, ...wrongAnswers]);
          return { ...item, options, correctIndex: options.indexOf(item.answer) };
        }
        return item;
      });
    }

    function startQuiz() {
      AIGrader.setApiKey(apiKeyInput.value);
      questions.value = generateQuestions();
      currentQ.value = 0;
      correctCount.value = 0;
      answered.value = false;
      selectedOption.value = -1;
      writtenInput.value = '';
      verdict.value = 'wrong';
      aiFeedback.value = '';
      aiSuggestion.value = '';
      history.value = [];
      phase.value = 'question';
    }

    function answerMC(index) {
      if (answered.value) return;
      answered.value = true;
      selectedOption.value = index;
      const q = questions.value[currentQ.value];
      const ok = index === q.correctIndex;
      verdict.value = ok ? 'correct' : 'wrong';
      aiFeedback.value = '';
      aiSuggestion.value = '';
      if (ok) correctCount.value++;
      history.value.push({
        question: q.question,
        answer: q.answer,
        userAnswer: q.options[index],
        isCorrect: ok
      });
    }

    function checkBasicMatch(q, input) {
      const userNorm = normalizeText(input);
      const ansNorm = normalizeText(q.answer);
      const variants = ansNorm.split(/[\/,]/).map(s => s.trim()).filter(Boolean);
      return userNorm === ansNorm || variants.some(v => v === userNorm || (userNorm.length >= 3 && v.includes(userNorm)));
    }

    async function answerWritten() {
      if (answered.value || aiLoading.value || !writtenInput.value.trim()) return;
      const q = questions.value[currentQ.value];
      const userText = writtenInput.value.trim();

      if (AIGrader.hasKey()) {
        aiLoading.value = true;
        try {
          const result = await AIGrader.gradeTranslation({
            sourceText: q.question,
            referenceAnswer: q.answer,
            userAnswer: userText,
            direction: direction.value,
            locale: locale.value
          });
          verdict.value = result.verdict;
          aiFeedback.value = result.feedback;
          aiSuggestion.value = result.suggestion;
          answered.value = true;
          const ok = result.verdict === 'correct';
          if (ok) correctCount.value++;
          history.value.push({
            question: q.question,
            answer: q.answer,
            userAnswer: userText,
            isCorrect: ok
          });
        } catch (err) {
          console.warn('AI grading error:', err);
          const ok = checkBasicMatch(q, userText);
          verdict.value = ok ? 'correct' : 'wrong';
          aiFeedback.value = `${t('quiz_ai_error')} (${err.message || 'Unknown error'})`;
          aiSuggestion.value = '';
          answered.value = true;
          if (ok) correctCount.value++;
          history.value.push({
            question: q.question,
            answer: q.answer,
            userAnswer: userText,
            isCorrect: ok
          });
        } finally {
          aiLoading.value = false;
        }
        return;
      }

      // Fallback: basic string matching
      const ok = checkBasicMatch(q, userText);
      verdict.value = ok ? 'correct' : 'wrong';
      aiFeedback.value = '';
      aiSuggestion.value = '';
      answered.value = true;
      if (ok) correctCount.value++;
      history.value.push({
        question: q.question,
        answer: q.answer,
        userAnswer: userText,
        isCorrect: ok
      });
    }

    function skipWritten() {
      if (answered.value || aiLoading.value) return;
      answered.value = true;
      verdict.value = 'wrong';
      aiFeedback.value = '';
      aiSuggestion.value = '';
      const q = questions.value[currentQ.value];
      history.value.push({
        question: q.question,
        answer: q.answer,
        userAnswer: '—',
        isCorrect: false
      });
    }

    function nextQuestion() {
      if (currentQ.value < questions.value.length - 1) {
        currentQ.value++;
        answered.value = false;
        selectedOption.value = -1;
        writtenInput.value = '';
        verdict.value = 'wrong';
        aiFeedback.value = '';
        aiSuggestion.value = '';
      } else {
        phase.value = 'result';
      }
    }

    function speak(text) {
      Speech.speak(text);
    }

    return {
      phase, quizMode, quizSource, direction, quizTopic, numQuestions, questions, currentQ,
      answered, selectedOption, writtenInput, verdict, aiLoading, aiFeedback, aiSuggestion,
      apiKeyInput, hasApiKey, saveApiKey, clearApiKey, testApiKey, testingKey, keyTestStatus, keyTestOk,
      correctCount, history,
      scorePercent, topics, startQuiz, answerMC, answerWritten, skipWritten,
      nextQuestion, speak, t, localStr
    };
  }
};

// ═══════════════════════════════════════════════════════════
//  ROUTER & APP MOUNT
// ═══════════════════════════════════════════════════════════

const routes = [
  { path: '/', component: HomeComponent },
  { path: '/vocabulary', component: VocabularyComponent },
  { path: '/grammar', component: GrammarComponent },
  { path: '/kanji', component: KanjiComponent },
  { path: '/quiz', component: QuizComponent }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() { return { top: 0 }; }
});

const app = createApp({
  template: `
    <navbar-component></navbar-component>
    <main class="main-content">
      <router-view></router-view>
    </main>
  `
});

app.component('navbar-component', NavbarComponent);
app.use(router);
app.mount('#app');
