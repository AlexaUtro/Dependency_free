/* Locally hosted slide carousels for the course. */
(() => {
  const carousels = [{
    hintKey: 'e5632718-782c-4bf5-9134-c960a41ff29d',
    preloadSlides: true,
    label: 'Истории семьи Марины',
    slides: [
      ['M3_01_husband.webp', 'Муж Марины'],
      ['M3_02_son.webp', 'Сын Марины'],
      ['M3_03_brother.webp', 'Брат Марины']
    ]
  }, {
    hintKey: '720fcf3b-ae47-4388-b32b-4fb7fa8a5352',
    label: 'Кризис в семье Марины',
    preloadSlides: true,
    slides: [
      ['M4_01_signs.webp', 'Признаки'],
      ['M4_02_proofs.webp', 'Доказательства'],
      ['M4_03_action.webp', 'Действия']
    ]
  }];
  let pending = false;

  function mountCarousel({hintKey, label, slides, preloadSlides}) {
    const hint = document.querySelector('p[data-key="' + hintKey + '"]');
    if (!hint || hint.nextElementSibling?.matches('.course-slide-carousel')) return;

    const carousel = document.createElement('section');
    carousel.className = 'course-slide-carousel';
    carousel.setAttribute('aria-label', label);

    const image = document.createElement('img');
    image.width = 1440;
    image.height = 810;
    image.loading = preloadSlides ? 'eager' : 'lazy';
    image.decoding = 'async';

    if (preloadSlides) {
      image.addEventListener('load', () => {
        for (const [file] of slides.slice(1)) {
          const preview = new Image();
          preview.fetchPriority = 'low';
          preview.src = './data/islru-10281117/' + file;
        }
      }, {once: true});
    }

    const controls = document.createElement('div');
    controls.className = 'course-slide-carousel-controls';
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

  function mount() {
    pending = false;
    carousels.forEach(mountCarousel);
  }

  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(mount);
  }).observe(document.body, {subtree: true, childList: true});
  mount();
})();
