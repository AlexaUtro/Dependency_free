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
  }, {
    title: 'Доказательства для\u00a0врача',
    instruction: '74ffbba5-2093-4275-b429-9a0ee79de49d',
    instructionText: 'Отметьте в\u00a0чек-листе все, что можете собрать.',
    summaryDetails: {
      '78857f4d-1e7b-4df4-841c-5169292a03e7': [
        '06df90df-7513-4c44-8d7b-da7a2e33b7f5',
        '095870bf-dfce-45d5-9237-0880dc6ec697',
        '26ef6dbf-03fb-405c-89e8-fe80e46c9194'
      ]
    },
    items: [
      '8680166a-e18a-4274-9f6f-0e537cfa52ff',
      '82ef002e-fa8b-480f-b6f9-7d2200cafce6',
      '78857f4d-1e7b-4df4-841c-5169292a03e7',
      'c7250edc-4bb7-4221-8343-d2fbcde3b919',
      '0f89f2ea-f121-4078-aed7-2eda46e4f738',
      '0b04c814-82a8-4d00-8144-22a9e9643645',
      '0590198b-92eb-49bb-ab04-a1075a480791',
      '142bc671-bb62-4695-8296-d294c8bc98a0',
      'a52b8d1b-21ed-4a09-8eb9-0ab2188f8a54'
    ]
  }, {
    title: 'Защита семьи за\u00a024 часа',
    items: [
      '17aa71b3-884f-423f-8fe1-284d28e13307',
      'd7c578af-57b3-45bf-9649-a3251aa661d2',
      '915d54c0-2f7e-4a7e-8cf7-601c2c144b5e',
      '91146579-a33e-4e24-8801-2cef4fcc4e06',
      '2fcbba3c-7ccb-491c-853c-848d5996d670',
      '6a62fb39-1acc-4f6f-8931-20e22f5ae1ba',
      '91d8a937-f107-4e1f-9465-ad09d2a1c826',
      'eed61b80-1495-4af6-ac49-8e2e1ef3ec79',
      '2b35cb5d-e8b0-40c8-a05c-8a1682e99be4',
      '5e90fc7a-1840-45a5-942f-e399f0adff28',
      '63fa9801-01d5-40ea-b934-f53de2374b38',
      '963ab002-ecd2-4c4d-baeb-afb8f0343ffe',
      '638276e5-8136-444d-ba66-0faeb7ddb53b',
      '786a1dea-f871-4528-9483-6565facb0f98',
      'bed207d5-e66d-4e64-808b-593add9f616e',
      'e50342a5-0b0f-405d-a6b4-a8bd8242a5f4',
      'bbbba213-205b-4166-996c-a3fd6f5ee17f',
      '0c2cea67-56cf-4ebc-a73d-9136a717d0cc',
      '5655baf5-d816-4715-8934-e41cedcaf958'
    ]
  }, {
    title: 'Помощь зависимому близкому',
    items: [
      'ee087c62-cf08-4b68-8f1c-409a5710131f',
      '8f68a397-419c-46d1-9b19-64cb3cafb8e0',
      '415ecc5e-41df-4693-a755-23ae7cd41544',
      '13ddb522-d292-401e-ba18-1fd9dc15068e',
      '6a6133aa-5438-4a21-9198-1ccdc1a6c372',
      'cc5581bd-00ad-4b4f-8199-87f243b0197b',
      '24f9b730-d549-4e9b-81fb-6ba5b5616c8e'
    ]
  }];
  const checklistStarts = checklists.map(({items}) => 'p[data-key="' + items[0] + '"]').join(', ');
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

    for (const row of editor.querySelectorAll(checklistStarts)) {
      row.closest('.continue-block-group')?.classList.add('course-checklist-group');
    }

    for (const checklist of checklists) {
      const instruction = checklist.instruction && editor.querySelector('p[data-key="' + checklist.instruction + '"]');
      if (instruction && !instruction.dataset.checklistInstruction) {
        instruction.dataset.checklistInstruction = 'true';
        instruction.textContent = checklist.instructionText;
      }
      for (const id of checklist.items) {
        const row = editor.querySelector('p[data-key="' + id + '"]');
        if (!row || row.querySelector('.course-checklist-check')) continue;
        const copy = row.cloneNode(true);
        copy.querySelectorAll('br').forEach(lineBreak => lineBreak.replaceWith('\n'));
        const text = copy.textContent.replace(/^\s*☐\s*/, '').replace(/\u200b/g, '').trim();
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
          if (input.checked) {
            const details = (checklist.summaryDetails?.[id] || []).map(key =>
              editor.querySelector('p[data-key="' + key + '"]')?.textContent.trim()
            ).filter(Boolean);
            selections.set(id, [text, ...details].join(' '));
          } else selections.delete(id);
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
    // The player can replace the rows when opening a checklist. Mount before paint.
    if (document.querySelector(checklistStarts)) {
      mount();
      return;
    }
    if (!pending) {
      pending = true;
      requestAnimationFrame(mount);
    }
  }).observe(document.body, {subtree: true, childList: true});
  mount();
})();
