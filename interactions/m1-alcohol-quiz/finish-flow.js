/* Alcohol quiz trial: show the result action after the last answer. */
(() => {
  const dialog = document.createElement('dialog');
  dialog.className = 'm1-quiz-answer-dialog';
  dialog.setAttribute('aria-labelledby', 'm1-quiz-answer-message');
  dialog.innerHTML = '<div class="m1-quiz-dialog-icon" aria-hidden="true">i</div>' +
    '<p id="m1-quiz-answer-message">Вы не&nbsp;выбрали вариант ответа. Выберите один из&nbsp;вариантов, чтобы&nbsp;перейти к&nbsp;следующему вопросу.</p>' +
    '<form method="dialog"><button autofocus>ОК</button></form>';
  document.body.append(dialog);

  document.addEventListener('m1-quiz-answer-required', () => {
    if (!dialog.open) dialog.showModal();
  });

  let reportedCompletion = false;
  function refresh() {
    if (!reportedCompletion && parent !== window) {
      const result = [...document.querySelectorAll('.quiz-slide-visualizer .published-rich-text')]
        .find(text => text.getClientRects().length && text.textContent.includes('Уровень ситуации'));
      if (result) {
        reportedCompletion = true;
        parent.postMessage('m1-quiz-completed', location.origin);
      }
    }
    const controls = document.querySelector('.smartphone-control-panel, .quiz-control-panel');
    if (!controls) return;
    const finish = [...controls.querySelectorAll('.quiz-control-panel__container_left button')]
      .find(button => button.textContent.trim() === 'Завершить');
    finish?.classList.add('m1-quiz-hide-finish');
    const frame = controls.closest('.quiz-tablet-skin, .main-container');
    const questionNumber = frame?.querySelector('.smartphone-top-panel__title')?.textContent || controls.textContent;
    const finalQuestion = /Вопрос\s+5\s+из\s+5/i.test(questionNumber);
    const next = controls.querySelector('button.m1-alcohol-result-button, button[class*="_next"]') ||
      [...controls.querySelectorAll('button')].find(button => button.textContent.trim() === 'Далее');
    const question = frame?.querySelector('.quiz-slide-visualizer');
    const answered = Boolean(question?.querySelector('.choice-view__choice-container[aria-checked="true"]'));
    const awaitingAnswer = Boolean(question?.querySelector('.choice-view') && !answered);
    next?.classList.toggle('m1-quiz-awaiting-answer', awaitingAnswer);
    const showResultButton = finalQuestion && answered;
    if (next && showResultButton && !next.querySelector('.m1-alcohol-result-label')) {
      const label = document.createElement('span');
      label.className = 'm1-alcohol-result-label';
      label.textContent = 'К результату';
      next.classList.add('m1-alcohol-result-button');
      next.setAttribute('aria-label', label.textContent);
      next.append(label);
    } else if (next?.classList.contains('m1-alcohol-result-button') && !showResultButton) {
      next.classList.remove('m1-alcohol-result-button');
      next.removeAttribute('aria-label');
      next.querySelector('.m1-alcohol-result-label')?.remove();
    }

  }

  new MutationObserver(refresh).observe(document.body, {subtree: true, childList: true, characterData: true, attributeFilter: ['aria-checked']});
  refresh();
})();
