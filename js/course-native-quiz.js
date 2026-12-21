/* Shared browser-based course quiz. */
(() => {
  function make(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function prompt(message) {
    const dialog = make('dialog', '', 'm1-quiz-answer-dialog');
    const text = make('p', message);
    text.id = 'course-native-quiz-notice';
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

  function focusScreen(section, heading) {
    if (!matchMedia('(orientation: landscape) and (pointer: coarse) and (max-height: 600px)').matches) {
      heading.focus();
      return;
    }
    section.scrollTop = 0;
    heading.focus({preventScroll: true});
    section.scrollIntoView({block: 'nearest'});
  }

  function create({questions, results, key, label, className, onComplete}) {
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
        radio.name = key;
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
          prompt('Вы не\u00a0выбрали вариант ответа. Выберите один из\u00a0вариантов, чтобы\u00a0перейти к\u00a0следующему вопросу.');
          return;
        }
        if (current === questions.length - 1) completed = true;
        else current++;
        persist();
        if (completed) onComplete?.();
        render(section, true);
      });
      updateNext();
      nav.append(count, back, next);
      const content = make('div', '', 'course-native-quiz-question');
      content.append(group);
      section.append(content, nav);
      if (focus) focusScreen(section, title);
    }

    const section = make('section', '', 'course-native-quiz ' + className);
    section.setAttribute('aria-label', label);
    render(section);

    return {section, isComplete: () => completed};
  }

  window.courseNativeQuiz = {create, prompt};
})();
