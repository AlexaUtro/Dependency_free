(() => {
  const desktop = matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');
  const backImages = 'img[src$="/M1_alcohol_back.webp"], img[src$="/M1_drugs_back.webp"], img[src$="/M1_gambling_back.webp"], img[src$="/M4_alcohol_emo.webp"], img[src$="/M4_alcohol_fin.webp"], img[src$="/M4_alcohol_soc.webp"], img[src$="/M4_drugs_emo.webp"], img[src$="/M4_drugs_fin.webp"], img[src$="/M4_drugs_soc.webp"], img[src$="/M4_gambling_emo.webp"], img[src$="/M4_gambling_fin.webp"], img[src$="/M4_gambling_soc.webp"]';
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
    if (!desktop.matches) return;
    for (const back of document.querySelectorAll(backImages)) {
      const frame = back.closest('._ajBEuR');
      if (!frame || frame.querySelector('.m1-card-enlarge')) continue;

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'm1-card-enlarge';
      button.textContent = 'На весь экран';
      button.setAttribute('aria-haspopup', 'dialog');
      button.addEventListener('keydown', event => event.stopPropagation());
      button.addEventListener('click', event => {
        event.stopPropagation();
        const currentBack = frame.querySelector(backImages);
        if (!desktop.matches || !currentBack || dialog.open) return;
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
