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

    for (const br of [...title.querySelectorAll('br'), ...answers.querySelectorAll('.choice-view__rich-text-view br')]) {
      br.replaceWith(' ');
    }
    slide.classList.add('m1-fit-question');

    const viewport = slide.closest('.quiz-tablet-skin').getBoundingClientRect();
    const availableHeight = slide.offsetHeight * scale;
    const answerSize = Math.min(21, availableHeight * 0.076, viewport.width * 0.030);
    slide.style.setProperty('--m1-answer-font', (answerSize / scale) + 'px');
    slide.style.setProperty('--m1-question-font', ((answerSize + 2) / scale) + 'px');
    slide.style.setProperty('--m1-answers-top', (title.offsetHeight + 50) + 'px');
    slide.style.setProperty('--m1-answer-gap', '0px');
    const rows = [...answers.querySelectorAll('.choice-view')];
    const last = rows.at(-1);
    if (!last || rows.length < 2) return;
    const freeSpace = slide.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom - 10;
    const gap = Math.max(0, Math.min(12, freeSpace / (rows.length - 1)));
    slide.style.setProperty('--m1-answer-gap', (gap / scale) + 'px');
  }

  function formatResult(slide) {
    const title = slide.querySelector('.player-shape-view_direction .published-rich-text');
    if (!title || !title.textContent.includes('Уровень ситуации')) return null;
    if (title.querySelector('.m1-result-score')) return title;

    const fields = [...slide.querySelectorAll('.player-shape-view:not(.player-shape-view_direction) .published-rich-text')];
    const label = fields.find(field => field.textContent.trim() === 'Вы набрали:');
    const scoreText = field => field.textContent.replace(/[\u200b\ufeff]/g, '').trim();
    const score = fields.find(field => /^\d+\s+из\s+\d+/u.test(scoreText(field)));
    if (!label || !score) return title;
    const labelShape = label.closest('.player-shape-view');
    slide.style.setProperty('--m1-result-top', labelShape.style.top);
    const row = document.createElement('p');
    row.className = 'm1-result-score';
    const value = document.createElement('strong');
    value.textContent = scoreText(score).replace(/\s+/g, ' ');
    row.append(label.textContent.trim() + ' ', value);
    title.prepend(row);
    labelShape.classList.add('m1-result-score-source');
    score.closest('.player-shape-view').classList.add('m1-result-score-source');
    slide.classList.add('m1-result-summary');
    return title;
  }

  function fitResult(slide, title, scale) {
    if (!title) return;
    const stage = slide.getBoundingClientRect();
    const skin = slide.closest('.quiz-tablet-skin');
    const controls = skin.querySelector('.smartphone-control-panel');
    const hasVisibleButtons = [...(controls?.querySelectorAll('button') || [])].some(button => button.getClientRects().length);
    skin.classList.toggle('m1-result-empty-controls', !hasVisibleButtons);
    const bottom = hasVisibleButtons ? stage.bottom : skin.getBoundingClientRect().bottom;
    const target = Math.min(23, Math.max(15, (bottom - stage.top) * 0.105));
    for (let size = target; size >= 10; size -= 0.5) {
      slide.style.setProperty('--m1-result-font', (size / scale) + 'px');
      if (title.getBoundingClientRect().bottom <= bottom - 10) break;
    }
  }

  function refresh() {
    pending = false;
    const slide = document.querySelector('.quiz-slide-visualizer');
    const result = slide?.textContent.includes('Уровень ситуации');
    const summary = result ? formatResult(slide) : null;
    if (slide) applyTypography(slide);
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
    if (!result) {
      skin.classList.remove('m1-result-empty-controls');
      fitQuestion(slide, scale);
    }
    else {
      slide.classList.remove('m1-fit-question');
      fitResult(slide, summary, scale);
    }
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
