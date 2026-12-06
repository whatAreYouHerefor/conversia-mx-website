const workspaceDemo = document.querySelector('.wk-demo');

if (workspaceDemo) {
  const search = workspaceDemo.querySelector('[data-contact-search]');
  const filters = [...workspaceDemo.querySelectorAll('[data-contact-filter]')];
  const rows = [...workspaceDemo.querySelectorAll('[data-contact-row]')];
  const count = workspaceDemo.querySelector('[data-contact-count]');
  const empty = workspaceDemo.querySelector('[data-contact-empty]');
  const normalize = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

  function filterContacts() {
    const term = normalize(search.value.trim());
    for (const row of rows) {
      const matchesSearch = normalize(row.textContent).includes(term);
      const matchesFilters = filters.every(filter => !filter.value || row.dataset[filter.dataset.contactFilter] === filter.value);
      row.hidden = !(matchesSearch && matchesFilters);
    }
    const visible = rows.filter(row => !row.hidden).length;
    count.textContent = String(visible);
    empty.hidden = visible !== 0;
  }

  search.addEventListener('input', filterContacts);
  for (const filter of filters) filter.addEventListener('change', filterContacts);

  const prompts = [...workspaceDemo.querySelectorAll('[data-demo-prompt]')];
  const responses = [...workspaceDemo.querySelectorAll('[data-demo-response]')];
  const welcome = workspaceDemo.querySelector('[data-demo-welcome]');
  const history = workspaceDemo.querySelector('[data-demo-history]');
  const reset = workspaceDemo.querySelector('[data-demo-reset]');
  const visited = new Set();

  function showAnswer(index) {
    welcome.hidden = index !== null;
    reset.disabled = index === null;
    responses.forEach((response, i) => { response.hidden = i !== index; });
  }

  for (const [index, prompt] of prompts.entries()) {
    prompt.addEventListener('click', () => {
      showAnswer(index);
      if (visited.has(index)) return;
      visited.add(index);
      const entry = document.createElement('button');
      entry.type = 'button';
      entry.textContent = prompt.textContent;
      entry.addEventListener('click', () => showAnswer(index));
      history.prepend(entry);
    });
  }

  reset.addEventListener('click', () => {
    showAnswer(null);
    prompts[0].focus();
  });
  showAnswer(null);
}
