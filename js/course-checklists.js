/* Save checklist marks in this browser and show them in the course summary. */
(() => {
  const storageKey = 'Dependency_free:checklists:v1';
  const checklists = [{
    title: 'Признаки зависимости у\u00a0вашего близкого',
    instruction: 'ac844c2d-a761-4f5a-9b21-f7879f972c54',
    instructionText: 'Вспомните, какие признаки вы наблюдаете, и\u00a0отметьте их в\u00a0чек-листе.',
    items: [
      'f1b6ecce-c191-42e9-9174-d6ee059f60b2',
      'ab0215ba-ad7d-43c6-a233-ec2be6aafe27',
      '98348ae9-a755-4961-b558-e6139a3c3b4a',
      '23945ce0-fd1d-4269-b45b-491ff32e366d',
      'd5cf0276-6217-4453-9bfe-18d764e592b5',
      'eb9684c5-5200-409e-8b39-8dc3bb947e17',
      '32e9a557-222e-4945-98cc-8756ccbe912e',
      'a1097d09-7700-44fc-9b88-327caac6b552'
    ]
  }, {
    title: 'Убрать триггеры дома',
    instruction: '71ed6da5-5443-4b25-80e5-6c3b7ec8628d',
    instructionText: 'Вспомните все триггеры, которые можете убрать, и\u00a0отметьте их в\u00a0чек-листе',
    items: [
      '9d3a6980-75f5-4da7-9703-1e516f6e8246',
      '270487ca-38af-4442-9eba-c94d82878d51',
      '8f7a45df-53d6-4e9d-a2de-3df826ecfda9',
      '32e33fbf-7e44-4f31-9e9f-f301bc9560a9',
      '4c36f514-e746-4fb1-a556-cb9db692f793',
      'dcaef6bd-e2cf-4f36-8dd3-0d3043fc4a91',
      'bd0a009c-bb02-4d4e-82d6-1728ac5d52c2',
      '15c1a92e-f951-47b1-b580-2cd25c7e57ff',
      '62093100-a1a4-4c99-b663-11d0e820531f',
      '6a4b8fdd-6699-4ccf-9ddb-540d20903b01',
      'b1d05080-c379-426a-833a-3463e7cae224',
      '083c3b4a-1811-4d5d-a3b9-133220f20b90'
    ]
  }];
  const summaryAnchor = 'a2e64ac8-6be6-4d82-a349-8b1b78ab827d';
  const selections = new Map();
  let pending = false;

  function readSelections() {
    try {
      const entries = JSON.parse(localStorage.getItem(storageKey) || '{}');
      if (!entries || typeof entries !== 'object') return;
      selections.clear();
      for (const checklist of checklists) {
        for (const id of checklist.items) {
          if (typeof entries[id] === 'string') selections.set(id, entries[id]);
        }
      }
    } catch {
      // The current page still accepts marks when browser storage is blocked.
    }
  }

  function renderSummary(section) {
    const content = section.querySelector('.course-checklist-summary-items');
    content.replaceChildren();
    for (const checklist of checklists) {
      const marked = checklist.items.map(id => selections.get(id)).filter(Boolean);
      if (!marked.length) continue;
      const title = document.createElement('h3');
      title.textContent = checklist.title;
      const list = document.createElement('ul');
      for (const text of marked) {
        const item = document.createElement('li');
        item.textContent = text;
        list.append(item);
      }
      content.append(title, list);
    }
    if (!content.firstChild) {
      const empty = document.createElement('p');
      empty.textContent = 'Здесь появятся пункты, которые вы отметите в\u00a0чек-листах курса.';
      content.append(empty);
    }
  }

  function mount() {
    pending = false;
    const editor = document.querySelector('.player-rich-text-editor');
    if (!editor) return;

    for (const checklist of checklists) {
      const instruction = editor.querySelector('p[data-key="' + checklist.instruction + '"]');
      if (instruction && !instruction.dataset.checklistInstruction) {
        instruction.dataset.checklistInstruction = 'true';
        instruction.textContent = checklist.instructionText;
      }
      for (const id of checklist.items) {
        const row = editor.querySelector('p[data-key="' + id + '"]');
        if (!row || row.querySelector('.course-checklist-check')) continue;
        const text = row.textContent.replace(/^\s*☐\s*/, '').replace(/\u200b/g, '').trim();
        if (!text) continue;
        const label = document.createElement('label');
        label.className = 'course-checklist-label';
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.className = 'course-checklist-check';
        input.dataset.checklistKey = id;
        input.checked = selections.has(id);
        const caption = document.createElement('span');
        caption.textContent = text;
        label.append(input, caption);
        row.setAttribute('contenteditable', 'false');
        row.replaceChildren(label);
        input.addEventListener('change', () => {
          if (input.checked) selections.set(id, text);
          else selections.delete(id);
          try {
            localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(selections)));
          } catch {
            // Keep the marks available within the current session.
          }
          const summary = document.querySelector('.course-checklist-summary');
          if (summary) renderSummary(summary);
        });
      }
    }

    const anchor = editor.querySelector('p[data-key="' + summaryAnchor + '"]');
    if (!anchor || editor.querySelector('.course-checklist-summary')) return;
    const section = document.createElement('section');
    section.className = 'course-checklist-summary';
    const title = document.createElement('h2');
    title.textContent = 'Сводный чек-лист курса';
    const content = document.createElement('div');
    content.className = 'course-checklist-summary-items';
    section.append(title, content);
    renderSummary(section);
    anchor.after(section);
  }

  readSelections();
  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return;
    readSelections();
    document.querySelectorAll('.course-checklist-check').forEach(input => {
      input.checked = selections.has(input.dataset.checklistKey);
    });
    const summary = document.querySelector('.course-checklist-summary');
    if (summary) renderSummary(summary);
  });
  new MutationObserver(() => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(mount);
    }
  }).observe(document.body, {subtree: true, childList: true});
  mount();
})();
