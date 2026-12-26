const collectionSection = document.getElementById('collections');
if (collectionSection) {
  if (location.hash === '#rack') location.replace('#collections');
  const homeRail = page === 'index';
  const titleTag = homeRail ? 'h2' : 'h1';
  const tools =
    '<div class="filters"></div><div class="collection-tools"><label>' +
    svg('search') +
    '<input type="search" placeholder="Search items" aria-label="Search collections"/></label><select aria-label="Filter by style" id="styles"></select></div>';
  collectionSection.innerHTML = `<small>Menswear &amp; womenswear</small>
 <${titleTag} class="title"><em>Collections</em></${titleTag}>
 ${homeRail ? '' : tools}
 <div class="rail-window"><div class="rail"></div></div>
 <div class="controls" id="railNav"></div>
 ${homeRail ? '' : '<div class="gallery" id="results"></div>'}`;
}
let filter = 'All pieces';
const matches = (p, f) => f === 'All pieces' || [p.department, p.kind, p.style, ...p.tags].includes(f);
const filters = ['All pieces', ...departments, 'Wedding', 'Formal', 'Festive', 'Everyday'];
if (page === 'collections') {
  $('#styles').innerHTML =
    '<option value="">All styles</option>' +
    [...new Set(products.flatMap((p) => [p.style, p.kind, ...p.tags]))]
      .sort()
      .map((t) => `<option>${t}</option>`)
      .join('');
}
function renderRail() {
  const term = $('.collection-tools input').value.trim().toLowerCase();
  const words = term
    .replace(/['’]s\b/g, '')
    .replace(/\bpajama/g, 'pyjama')
    .split(/[\s-]+/)
    .filter(Boolean);
  const items = products.filter((p) => {
    if (!matches(p, filter)) return false;
    if (!words.length) return true;
    const tokens = [p.name, p.department, p.kind, p.style, p.description, ...p.tags]
      .join(' ')
      .toLowerCase()
      .split(/[\s-]+/);
    return words.every((word) => tokens.some((token) => token.startsWith(word)));
  });
  $('.filters').innerHTML = filters
    .map(
      (f) =>
        `<button data-do="filter:${f}" class="${f === filter ? 'active' : ''}">${f}<span>${products.filter((p) => matches(p, f)).length}</span></button>`,
    )
    .join('');
  showHangers(items);
  $('#results').innerHTML = gallery(items);
  const url = new URL(location.href);
  if (filter === 'All pieces') url.searchParams.delete('style');
  else url.searchParams.set('style', filter);
  if (term) url.searchParams.set('q', term);
  else url.searchParams.delete('q');
  if (location.protocol !== 'file:') history.replaceState(null, '', url);
}
function showHangers(items) {
  $('.rail').innerHTML =
    items
      .map(
        (p, i) =>
          `<a class="hanger" style="animation-delay:${Math.min(i, 10) * 32}ms" href="${pathFor(p)}">${img(source(p))}<span>${p.name} · ${p.style}</span></a>`,
      )
      .join('') ||
    '<p>No pieces found. <button class="link" data-do="filter:All pieces">Reset filters</button></p>';
  $('.rail-window').scrollLeft = 0;
  $('#railNav').innerHTML = arrows(
    'rail',
    page === 'index'
      ? `<a class="link browse-all" href="${route('collections')}">View all collections ↗</a>`
      : `<span>${items.length} ${items.length === 1 ? 'piece' : 'pieces'}</span>`,
  );
  railButtons();
}
function railButtons() {
  const el = $('.rail-window');
  $('#railNav button:first-child').disabled = el.scrollLeft < 2;
  $('#railNav button:last-child').disabled = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
}
function setFilter(f, query = '') {
  filter = f;
  $('#styles').value = [...$('#styles').options].some((opt) => opt.value === f) ? f : '';
  $('.collection-tools input').value = query;
  renderRail();
  const selected = $('.filters .active');
  if (selected) $('.filters').scrollLeft = selected.offsetLeft - 40;
}
if (collectionSection) {
  $('.rail-window').onscroll = railButtons;
  const startRail = () => {
    if (page === 'index') return showHangers(products);
    $('.collection-tools input').oninput = renderRail;
    $('#styles').onchange = (e) => setFilter(e.target.value || 'All pieces');
    const params = new URLSearchParams(location.search);
    const initial = params.get('style');
    setFilter(products.some((p) => matches(p, initial)) ? initial : 'All pieces', params.get('q') || '');
  };
  if (page === 'index' && location.hash !== '#collections' && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        startRail();
      },
      { rootMargin: '420px' },
    );
    observer.observe(collectionSection);
  } else startRail();
}
