/* Reflow the exported slide text at its current scale on landscape phones. */
(() => {
  const landscape = matchMedia('(orientation: landscape) and (max-height: 600px)');
  let pending = false;
  function refresh() {
    pending = false;
    const slide = document.querySelector('.quiz-slide-visualizer');
    const result = slide?.textContent.includes('Уровень ситуации');
    document.documentElement.classList.toggle('m1-quiz-result', Boolean(result));

    const skin = slide?.closest('.quiz-tablet-skin');
    if (!landscape.matches || !skin) return;
    const stage = slide.getBoundingClientRect();
    const bounds = skin.getBoundingClientRect();
    if (!stage.width || !slide.offsetWidth) return;

    const scale = stage.width / slide.offsetWidth;
    const gutter = 16;
    slide.style.setProperty('--m1-slide-text-left', ((bounds.left + gutter - stage.left) / scale) + 'px');
    slide.style.setProperty('--m1-slide-text-width', ((bounds.width - 2 * gutter) / scale) + 'px');
    slide.classList.add('m1-wide-slide');
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(refresh);
  }

  new MutationObserver(schedule).observe(document.body, {subtree: true, childList: true, characterData: true});
  window.addEventListener('resize', schedule);
  schedule();
})();
