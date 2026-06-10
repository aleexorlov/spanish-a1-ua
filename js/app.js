// Іспанська A1 для українців — логіка застосунку
(function () {
  'use strict';

  const MODULES = [...window.COURSE_PART_1, ...window.COURSE_PART_2];
  const STORAGE_KEY = 'spanish-a1-ua-progress';
  const PASS_SCORE = 0.7;

  const navEl = document.getElementById('course-nav');
  const mainEl = document.getElementById('main');
  const progressEl = document.getElementById('global-progress');

  // ---------- Прогрес (localStorage) ----------
  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  }
  function saveQuizScore(moduleId, correct, total) {
    const prev = loadProgress();
    const best = Math.max(prev[moduleId]?.correct ?? 0, correct);
    const next = { ...prev, [moduleId]: { correct: best, total } };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  function isDone(moduleId) {
    const p = loadProgress()[moduleId];
    return p && p.total > 0 && p.correct / p.total >= PASS_SCORE;
  }
  function doneCount() {
    return MODULES.filter((m) => isDone(m.id)).length;
  }

  // ---------- Озвучення (Web Speech API) ----------
  let esVoice = null;
  function pickVoice() {
    const voices = window.speechSynthesis?.getVoices() ?? [];
    esVoice =
      voices.find((v) => v.lang === 'es-ES') ||
      voices.find((v) => v.lang.startsWith('es')) ||
      null;
  }
  if ('speechSynthesis' in window) {
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }
  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/\s*\/.*$/, ''); // озвучуємо першу форму до «/»
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'es-ES';
    if (esVoice) u.voice = esVoice;
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  }

  // ---------- Допоміжне ----------
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') node.className = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    node.append(...children);
    return node;
  }
  function speakBtn(text) {
    return el(
      'button',
      { class: 'btn-speak', 'aria-label': `Озвучити: ${text}`, onclick: () => speak(text) },
      '🔊'
    );
  }

  // ---------- Навігація та шапка ----------
  function renderTopProgress() {
    const done = doneCount();
    const pct = Math.round((done / MODULES.length) * 100);
    progressEl.innerHTML = '';
    const bar = el('span', { class: 'bar' }, el('i', { style: `transform: scaleX(${pct / 100})` }));
    progressEl.append(el('span', {}, `${done}/${MODULES.length} модулів`), bar);
  }

  function renderNav(activeId) {
    navEl.innerHTML = '';
    MODULES.forEach((m, i) => {
      const card = el(
        'button',
        {
          class: `nav-card${m.id === activeId ? ' active' : ''}${isDone(m.id) ? ' done' : ''}`,
          onclick: () => showLesson(m.id),
          'aria-current': m.id === activeId ? 'page' : 'false',
        },
        el('span', { class: 'nav-card__num' }, isDone(m.id) ? '✓' : String(i + 1)),
        el('span', { class: 'nav-card__label' }, m.title, el('span', { class: 'nav-card__sub' }, m.es))
      );
      navEl.append(card);
    });
  }

  // ---------- Головна ----------
  function showHome() {
    renderNav(null);
    renderTopProgress();
    mainEl.innerHTML = '';

    const hero = el(
      'section',
      { class: 'hero', 'aria-labelledby': 'hero-heading' },
      el('h1', { id: 'hero-heading', html: '¡Hola! Вивчи іспанську <span class="accent">з нуля</span> — українською.' }),
      el(
        'p',
        {},
        'Безкоштовний курс рівня A1: 8 модулів — від алфавіту до замовлення паельї та пошуку дороги в місті. ' +
          'Лексика з українською транскрипцією, проста граматика, картки для запам’ятовування і тести. ' +
          'Прогрес зберігається у вашому браузері.'
      ),
      el('button', { class: 'btn-primary', onclick: () => showLesson(MODULES[0].id) }, 'Почати з модуля 1 →')
    );

    const grid = el('div', { class: 'home-grid' });
    MODULES.forEach((m, i) => {
      const p = loadProgress()[m.id];
      const badge = isDone(m.id)
        ? el('span', { class: 'module-card__badge done' }, 'Пройдено ✓')
        : p
        ? el('span', { class: 'module-card__badge' }, `Тест: ${p.correct}/${p.total}`)
        : el('span', { class: 'module-card__badge' }, `${m.vocab.length} слів`);
      grid.append(
        el(
          'button',
          { class: 'module-card', onclick: () => showLesson(m.id) },
          el('div', { class: 'module-card__top' }, el('span', { class: 'module-card__num' }, String(i + 1).padStart(2, '0')), badge),
          el('h3', {}, m.title),
          el('span', { class: 'es' }, m.es),
          el('p', {}, m.desc)
        )
      );
    });

    mainEl.append(hero, grid);
    window.scrollTo({ top: 0 });
  }

  // ---------- Урок ----------
  const TABS = [
    { id: 'vocab', label: '📖 Лексика' },
    { id: 'grammar', label: '✏️ Граматика' },
    { id: 'phrases', label: '💬 Фрази' },
    { id: 'cards', label: '🃏 Картки' },
    { id: 'quiz', label: '🏆 Тест' },
  ];

  function showLesson(moduleId, tabId = 'vocab') {
    const m = MODULES.find((x) => x.id === moduleId);
    if (!m) return showHome();
    const idx = MODULES.indexOf(m);
    renderNav(moduleId);
    renderTopProgress();
    mainEl.innerHTML = '';

    const head = el(
      'header',
      { class: 'lesson-head' },
      el('span', { class: 'kicker' }, `Модуль ${idx + 1} з ${MODULES.length}`),
      el('h2', {}, m.title),
      el('p', { class: 'es-title' }, m.es)
    );

    const tabs = el('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Розділи уроку' });
    TABS.forEach((t) => {
      tabs.append(
        el(
          'button',
          {
            class: 'tab',
            role: 'tab',
            'aria-selected': String(t.id === tabId),
            onclick: () => showLesson(moduleId, t.id),
          },
          t.label
        )
      );
    });

    const body = el('div', { role: 'tabpanel' });
    if (tabId === 'vocab') body.append(renderVocab(m));
    else if (tabId === 'grammar') body.append(el('article', { class: 'grammar', html: m.grammar }));
    else if (tabId === 'phrases') body.append(renderPhrases(m));
    else if (tabId === 'cards') body.append(renderFlashcards(m));
    else if (tabId === 'quiz') body.append(renderQuiz(m));

    const footer = el('div', { class: 'lesson-footer' });
    footer.append(
      idx > 0
        ? el('button', { class: 'btn-ghost', onclick: () => showLesson(MODULES[idx - 1].id) }, `← ${MODULES[idx - 1].title}`)
        : el('button', { class: 'btn-ghost', onclick: showHome }, '← На головну'),
      idx < MODULES.length - 1
        ? el('button', { class: 'btn-primary', onclick: () => showLesson(MODULES[idx + 1].id) }, `${MODULES[idx + 1].title} →`)
        : el('button', { class: 'btn-primary', onclick: showHome }, 'На головну →')
    );

    mainEl.append(head, tabs, body, footer);
    window.scrollTo({ top: 0 });
    mainEl.focus({ preventScroll: true });
  }

  function renderVocab(m) {
    const grid = el('div', { class: 'vocab-grid' });
    m.vocab.forEach((w) => {
      grid.append(
        el(
          'div',
          { class: 'vocab-card' },
          el('span', { class: 'es-word', lang: 'es' }, w.es),
          speakBtn(w.es),
          el('span', { class: 'tr' }, `[${w.tr}]`),
          el('span', { class: 'uk' }, w.uk)
        )
      );
    });
    return grid;
  }

  function renderPhrases(m) {
    const list = el('div', { class: 'phrase-list' });
    m.phrases.forEach((p) => {
      list.append(
        el(
          'div',
          { class: 'phrase-row' },
          el(
            'div',
            {},
            el('div', { class: 'es-word', lang: 'es' }, p.es),
            el('div', { class: 'tr' }, `[${p.tr}]`),
            el('div', { class: 'uk' }, p.uk)
          ),
          speakBtn(p.es)
        )
      );
    });
    return list;
  }

  // ---------- Картки ----------
  function renderFlashcards(m) {
    const deck = [...m.vocab].sort(() => Math.random() - 0.5);
    let i = 0;
    let flipped = false;

    const wrap = el('div', { class: 'flash-wrap' });
    const counter = el('span', { class: 'flash-counter' });
    const card = el('button', { class: 'flashcard', 'aria-label': 'Перевернути картку' });

    function renderCard() {
      const w = deck[i];
      counter.textContent = `${i + 1} / ${deck.length}`;
      card.classList.toggle('flipped', flipped);
      card.innerHTML = '';
      card.append(
        el(
          'div',
          { class: 'flashcard__inner' },
          el(
            'div',
            { class: 'flashcard__face flashcard__face--front' },
            el('span', { class: 'es-word', lang: 'es' }, w.es),
            el('span', { class: 'tr' }, `[${w.tr}]`),
            el('span', { class: 'flashcard__hint' }, 'Натисніть, щоб побачити переклад')
          ),
          el('div', { class: 'flashcard__face flashcard__face--back' }, w.uk)
        )
      );
    }
    card.addEventListener('click', () => {
      flipped = !flipped;
      card.classList.toggle('flipped', flipped);
    });

    function move(step) {
      i = (i + step + deck.length) % deck.length;
      flipped = false;
      renderCard();
    }

    const controls = el(
      'div',
      { class: 'flash-controls' },
      el('button', { class: 'btn-ghost', onclick: () => move(-1) }, '← Назад'),
      counter,
      el('button', { class: 'btn-ghost', onclick: () => speak(deck[i].es) }, '🔊'),
      el('button', { class: 'btn-primary', onclick: () => move(1) }, 'Далі →')
    );

    renderCard();
    wrap.append(card, controls);
    return wrap;
  }

  // ---------- Тест ----------
  function renderQuiz(m) {
    const card = el('div', { class: 'quiz-card' });
    let qIdx = 0;
    let correct = 0;

    function showQuestion() {
      const q = m.quiz[qIdx];
      card.innerHTML = '';
      const options = el('div', { class: 'quiz-options' });
      const order = q.o.map((_, k) => k).sort(() => Math.random() - 0.5);

      order.forEach((optIdx) => {
        const btn = el(
          'button',
          {
            class: 'quiz-opt',
            onclick: () => {
              const isRight = optIdx === q.a;
              if (isRight) correct += 1;
              options.querySelectorAll('.quiz-opt').forEach((b, pos) => {
                b.disabled = true;
                if (order[pos] === q.a) b.classList.add('correct');
                else if (b === btn && !isRight) b.classList.add('wrong');
              });
              const next = el(
                'button',
                {
                  class: 'btn-primary quiz-next',
                  onclick: () => {
                    qIdx += 1;
                    qIdx < m.quiz.length ? showQuestion() : showResult();
                  },
                },
                qIdx < m.quiz.length - 1 ? 'Наступне питання →' : 'Результат →'
              );
              card.append(next);
              next.focus();
            },
          },
          q.o[optIdx]
        );
        options.append(btn);
      });

      card.append(
        el('p', { class: 'quiz-progress' }, `Питання ${qIdx + 1} з ${m.quiz.length}`),
        el('p', { class: 'quiz-q' }, q.q),
        options
      );
    }

    function showResult() {
      saveQuizScore(m.id, correct, m.quiz.length);
      renderNav(m.id);
      renderTopProgress();
      const passed = correct / m.quiz.length >= PASS_SCORE;
      card.innerHTML = '';
      card.append(
        el(
          'div',
          { class: 'quiz-result' },
          el('div', { class: 'score' }, `${correct} / ${m.quiz.length}`),
          el(
            'p',
            {},
            passed
              ? '¡Muy bien! Модуль зараховано. Можна рухатися далі 🎉'
              : 'Майже! Перегляньте лексику та граматику і спробуйте ще раз — для заліку треба 70%.'
          ),
          el('button', { class: 'btn-ghost', onclick: () => showLesson(m.id, 'quiz') }, 'Пройти ще раз')
        )
      );
    }

    showQuestion();
    return card;
  }

  // ---------- Старт ----------
  document.getElementById('btn-home').addEventListener('click', showHome);
  showHome();
})();
