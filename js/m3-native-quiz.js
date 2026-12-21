/* Module 3 diagnostic quiz and its continuation gate. */
(() => {
  const {questions, results} = window.m3QuizData;
  const key = 'Dependency_free:m3-quiz:v1';
  const anchorKey = '336eb8eb-1906-4f4b-865f-207bb80204a4';
  const continueKey = 'beb89aeb-db82-4739-9a9d-343d51bd264d';
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(key));
  } catch {
    // The test remains usable without storage.
  }
  const answers = questions.map((question, i) => {
    const answer = saved?.answers?.[i];
    return Number.isInteger(answer) && question.answers[answer] ? answer : null;
  });
  const firstUnanswered = answers.indexOf(null);
  let current = Math.min(Number.isInteger(saved?.current) && saved.current >= 0 ? saved.current : 0,
    firstUnanswered < 0 ? questions.length - 1 : firstUnanswered);
  let completed = saved?.completed === true && firstUnanswered < 0;

  function persist() {
    try {
      localStorage.setItem(key, JSON.stringify({answers, current, completed}));
    } catch {
      // Keep state in the page for the current visit.
    }
  }

  function make(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function prompt(message) {
    const dialog = make('dialog', '', 'm1-quiz-answer-dialog');
    const text = make('p', message);
    text.id = 'm3-quiz-notice';
    dialog.setAttribute('aria-labelledby', text.id);
    const form = make('form');
    form.method = 'dialog';
    const ok = make('button', 'ОК');
    ok.autofocus = true;
    form.append(ok);
    dialog.append(text, form);
    dialog.addEventListener('close', () => dialog.remove(), {once: true});
    document.body.append(dialog);
    dialog.showModal();
  }

  function render(section, focus = false) {
    section.replaceChildren();
    if (completed) {
      const total = questions.reduce((sum, question, i) => sum + question.answers[answers[i]].points, 0);
      const maximum = questions.reduce((sum, question) => sum + Math.max(...question.answers.map(answer => answer.points)), 0);
      const result = results.find(level => total >= level.min);
      const score = make('p', 'Вы набрали: ');
      score.append(make('strong', total + ' из\u00a0' + maximum + ' баллов'));
      const heading = make('h3', result.paragraphs[0]);
      section.append(score, heading);
      for (const [i, text] of result.paragraphs.slice(1).entries()) section.append(make(i % 2 ? 'p' : 'h4', text));
      if (focus) {
        heading.tabIndex = -1;
        focusScreen(section, heading);
      }
      return;
    }

    const question = questions[current];
    const group = make('fieldset');
    const title = make('legend', question.title);
    title.tabIndex = -1;
    group.append(title);
    const next = make('button', 'Далее', 'course-native-quiz-next');
    next.type = 'button';
    function updateNext() {
      const showResult = current === questions.length - 1 && answers[current] !== null;
      const label = showResult ? 'К\u00a0результату' : 'Далее';
      next.setAttribute('aria-label', label);
      next.replaceChildren(make('span', label, showResult ? '' : 'course-native-quiz-next-text'));
      if (!showResult) {
        const arrow = make('span', '', 'course-native-quiz-chevron course-native-quiz-next-arrow');
        arrow.setAttribute('aria-hidden', 'true');
        next.append(arrow);
      }
    }
    for (const [i, answer] of question.answers.entries()) {
      const label = make('label', '', 'course-native-quiz-choice');
      const radio = make('input');
      radio.type = 'radio';
      radio.name = 'm3-quiz-answer';
      radio.checked = answers[current] === i;
      radio.addEventListener('change', () => {
        answers[current] = i;
        updateNext();
        persist();
      });
      label.append(radio, make('span', answer.text));
      group.append(label);
    }

    const nav = make('div', '', 'course-native-quiz-nav');
    const count = make('span', 'Вопрос ' + (current + 1) + ' из\u00a0' + questions.length, 'course-native-quiz-counter');
    const back = make('button', '', 'course-native-quiz-back');
    const backIcon = make('span', '', 'course-native-quiz-chevron');
    backIcon.setAttribute('aria-hidden', 'true');
    back.append(backIcon);
    back.type = 'button';
    back.setAttribute('aria-label', 'Предыдущий вопрос');
    back.disabled = current === 0;
    back.addEventListener('click', () => {
      current--;
      persist();
      render(section, true);
    });
    next.addEventListener('click', () => {
      if (answers[current] === null) {
        prompt('Вы не\u00a0выбрали вариант ответа. Выберите один из\u00a0вариантов, чтобы\u00a0перейти к\u00a0следующему шагу.');
        return;
      }
      if (current === questions.length - 1) completed = true;
      else current++;
      persist();
      render(section, true);
    });
    updateNext();
    nav.append(count, back, next);
    const content = make('div', '', 'm3-native-quiz-question');
    content.append(group);
    section.append(content, nav);
    if (focus) focusScreen(section, title);
  }

  function focusScreen(section, heading) {
    if (!matchMedia('(orientation: landscape) and (pointer: coarse) and (max-height: 600px)').matches) {
      heading.focus();
      return;
    }
    section.scrollTop = 0;
    heading.focus({preventScroll: true});
    section.scrollIntoView({block: 'nearest'});
  }

  function mount() {
    const anchor = document.querySelector('.player-rich-text-editor p[data-key="' + anchorKey + '"]');
    if (!anchor || anchor.parentElement.querySelector('.m3-native-quiz')) return;
    const section = make('section', '', 'course-native-quiz m3-native-quiz');
    section.setAttribute('aria-label', 'Диагностика признаков зависимости');
    const hint = make('p', 'Чтобы пройти тест, поверните телефон в\u00a0горизонтальное положение.', 'm3-quiz-rotation-hint');
    anchor.after(hint, section);
    render(section);
  }

  document.addEventListener('click', event => {
    if (completed || !event.target.closest('button[data-focus-block-key="' + continueKey + '"]')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    prompt('Чтобы открыть чек-лист, ответьте на\u00a0все вопросы теста и\u00a0посмотрите результат.');
  }, true);

  let pending = false;
  new MutationObserver(() => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(() => { pending = false; mount(); });
    }
  }).observe(document.body, {subtree: true, childList: true});
  mount();
})();
