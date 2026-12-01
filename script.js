const search = document.querySelector('#search');
const cards = [...document.querySelectorAll('.doc-card')];
const emptyState = document.querySelector('#empty-state');

search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  for (const card of cards) {
    const matches = `${card.textContent} ${card.dataset.search}`.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  }
  emptyState.hidden = visible > 0;
});

document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === 'Escape' && document.activeElement === search) {
    search.value = '';
    search.dispatchEvent(new Event('input'));
    search.blur();
  }
});
