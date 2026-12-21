/* Module 3 diagnostic quiz and its continuation gate. */
(() => {
  const key = 'Dependency_free:m3-quiz:v1';
  const anchorKey = '336eb8eb-1906-4f4b-865f-207bb80204a4';
  const continueKey = 'beb89aeb-db82-4739-9a9d-343d51bd264d';
  const quiz = window.courseNativeQuiz.create({
    ...window.m3QuizData, key, className: 'm3-native-quiz',
    label: 'Диагностика признаков зависимости'
  });

  function mount() {
    const anchor = document.querySelector('.player-rich-text-editor p[data-key="' + anchorKey + '"]');
    if (!anchor || anchor.parentElement.querySelector('.m3-native-quiz')) return;
    const hint = document.createElement('p');
    hint.className = 'm3-quiz-rotation-hint';
    hint.textContent = 'Чтобы пройти тест, поверните телефон в\u00a0горизонтальное положение.';
    anchor.after(hint, quiz.section);
  }

  document.addEventListener('click', event => {
    if (quiz.isComplete() || !event.target.closest('button[data-focus-block-key="' + continueKey + '"]')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    window.courseNativeQuiz.prompt('Чтобы открыть чек-лист, ответьте на\u00a0все вопросы теста и\u00a0посмотрите результат.');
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
