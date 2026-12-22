/* Mount the module 6–8 quizzes and gate their checklists on viewed results. */
(() => {
  const {create, prompt} = window.courseNativeQuiz;
  const quizzes = window.laterCourseQuizzes.map(config => ({
    ...config,
    quiz: create({...config, className: 'later-course-quiz'})
  }));
  let pending = false;

  function mount() {
    pending = false;
    for (const {anchorKey, quiz} of quizzes) {
      const anchor = document.querySelector('.player-rich-text-editor p[data-key="' + anchorKey + '"]');
      if (!anchor || anchor.parentElement.contains(quiz.section)) continue;
      const hint = document.createElement('p');
      hint.className = 'course-native-quiz-rotation-hint';
      hint.textContent = 'Чтобы пройти тест, поверните телефон в\u00a0горизонтальное положение.';
      anchor.after(hint, quiz.section);
    }
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-focus-block-key]');
    if (!button) return;
    const match = quizzes.find(({continueKey}) => continueKey === button.dataset.focusBlockKey);
    if (!match || match.quiz.isComplete()) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    prompt('Чтобы открыть чек-лист, ответьте на\u00a0все вопросы теста и\u00a0посмотрите результат.');
  }, true);

  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(mount);
  }).observe(document.body, {subtree: true, childList: true});
  mount();
})();
