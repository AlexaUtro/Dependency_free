/* Save the iSpring player state and reading position for the standalone course. */
window.startCourseWithBrowserProgress = async function (startPlayer) {
  const key = 'Dependency_free:course-progress:v1';
  const positionKey = key + ':position';
  function read(name) {
    try {
      return localStorage.getItem(name);
    } catch {
      return null;
    }
  }

  function write(name, value) {
    try {
      localStorage.setItem(name, value);
    } catch {
      // The course also works when the browser blocks storage.
    }
  }

  function readPosition() {
    try {
      return JSON.parse(read(positionKey));
    } catch {
      return null;
    }
  }

  function scroller() {
    let element = document.querySelector('.player-rich-text-editor');
    while (element) {
      if (/^(auto|scroll)$/.test(getComputedStyle(element).overflowY)) return element;
      element = element.parentElement;
    }
    return document.scrollingElement;
  }

  const storedState = read(key);
  const position = readPosition();
  const player = await startPlayer(storedState || undefined);
  const section = () => player.getCurrentSectionIndex();
  let lastState = storedState;
  let scrollFrame = 0;
  let restoring = Boolean(storedState && position?.section === section() &&
    Number.isFinite(position.top) && position.top > 0);

  function save() {
    const state = player.getSuspendData();
    if (state !== lastState) {
      write(key, state);
      lastState = state;
    }
    if (!restoring) {
      const current = scroller();
      if (current) write(positionKey, JSON.stringify({section: section(), top: current.scrollTop}));
    }
  }

  player.onPersistedStateChange.add(save);
  player.onSelectedSectionChange.add(() => {
    restoring = false;
    requestAnimationFrame(save);
  });
  document.addEventListener('scroll', event => {
    if (restoring || scrollFrame) return;
    if (event.target !== document && event.target !== scroller()) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      save();
    });
  }, {capture: true, passive: true});
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') save();
  });
  window.addEventListener('pagehide', save);

  if (restoring) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!restoring) return;
      const current = scroller();
      if (current) current.scrollTop = position.top;
      restoring = false;
    }));
  }
  return player;
};
