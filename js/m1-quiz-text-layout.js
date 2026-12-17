/* Reflow the exported slide text at its current scale on landscape phones. */
(() => {
  const landscape = matchMedia('(orientation: landscape) and (max-height: 600px)');
  const preposition = /(^|[^\p{L}\p{N}\u2011-])(без|близ|в|во|вне|для|до|за|из|из[\u2011-](?:за|под)|к|ко|меж|между|на|над|не|ни|о|об|обо|от|перед|по|под|при|про|с|со|у|через|и|а|но|или)(?= +\S)/giu;
  const glue = value => value.replace(preposition, '$1$2\u0000')
    .replace(/\u0000 +/g, '\u00a0')
    .replace(/(из)-(за|под)(?=\u00a0)/giu, '$1\u2011$2');
  let pending = false;

  function applyTypography(slide) {
    for (const text of slide.querySelectorAll('.published-rich-text')) {
      const nodes = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
      while (nodes.nextNode()) {
        const node = nodes.currentNode;
        const formatted = glue(node.data);
        if (formatted !== node.data) node.data = formatted;
      }
    }
  }
  function refresh() {
    pending = false;
    const slide = document.querySelector('.quiz-slide-visualizer');
    if (slide) applyTypography(slide);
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
