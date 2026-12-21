(() => {
  const tests = [
    ['Алкоголизм', 'alcohol'],
    ['Наркомания', 'drugs'],
    ['Игромания', 'gambling']
  ];
  const disclaimer = 'Эти тесты не ставят диагноз и не заменяют врача.';
  const landscapePhone = matchMedia('(orientation: landscape) and (pointer: coarse) and (max-height: 600px)');
  const groupClass = 'm1-quiz-picker';

  function mount() {
    const editor = document.querySelector('.player-rich-text-editor');
    if (!editor || editor.querySelector('.' + groupClass)) return;

    const paragraph = [...editor.querySelectorAll('p')].find(element =>
      element.textContent.replace(/\s+/g, ' ').trim().startsWith(disclaimer)
    );
    if (!paragraph) return;

    const rotationHint = [...editor.querySelectorAll('p')].find(element =>
      element.textContent.replace(/\s+/g, ' ').trim().startsWith('При просмотре на мобильном разверните устройство') &&
      (element.compareDocumentPosition(paragraph) & Node.DOCUMENT_POSITION_FOLLOWING)
    );
    (rotationHint?.closest('._VmdK0X') || rotationHint)?.classList.add('m1-quiz-mobile-hint');

    const section = document.createElement('section');
    section.className = groupClass;
    section.setAttribute('aria-label', 'Выбор теста диагностики');

    const controls = document.createElement('div');
    controls.className = 'm1-quiz-picker-controls';
    const panels = new Map();

    function select(selected) {
      for (const [type, panel] of panels) {
        const active = type === selected;
        panel.button.setAttribute('aria-expanded', String(active));
        panel.container.hidden = !active;
        if (!active) continue;
        if (panel.container.firstElementChild) {
          if (landscapePhone.matches) panel.container.firstElementChild.scrollIntoView({block: 'start'});
          continue;
        }

        const frame = document.createElement('iframe');
        frame.title = 'Тест «' + panel.button.textContent + '»';
        frame.src = './interactions/m1-' + type + '-quiz/index.html?v=m1-no-unanswered-dialog';
        frame.allowFullscreen = true;
        panel.container.append(frame);
        if (landscapePhone.matches) frame.scrollIntoView({block: 'start'});
      }
    }

    section.append(controls);
    for (const [label, type] of tests) {
      const button = document.createElement('button');
      const container = document.createElement('div');
      container.id = 'm1-quiz-picker-' + type;
      container.hidden = true;
      button.type = 'button';
      button.textContent = label;
      button.setAttribute('aria-controls', container.id);
      button.setAttribute('aria-expanded', 'false');
      button.addEventListener('click', () => select(type));
      panels.set(type, {button, container});
      controls.append(button);
      section.append(container);
    }
    paragraph.before(section);
  }

  landscapePhone.addEventListener('change', event => {
    if (!event.matches) return;
    requestAnimationFrame(() => {
      document.querySelector('.m1-quiz-picker [id]:not([hidden]) iframe')?.scrollIntoView({block: 'start'});
    });
  });

  let pending = false;
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      mount();
    });
  }).observe(document.body, { childList: true, subtree: true });
  mount();
})();
