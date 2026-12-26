$('.symbols').insertAdjacentHTML(
  'beforeend',
  '<defs><clipPath id="arch" clipPathUnits="objectBoundingBox"><path d="M0 1V.37H.06V.31H.13C.1 .13 .4 .15 .5 0C.6 .15 .9 .13 .87 .31H.94V.37H1V1Z"/></clipPath></defs>',
);

const categoryGrid = $('.category-grid');
if (categoryGrid) {
  const groups = new Map();
  for (const piece of sectionProducts) {
    const folder = categoryPath(piece);
    if (!groups.has(folder)) groups.set(folder, []);
    groups.get(folder).push(piece);
  }
  categoryGrid.innerHTML = Array.from(groups, ([folder, pieces], index) => {
    const cover = pieces.find((p) => p.story) || pieces.find((p) => p.color) || pieces[0];
    const view = cover.story ? 'story' : cover.color ? 'styled' : 'front';
    return `<a class="category-card" data-kind="${cover.kind}" href="${root}products/${folder}/">
      <img class="cover-${view}" src="${source(cover, view)}" alt="" loading="${index < 2 ? 'eager' : 'lazy'}">
      <div><h2>${categoryName(cover)}</h2><span>${pieces.length} ${pieces.length === 1 ? 'piece' : 'pieces'}</span></div>
      ${svg('up')}
    </a>`;
  }).join('');
}

if ($('.arches'))
  deferImages(
    $('.arches'),
    shop.moods
      .map(
        ([label, id, filter]) =>
          `<a href="${collectionsPath(filter)}"><div>${img(source(byId[id], 'arch'))}</div><b>${label}</b></a>`,
      )
      .join(''),
  );
if ($('#styleLinks'))
  $('#styleLinks').innerHTML = shop.families
    .filter((f) => !department || (f.department || 'Women') === department)
    .map((f) => `<a class="chip" href="${collectionsPath(f.style)}">${f.style} ${svg('up')}</a>`)
    .join('');

function lookItems(p) {
  return [p, byId[p.blouse]].filter(Boolean);
}
function lineItem(p) {
  return `<div class="row"><a class="product" href="${pathFor(p)}">${img(source(p))}<div><span>${p.style}</span><strong>${p.name}</strong></div></a>${save(p)}</div>`;
}
function lookPanel(p) {
  return (
    lineItem(p) +
    (p.pair
      ? '<small>Pairs well with</small>' + lineItem(byId[p.pair])
      : p.blouse
        ? lineItem(byId[p.blouse])
        : '') +
    productLink(p, 'View ' + p.name)
  );
}
function gallery(list) {
  return list
    .map(
      (p) => `<article class="tile">
    <a href="${pathFor(p)}"><div>${img(source(p, p.color ? 'styled' : 'front'), p.name)}</div><span>${p.style}</span><h3>${p.name}</h3></a>
    ${save(p)}</article>`,
    )
    .join('');
}

if ($('[data-list]')) {
  const category = document.body.dataset.category;
  const list = category
    ? products.filter((p) => categoryPath(p) === category)
    : page === 'bridal'
      ? wedding
      : sectionProducts;
  deferImages($('[data-list]'), gallery(list));
}

strip(
  'look',
  outfits,
  (p, i) =>
    `<button data-do="focus:look:${i}" aria-label="Try ${p.name}">${img(source(p, 'styled'), p.name)}</button>`,
  Math.max(
    0,
    outfits.findIndex(
      (p) => p.id === (new URLSearchParams(location.search).get('look') || bridal[weddingStart]?.id),
    ),
  ),
);
strip(
  'silk',
  sectionProducts.filter((p) => p.color),
  (p) =>
    `<div class="card" style="--c:${p.color}"><a class="face" aria-label="${p.name}" href="${pathFor(p)}" draggable="false"><b>${p.name}</b>${img(source(p, 'styled'))}<strong>${p.style}</strong></a>${save(p)}</div>`,
  0,
);
strip(
  'bride',
  repeatForArc(bridal),
  (p, i) => `<button data-do="focus:bride:${i}" aria-label="${p.name}">${img(storySrc(p))}</button>`,
  weddingStart,
);
strip(
  'edit',
  repeatForArc(stories),
  (p, i) =>
    `<article><button class="editView" data-do="focus:edit:${i}">${img(storySrc(p))}<span><small>${p.style}</small>${p.name}</span></button>${save(p)}<div class="editRow"><a href="${pathFor(p)}" draggable="false">View piece ↗</a></div></article>`,
  2,
);

$('.fan')?.addEventListener('pointermove', (e) => {
  const card = e.target.closest('.card');
  if (!card || motion.matches) return;
  const b = card.getBoundingClientRect();
  card.style.setProperty('--pitch', ((e.clientY - b.top) / b.height - 0.5) * -18 + 'deg');
  card.style.setProperty('--tilt', ((e.clientX - b.left) / b.width - 0.5) * 28 + 'deg');
});
$('.fan')?.addEventListener('pointerout', (e) => {
  const card = e.target.closest('.card');
  if (card && !card.contains(e.relatedTarget)) {
    card.style.removeProperty('--tilt');
    card.style.removeProperty('--pitch');
  }
});

function styleLook(p) {
  const lower = p.kind === 'Trousers';
  const coords =
    p.department === 'Men'
      ? [
          [51, lower ? 67 : 30],
          [53, lower ? 30 : 67],
        ]
      : [
          [57, 67],
          [32, 22],
        ];
  const items = lookItems(p);
  openPanel(
    'styling',
    p.name,
    `<div class="model"><h3>${p.name}</h3><div>${img(source(p, 'styled'))}
    ${items.map((item, i) => `<button data-do="detail:${item.id}" class="spot" style="left:${coords[i][0]}%;top:${coords[i][1]}%" aria-label="${item.name}"><span>${item.name}</span></button>`).join('')}</div></div>
    <aside><h3>In this look</h3>${lookPanel(p)}</aside>`,
  );
}
