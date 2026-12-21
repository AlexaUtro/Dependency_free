/* Alcohol quiz trial: mark the fifth question and offer a fresh attempt. */
(() => {
  const currentUrl = new URL(location.href);
  if (currentUrl.searchParams.has('retake')) {
    try {
      localStorage.removeItem('ispring::{3A092672-03DF-4976-A565-245CD1886B3F}');
    } catch {
      // Storage can be disabled by the browser.
    }
    currentUrl.searchParams.delete('retake');
    history.replaceState(null, '', currentUrl);
  }

  const buttonClass = 'm1-alcohol-retake';

  function refresh() {
    const controls = document.querySelector('.smartphone-control-panel, .quiz-control-panel');
    if (!controls) return;
    const frame = controls.closest('.quiz-tablet-skin, .main-container');
    const questionNumber = frame?.querySelector('.smartphone-top-panel__title')?.textContent || controls.textContent;
    const finalQuestion = /Вопрос\s+5\s+из\s+5/i.test(questionNumber);
    document.documentElement.classList.toggle('m1-alcohol-last-question', finalQuestion);
    const next = controls.querySelector('button[class*="_next"]') ||
      [...controls.querySelectorAll('button')].find(button => button.textContent.trim() === 'Далее');
    if (next && finalQuestion) next.setAttribute('aria-label', 'Показать результат');
    else if (next?.getAttribute('aria-label') === 'Показать результат') next.removeAttribute('aria-label');

    const result = frame?.textContent.includes('Уровень ситуации');
    const mobile = controls.classList.contains('smartphone-control-panel');
    const existing = document.querySelector('.' + buttonClass);
    if (!result) {
      existing?.remove();
      return;
    }
    if (existing) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = buttonClass;
    button.textContent = 'Пройти тест еще раз';
    button.addEventListener('click', () => {
      const url = new URL(location.href);
      url.searchParams.set('retake', '1');
      location.replace(url);
    });
    if (mobile) controls.append(button);
    else document.body.append(button);
  }

  new MutationObserver(refresh).observe(document.body, {subtree: true, childList: true, characterData: true});
  refresh();
})();
