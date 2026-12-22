/* Module 4 diagnostic quiz and its continuation gate. */
(() => {
  const key = 'Dependency_free:m4-quiz:v1';
  const anchorKey = '43e0460d-1d85-4458-9332-eecdb260fb24';
  const continueKey = 'e6890497-3a5f-43f1-a4e6-7ff76437cb09';
  const quiz = window.courseNativeQuiz.create({
    ...window.m4QuizData, key, className: 'm4-native-quiz',
    label: 'Диагностика степени кризиса в семье'
  });

  function mount() {
    const anchor = document.querySelector('.player-rich-text-editor p[data-key="' + anchorKey + '"]');
    if (!anchor || anchor.parentElement.querySelector('.m4-native-quiz')) return;
    const hint = document.createElement('p');
    hint.className = 'course-native-quiz-rotation-hint';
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
