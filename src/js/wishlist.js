function read(key) {
  try {
    const data = JSON.parse(localStorage.getItem('mlj-' + key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
let saved = new Set(read('saved').filter((id) => byId[id]));
const save = (p) =>
  `<button class="round save" data-do="save:${p.id}" aria-label="Save ${p.name}" aria-pressed="${saved.has(p.id)}">${svg('heart')}</button>`;

function sync() {
  $('#savedCount').textContent = saved.size || '';
  $$('.save').forEach((b) => {
    const id = b.dataset.do.split(':')[1],
      active = saved.has(id);
    b.setAttribute('aria-pressed', active);
    b.setAttribute('aria-label', (active ? 'Remove from wishlist — ' : 'Save to wishlist — ') + byId[id].name);
    if (b.querySelector('span'))
      b.querySelector('span').textContent = active ? 'Saved to wishlist' : 'Save to wishlist';
  });
}
function refreshSaved() {
  saved = new Set(read('saved').filter((id) => Object.hasOwn(byId, id)));
  if (page === 'wishlist') wishlist();
  sync();
}
addEventListener('pageshow', refreshSaved);
addEventListener('storage', (e) => {
  if (e.key === 'mlj-saved' || !e.key) refreshSaved();
});
function toggleSaved(p) {
  if (saved.has(p.id)) saved.delete(p.id);
  else saved.add(p.id);
  let persistent = true;
  try {
    localStorage.setItem('mlj-saved', JSON.stringify([...saved]));
  } catch {
    persistent = false;
  }
  if (page === 'wishlist') wishlist();
  sync();
  if (!dialog.open)
    notify(
      !persistent
        ? 'Wishlist storage is unavailable in this browser'
        : saved.has(p.id)
          ? 'Saved to wishlist'
          : 'Removed from wishlist',
    );
}

function wishlist() {
  const list = [...saved].map((id) => byId[id]);
  $('#wishlist').innerHTML = list.length
    ? `<p>Ask about availability by phone or send us your selection.</p>
    <div class="contact">${telephone}${external(wa('Hello ' + shop.name + ', could you tell me about these pieces?\n' + list.map((p) => p.name + ' · ' + p.id).join('\n')), 'Enquire on WhatsApp ↗', 'link')}${socialLink}</div>
    <div class="gallery">${gallery(list)}</div>`
    : `<p>Tap the heart on a piece to save it here.</p><a class="pill" href="${route('collections')}">Browse the catalogue</a>`;
}

if (page === 'wishlist') wishlist();
