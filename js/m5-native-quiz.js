/* Module 5 knowledge check and its continuation gate. */
(() => {
  const key = 'Dependency_free:m5-quiz:v1';
  const anchorKey = '8ed151e6-c354-454f-8598-416728287c24';
  const continueKey = '53563cc4-f7e3-4373-84d9-9051f0ee605a';
  const quiz = window.courseNativeQuiz.create({
    ...window.m5QuizData, key, className: 'm5-native-quiz',
    label: 'Проверьте, как вы поняли материал'
  });

  function mount() {
    const anchor = document.querySelector('.player-rich-text-editor p[data-key="' + anchorKey + '"]');
    if (!anchor || anchor.parentElement.querySelector('.m5-native-quiz')) return;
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
