/* Module 2 history exercise, diagnostic quiz and continuation buttons. */
(() => {
  const historyResult = '[data-key="582680b8-2d56-4ab2-866a-8062aee53946"]';
  const historyStorageKey = 'Dependency_free:m2-history-complete:v1';
  const historyButton = 'button[data-focus-block-key="57f24a56-403a-44b7-93cc-9a04ccd37c5c"]';
  const checklistButton = 'button[data-focus-block-key="594accb6-d2a0-4272-88c0-1516cfc4df1d"]';
  const quizAnchor = '.player-rich-text-editor p[data-key="66e45c6f-2cb0-4fb7-81d9-9ccbcfc4d553"]';
  const {create, prompt} = window.courseNativeQuiz;
  const quiz = create({
    ...window.m2QuizData,
    key: 'Dependency_free:m2-quiz:v1',
    className: 'm2-native-quiz',
    label: 'Диагностика стадии зависимости'
  });

  function historyIsComplete() {
    try {
      return localStorage.getItem(historyStorageKey) === 'true';
    } catch {
      return false;
    }
  }

  let historyComplete = historyIsComplete();

  function mount() {
    const result = document.querySelector(historyResult);
    if (!historyComplete && result?.getClientRects().length) {
      historyComplete = true;
      try {
        localStorage.setItem(historyStorageKey, 'true');
      } catch {
        // Keep completion in memory while this page is open.
      }
    }

    const anchor = document.querySelector(quizAnchor);
    if (!anchor || anchor.parentElement.contains(quiz.section)) return;
    const hint = document.createElement('p');
    hint.className = 'course-native-quiz-rotation-hint';
    hint.textContent = 'Чтобы пройти тест, поверните телефон в\u00a0горизонтальное положение.';
    anchor.after(hint, quiz.section);
  }

  document.addEventListener('click', event => {
    let message;
    if (event.target.closest(historyButton)) {
      mount();
      if (!historyComplete) message = 'Заполните историю зависимости, чтобы иметь возможность оценить ситуацию';
    } else if (event.target.closest(checklistButton) && !quiz.isComplete()) {
      message = 'Чтобы открыть чек-лист, ответьте на\u00a0все вопросы теста и\u00a0посмотрите результат.';
    }
    if (!message) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    prompt(message);
  }, true);

  let pending = false;
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; mount(); });
  }).observe(document.body, {subtree: true, childList: true});
  mount();
})();
