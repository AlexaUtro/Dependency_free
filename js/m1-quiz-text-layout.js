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
  function fitQuestion(slide, scale) {
    const title = slide.querySelector('.player-shape-view_direction .published-rich-text');
    const answers = slide.querySelector('.player-shape-view_content:has(.choice-view)');
    if (!title || !answers) {
      slide.classList.remove('m1-fit-question');
      return;
    }

    for (const br of title.querySelectorAll('br')) br.replaceWith(' ');
    slide.classList.add('m1-fit-question');

    const availableHeight = slide.offsetHeight * scale;
    const targetSize = Math.min(20, Math.max(15, availableHeight * 0.095));
    const lastAnswer = answers.querySelector('.column-container');
    if (!lastAnswer) return;
    const stage = slide.getBoundingClientRect();

    for (let size = targetSize; size >= 10; size -= 0.5) {
      slide.style.setProperty('--m1-answer-font', (size / scale) + 'px');
      slide.style.setProperty('--m1-question-font', ((size + 2) / scale) + 'px');
      slide.style.setProperty('--m1-answers-top', (title.offsetHeight + 58) + 'px');
      if (lastAnswer.getBoundingClientRect().bottom <= stage.bottom - 5) break;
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
    if (!result) fitQuestion(slide, scale);
    else slide.classList.remove('m1-fit-question');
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
