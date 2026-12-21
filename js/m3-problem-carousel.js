/* Replace the unavailable module 3 embed with three locally hosted slides. */
(() => {
  const hintSelector = 'p[data-key="e5632718-782c-4bf5-9134-c960a41ff29d"]';
  const slides = [
    ['M3_01_husband.webp', 'Муж Марины'],
    ['M3_02_son.webp', 'Сын Марины'],
    ['M3_03_brother.webp', 'Брат Марины']
  ];
  let pending = false;

  function mount() {
    pending = false;
    const hint = document.querySelector(hintSelector);
    if (!hint || hint.nextElementSibling?.matches('.m3-problem-carousel')) return;

    const carousel = document.createElement('section');
    carousel.className = 'm3-problem-carousel';
    carousel.setAttribute('aria-label', 'Истории семьи Марины');

    const image = document.createElement('img');
    image.width = 1440;
    image.height = 810;
    image.loading = 'lazy';
    image.decoding = 'async';

    const controls = document.createElement('div');
    controls.className = 'm3-problem-carousel-controls';
    const currentSlide = document.createElement('span');
    currentSlide.setAttribute('aria-live', 'polite');

    const landscapePhone = matchMedia('(orientation: landscape) and (pointer: coarse) and (max-height: 600px)');
    let index = 0;
    function show(offset) {
      index = (index + offset + slides.length) % slides.length;
      const [file, description] = slides[index];
      image.alt = description;
      image.src = './data/islru-10281117/' + file;
      currentSlide.textContent = (index + 1) + ' из\u00a0' + slides.length;
      currentSlide.setAttribute('aria-label', currentSlide.textContent + '. ' + description);
      if (offset && landscapePhone.matches) carousel.scrollIntoView({block: 'nearest'});
    }

    function button(symbol, label, offset) {
      const element = document.createElement('button');
      element.type = 'button';
      element.textContent = symbol;
      element.setAttribute('aria-label', label);
      element.addEventListener('click', () => show(offset));
      return element;
    }

    carousel.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      show(event.key === 'ArrowLeft' ? -1 : 1);
    });

    controls.append(button('‹', 'Предыдущий слайд', -1), currentSlide, button('›', 'Следующий слайд', 1));
    show(0);
    carousel.append(image, controls);
    hint.after(carousel);
  }

  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(mount);
  }).observe(document.body, {subtree: true, childList: true});
  mount();
})();
