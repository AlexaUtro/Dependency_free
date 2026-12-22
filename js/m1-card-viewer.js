(() => {
  const desktop = matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');
  const mobileBackImages = [
    'alcohol_emo', 'alcohol_fin', 'alcohol_soc',
    'drugs_emo', 'drugs_fin', 'drugs_soc',
    'gambling_emo', 'gambling_fin', 'gambling_soc',
    'todler_back', 'kid_back', 'teen_back'
  ].map(name => 'M4_' + name).concat(['M5_alcohol_back', 'M5_drugs_back', 'M5_gambling_back'])
    .map(name => 'img[src$="/' + name + '.webp"]').join(', ');
  const backImages = 'img[src$="/M1_alcohol_back.webp"], img[src$="/M1_drugs_back.webp"], img[src$="/M1_gambling_back.webp"], ' + mobileBackImages;
  const dialog = document.createElement('dialog');
  dialog.className = 'm1-card-viewer';
  dialog.setAttribute('aria-label', 'Оборот флип-карточки');

  const image = document.createElement('img');
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'Закрыть просмотр');
  close.addEventListener('click', () => dialog.close());
  dialog.append(image, close);
  document.body.append(dialog);

  let opener;
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    opener?.focus({ preventScroll: true });
    opener = undefined;
  });

  function addControls() {
    const availableImages = desktop.matches ? backImages : mobileBackImages;
    for (const back of document.querySelectorAll(availableImages)) {
      const frame = back.closest('._ajBEuR');
      if (!frame || frame.querySelector('.m1-card-enlarge')) continue;

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'm1-card-enlarge';
      if (back.matches(mobileBackImages)) button.classList.add('m4-card-enlarge');
      button.textContent = 'На весь экран';
      button.setAttribute('aria-haspopup', 'dialog');
      for (const type of ['keydown', 'pointerdown', 'pointerup', 'touchstart', 'touchend']) {
        button.addEventListener(type, event => event.stopPropagation());
      }
      button.addEventListener('click', event => {
        event.stopPropagation();
        const currentBack = frame.querySelector(backImages);
        if (!currentBack || !frame.closest('._M60jwe') || dialog.open) return;
        opener = button;
        image.alt = currentBack.alt || 'Оборот флип-карточки';
        image.src = currentBack.currentSrc || currentBack.src;
        dialog.showModal();
        close.focus();
      });
      frame.append(button);
    }
  }

  let pending = false;
  function scheduleControls() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      addControls();
    });
  }

  new MutationObserver(scheduleControls).observe(document.body, {
    childList: true,
    subtree: true
  });
  desktop.addEventListener('change', scheduleControls);
  addControls();
})();
