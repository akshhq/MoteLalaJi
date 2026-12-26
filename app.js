'use strict';
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 700px)');
const byId = Object.fromEntries(products.map((p) => [p.id, p]));
const outfits = products.filter((p) => p.color);
const silks = outfits.filter((p) => p.kind === 'Silk sarees');
const department = departments.find((d) => page === d.toLowerCase());
const sectionProducts = department ? products.filter((p) => p.department === department) : silks;
const stories = products.filter((p) => p.story);
const repeatForArc = (items) => (items.length < 9 ? items.concat(items) : items);
const wedding = products.filter((p) => p.tags.includes('Wedding'));
const bridal = wedding.filter((p) => p.story);
const weddingStart = Math.max(
  0,
  bridal.findIndex((p) => p.tags.includes('Bridal')),
);
const dialog = $('dialog');
const round = (action, label, icon, cls = '') =>
  `<button class="round ${cls}" data-do="${action}" aria-label="${label}">${svg(icon)}</button>`;
const arrows = (name, mid = '') =>
  round('prev:' + name, 'Previous', 'left') + mid + round('next:' + name, 'Next', 'right');
const source = (p, side = '') => `${root}assets/products/${p.id}${side}.webp`;
const storySrc = (p, detail = false) => `${root}assets/stories/${p.id}${detail ? '-detail' : ''}.webp`;
const img = (url, alt = '') => `<img src="${url}" loading="lazy" alt="${alt}" draggable="false">`;
const wrap = (n, len) => ((n % len) + len) % len;
const wa = (message) => 'https://wa.me/' + shop.phone + '?text=' + encodeURIComponent(message);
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
const pathFor = (p) => root + 'products/' + p.id + '.html';
const rackPath = (filter) => root + 'rack.html?style=' + encodeURIComponent(filter);
const productLink = (p, label = 'View piece') =>
  `<a class="pill" href="${pathFor(p)}">${label}<i>${svg('up')}</i></a>`;
const menu = () =>
  openPanel(
    'drawer',
    'Explore',
    `<h2>Explore</h2><nav>${links(Object.keys(pages).filter((key) => key !== 'reels'))}</nav>${socialLink}`,
  );
let timer;
function notify(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => el.classList.remove('show'), 3000);
}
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
if (page === 'index') {
  const ticker = [
    'Sherwanis',
    'Lehengas',
    'Linen trousers',
    'Sarees',
    'Tailored suits',
    'Anarkalis',
    'Kurta sets',
    'Blazers',
  ];
  $('.ticker div').innerHTML = ticker
    .concat(ticker)
    .map((s) => `<span>${s}</span>`)
    .join('');
}
$('.symbols').insertAdjacentHTML(
  'beforeend',
  '<defs><clipPath id="arch" clipPathUnits="objectBoundingBox"><path d="M0 1V.37H.06V.31H.13C.1 .13 .4 .15 .5 0C.6 .15 .9 .13 .87 .31H.94V.37H1V1Z"/></clipPath></defs>',
);
// Keep dimensions for anchor links, but only request the archive and look thumbnails nearby.
function deferImages(container, html) {
  container.innerHTML = html.replaceAll('<img src=', '<img data-src=');
  const observer = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      observer.disconnect();
      container.querySelectorAll('[data-src]').forEach((image) => (image.src = image.dataset.src));
    },
    { rootMargin: '130px' },
  );
  observer.observe(container);
}
if ($('.arches'))
  deferImages(
    $('.arches'),
    shop.moods
      .map(
        ([label, id, filter]) =>
          `<a href="${rackPath(filter)}"><div>${img('assets/stories/' + id + '-arch.webp')}</div><b>${label}</b></a>`,
      )
      .join(''),
  );
if ($('#styleLinks'))
  $('#styleLinks').innerHTML = shop.families
    .filter((f) => !department || (f.department || 'Women') === department)
    .map((f) => `<a class="chip" href="${rackPath(f.style)}">${f.style} ${svg('up')}</a>`)
    .join('');
const journey = $('.journey'),
  home = $('.hero'),
  portrait = $('.portrait'),
  chapter = $('.chapter');
const clamp = (n) => Math.max(0, Math.min(1, n));
let lastChapter = -1,
  manualScene = 0;
function loadPortrait() {
  if (portrait.firstChild) return;
  portrait.innerHTML =
    '<source media="(max-width:700px)" srcset="assets/hero-mobile.webp"><img src="assets/hero.webp" alt="A tailored navy suit and teal Anarkali dress">';
  portrait.querySelector('img').onload = scrollEffects;
}
function changeScene() {
  const range = journey.offsetHeight - $('.pinned').offsetHeight;
  loadPortrait();
  if (range < 1) {
    manualScene = 1 - manualScene;
    showroom(manualScene);
  } else window.scrollTo({ top: scrollY > range / 2 ? 0 : range, behavior: 'smooth' });
}
function showroom(t) {
  if (t > 0.01) loadPortrait();
  const depth = clamp(t / 0.82);
  const blend = clamp((t - 0.52) / 0.21);
  const fade = motion.matches ? 1 : 1 - clamp((t - 0.04) * 6) + clamp((t - 0.84) * 6.3);
  const readable = fade > 0.15;
  const copy = $('.hero-copy');
  copy.style.opacity = fade;
  copy.inert = !readable;
  copy.style.transform = `translate3d(0,${(1 - fade) * -46}px,0)`;
  $('.room').style.transform = `perspective(900px) translateZ(${depth * 530}px)`;
  portrait.style.transform = `perspective(900px) translateZ(${(1 - t) * -140}px)`;
  portrait.style.opacity = blend;
  $('.room').style.opacity = portrait.querySelector('img')?.naturalWidth ? 1 - clamp((t - 0.7) * 13) : 1;
  const phase = t < 0.2 ? 0 : t < 0.44 ? 1 : t < 0.63 ? 2 : t < 0.85 ? 3 : 4;
  if (lastChapter !== phase) {
    lastChapter = phase;
    home.classList.toggle('tour', phase >= 3);
    $('#sceneNumber').textContent = phase >= 3 ? '02' : '01';
    chapter.innerHTML = [
      '',
      'A suit for<br>the reception.',
      'A lehenga for<br>the sangeet.',
      'And something for<br>the days after.',
      '',
    ][phase];
    chapter.classList.toggle('reverse', phase === 1);
    if (phase > 0 && phase < 4 && !motion.matches)
      chapter.animate(
        [
          { opacity: 0, translate: '0 20px' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 380, easing: 'ease-out' },
      );
  }
}
let ticking = false;
function scrollEffects() {
  ticking = false;
  $('header').classList.toggle('scrolled', scrollY > 55);
  if (!journey) return;
  const range = journey.offsetHeight - $('.pinned').offsetHeight;
  if (scrollY < journey.offsetHeight) showroom(range > 0 ? clamp(scrollY / range) : manualScene);
}
addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(scrollEffects);
    }
  },
  { passive: true },
);
scrollEffects();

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
    <a href="${pathFor(p)}"><div>${img(source(p, p.color ? '-look' : ''), p.name)}</div><span>${p.style}</span><h3>${p.name}</h3></a>
    ${save(p)}</article>`,
    )
    .join('');
}
function wishlist() {
  const list = [...saved].map((id) => byId[id]);
  $('#wishlist').innerHTML = list.length
    ? `<p>Ask about availability by phone or send us your selection.</p>
    <div class="contact">${telephone}${external(wa('Hello ' + shop.name + ', could you tell me about these pieces?\n' + list.map((p) => p.name + ' · ' + p.id).join('\n')), 'Enquire on WhatsApp ↗', 'link')}${socialLink}</div>
    <div class="gallery">${gallery(list)}</div>`
    : `<p>Tap the heart on a piece to save it here.</p><a class="pill" href="rack.html">Browse the catalogue</a>`;
}
if ($('#storeInfo'))
  $('#storeInfo').innerHTML =
    `<p>${shop.address}</p>${shop.hours ? '<p>' + shop.hours + '</p>' : ''}<div class="contact">${telephone}${socialLink}</div>${external(maps, 'Get directions ↗', 'pill')}${storeMap}`;
if (page === 'wishlist') wishlist();
if ($('[data-list]')) {
  const list = page === 'bridal' ? wedding : sectionProducts;
  deferImages($('[data-list]'), gallery(list));
}
const strips = {};
const stripObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      const s = strips[e.target.dataset.strip];
      s.active = e.isIntersecting;
      if (s.active) layout(s);
    }),
  { rootMargin: '280px' },
);
function strip(name, list, render, index = 0) {
  const el = $(`[data-strip="${name}"]`);
  if (!el || !list.length) return;
  index = wrap(index, list.length);
  const s = (strips[name] = { name, el, list, render, index, active: false });
  el.innerHTML = list.map(() => '<div></div>').join('');
  el.tabIndex = 0;
  if ($('#' + name + 'Nav'))
    $('#' + name + 'Nav').innerHTML = arrows(
      name,
      name === 'look' ? '<strong></strong>' : name === 'muse' ? round('autoplay', 'Pause stories', 'pause') : '',
    );
  let start = null,
    moved = false,
    offset = 0,
    lastWheel = 0;
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    moved = false;
    offset = 0;
  });
  el.addEventListener('pointermove', (e) => {
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    if (!moved && Math.abs(dx) < 8) return;
    if (!moved && Math.abs(dx) < Math.abs(e.clientY - start.y)) {
      start = null;
      return;
    }
    moved = true;
    el.setPointerCapture(e.pointerId);
    el.classList.add('dragging');
    offset = Math.max(-2, Math.min(2, -dx / (el.children[s.index].offsetWidth * 0.85)));
    layout(s, offset);
  });
  const end = (e) => {
    if (!start) return;
    start = null;
    el.classList.remove('dragging');
    if (moved)
      move(
        name,
        e.type === 'pointercancel' || Math.abs(offset) < 0.15
          ? 0
          : Math.sign(offset) * Math.ceil(Math.abs(offset) - 0.15),
      );
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('pointerleave', () => {
    if (!moved) start = null;
  });
  el.addEventListener(
    'click',
    (e) => {
      if (moved && e.detail) {
        e.stopPropagation();
        e.preventDefault();
        moved = false;
      }
    },
    true,
  );
  el.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (Date.now() - lastWheel > 400) {
        move(name, Math.sign(e.deltaX));
        lastWheel = Date.now();
      }
    },
    { passive: false },
  );
  el.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      move(name, e.key === 'ArrowRight' ? 1 : -1);
    }
  };
  stripObserver.observe(el);
  updatePanel(s);
}
// Keep the centre at z=0 and fan neighbouring products away from the viewer.
function layout(s, offset = 0) {
  const { name, index, list, el } = s,
    len = list.length;
  Array.from(el.children).forEach((node, i) => {
    const d = wrap(i - index + Math.floor(len / 2), len) - Math.floor(len / 2) - offset;
    const a = Math.abs(d);
    const visible = a <= (mobile.matches ? 2.8 : 4.7);
    if (!visible && !node.firstChild) {
      node.inert = true;
      return;
    }
    if (visible && !node.firstChild) node.innerHTML = s.render(list[i], i);
    node.inert = !visible || a > (mobile.matches ? 1 : 3.8);
    node.classList.toggle('current', a < 0.5);
    node.style.zIndex = String(100 - Math.round(10 * a));
    let x = d * 102,
      y = 0,
      z = 0,
      r = 0,
      ry = 0,
      alpha = 1,
      blur = 0;
    if (name === 'look') {
      x = d * 94;
      z = -a * 215;
      alpha = 1 - Math.max(0, a - 0.7) * 0.38;
      blur = Math.max(0, a - 1) * 2.8;
    } else if (name === 'silk') {
      y = d * d * 2.2;
      r = d * 4;
      z = -a * 15;
    } else if (name === 'bride') {
      x = d * 88;
      y = a * 5;
      r = d * 10;
      ry = -d * 9;
      z = -a * 170;
      alpha = 1 - a * 0.19;
    } else if (name === 'edit') {
      x = d * 107;
      z = -a * 92;
      ry = -d * 12;
      r = d * 3.8;
      y = d * d * 3.4;
    } else {
      x = d * 114;
      z = -a * 162;
      ry = -d * 15;
      r = d * 1.8;
      y = a * 2;
    }
    node.style.opacity = visible ? Math.max(0, alpha) : 0;
    node.style.pointerEvents = visible ? 'auto' : 'none';
    node.style.filter = blur ? `blur(${blur}px)` : '';
    if (Math.abs(Number(node.dataset.d) - d) > len / 2) {
      node.style.transition = 'none';
      requestAnimationFrame(() => requestAnimationFrame(() => node.style.removeProperty('transition')));
    }
    node.dataset.d = d;
    node.style.transform = `translate(-50%,-50%) translate3d(${x}%,${y}%,${z}px) rotateZ(${r}deg) rotateY(${ry}deg)`;
  });
}
function updatePanel(s) {
  const p = s.list[s.index];
  if (s.name === 'look') {
    $('#lookNav strong').textContent = `${s.index + 1} of ${s.list.length} · ${p.name}`;
    $('#pieces').innerHTML = lookPanel(p);
  }
  if (s.name === 'bride')
    $('#brideInfo').innerHTML =
      `<h3>${p.name}</h3><p>${p.style} · ${p.description}</p><div class="controls">${arrows('bride', productLink(p) + save(p))}</div>`;
}
function move(name, by) {
  const s = strips[name];
  s.index = wrap(s.index + by, s.list.length);
  layout(s);
  updatePanel(s);
}
strip(
  'look',
  outfits,
  (p, i) =>
    `<button data-do="focus:look:${i}" aria-label="Try ${p.name}">${img(source(p, '-look'), p.name)}</button>`,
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
    `<div class="card" style="--c:${p.color}"><a class="face" aria-label="${p.name}" href="${pathFor(p)}" draggable="false"><b>${p.name}</b>${img(source(p, '-look'))}<strong>${p.style}</strong></a>${save(p)}</div>`,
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
if ($('.film')) {
  for (const [index, group] of [stories, stories.slice().reverse()].entries()) {
    $('.film').insertAdjacentHTML(
      'beforeend',
      `<div class="column" aria-hidden="true"><div>${group
        .concat(group)
        .map((p, i) => img(storySrc(p, (i + index) % 2 === 0)))
        .join('')}</div></div>`,
    );
  }
  new IntersectionObserver((es) => $('.film').classList.toggle('in', es[0].isIntersecting)).observe($('.film'));
}
let auto = !motion.matches;
function autoLabel() {
  const b = $('[data-do=autoplay]');
  b.setAttribute('aria-label', auto ? 'Pause stories' : 'Play stories');
  b.innerHTML = svg(auto ? 'pause' : 'play');
  $('[data-strip=muse]').classList.toggle('running', auto);
}
// The external publisher writes only reels.json. Render titles as text and
// validate links so a caption from Instagram cannot inject HTML.
function feedURL(value, permalink = false) {
  if (typeof value !== 'string' || !value) return '';
  try {
    const url = new URL(value, location.href);
    if (permalink)
      return url.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(url.hostname)
        ? url.href
        : '';
    if (url.protocol === 'https:' || (url.origin === location.origin && url.protocol === 'http:')) return url.href;
  } catch {}
  return '';
}
function reelCard(p, i) {
  const linkOnly = !p.video;
  const button = document.createElement(linkOnly ? 'a' : 'button');
  if (linkOnly) {
    button.href = p.permalink;
    button.target = '_blank';
    button.rel = 'noopener';
    button.className = 'reel-link';
  } else button.dataset.do = 'focus:muse:' + i;
  button.innerHTML =
    '<img loading="lazy" draggable="false" alt=""><i>' +
    svg(linkOnly ? 'up' : 'play') +
    '</i><span><small></small></span>';
  button.querySelector('img').src = p.cover;
  button.querySelector('small').textContent = p.collection;
  button.querySelector('span').append(p.title);
  return button.outerHTML;
}
async function loadReels() {
  let list;
  try {
    const response = await fetch('reels.json', { cache: 'no-cache' });
    if (!response.ok) throw Error('Feed unavailable');
    const data = await response.json();
    list = data
      .slice(0, 24)
      .filter(Boolean)
      .map((r) => ({
        title: String(r.title || 'Instagram reel').slice(0, 68),
        collection: String(r.collection || '@' + shop.instagram).slice(0, 32),
        cover: feedURL(r.cover),
        video: feedURL(r.video),
        permalink: feedURL(r.permalink, true),
      }))
      .filter((r) => r.cover && (r.video || r.permalink));
    if (!list.length) throw Error('Empty feed');
  } catch {
    $('#muse .reels').hidden = true;
    $('#museNav').hidden = true;
    return;
  }
  strip('muse', list.length === 1 ? list : repeatForArc(list), reelCard);
  if (list.length === 1) {
    $('#museNav').innerHTML = '';
    return;
  }
  if (!list.every((r) => r.video)) auto = false;

  autoLabel();
  setInterval(() => {
    const el = $('[data-strip=muse]');
    if (
      auto &&
      !document.hidden &&
      !dialog.open &&
      strips.muse.active &&
      !el.matches(':hover,:focus-within,.dragging') &&
      el.getBoundingClientRect().top < innerHeight
    )
      move('muse', 1);
  }, 4700);
}

if ($('[data-strip=muse]')) loadReels();

let filter = 'All pieces';
const matches = (p, f) => f === 'All pieces' || [p.department, p.kind, p.style, ...p.tags].includes(f);
const filters = ['All pieces', ...departments, 'Wedding', 'Formal', 'Festive', 'Everyday'];
if (page === 'rack') {
  $('#styles').innerHTML =
    '<option value="">All styles</option>' +
    [...new Set(products.flatMap((p) => [p.style, p.kind, ...p.tags]))]
      .sort()
      .map((t) => `<option>${t}</option>`)
      .join('');
}
function renderRail() {
  const term = $('.rack-tools input').value.trim().toLowerCase();
  const words = term
    .replace(/['’]s\b/g, '')
    .replace(/\bpajama/g, 'pyjama')
    .split(/[\s-]+/)
    .filter(Boolean);
  const rack = products.filter((p) => {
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
  showHangers(rack);
  $('#results').innerHTML = gallery(rack);
  const url = new URL(location.href);
  if (filter === 'All pieces') url.searchParams.delete('style');
  else url.searchParams.set('style', filter);
  if (term) url.searchParams.set('q', term);
  else url.searchParams.delete('q');
  if (location.protocol !== 'file:') history.replaceState(null, '', url);
}
function showHangers(rack) {
  $('.rail').innerHTML =
    rack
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
      ? '<a class="link browse-all" href="rack.html">Full catalogue ↗</a>'
      : `<span>${rack.length} ${rack.length === 1 ? 'piece' : 'pieces'}</span>`,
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
  $('.rack-tools input').value = query;
  renderRail();
  const selected = $('.filters .active');
  if (selected) $('.filters').scrollLeft = selected.offsetLeft - 40;
}
if (rackSection) {
  $('.rail-window').onscroll = railButtons;
  const startRack = () => {
    if (page === 'index') return showHangers(products);
    $('.rack-tools input').oninput = renderRail;
    $('#styles').onchange = (e) => setFilter(e.target.value || 'All pieces');
    const params = new URLSearchParams(location.search);
    const initial = params.get('style');
    setFilter(products.some((p) => matches(p, initial)) ? initial : 'All pieces', params.get('q') || '');
  };
  if (page === 'index' && location.hash !== '#rack' && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        startRack();
      },
      { rootMargin: '420px' },
    );
    observer.observe(rackSection);
  } else startRack();
}
addEventListener('resize', () => {
  Object.values(strips).forEach((s) => {
    if (s.active) layout(s);
  });
  if ($('#railNav button')) railButtons();
  scrollEffects();
});

function openPanel(cls, title, html) {
  stopMedia();
  dialog.className = cls;
  dialog.setAttribute('aria-label', title);
  dialog.innerHTML = round('close', 'Close', 'close', 'close') + html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.addEventListener('click', (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  if (!dialog.open) stopMedia();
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
    `<div class="model"><h3>${p.name}</h3><div>${img(source(p, '-look'))}
    ${items.map((item, i) => `<button data-do="detail:${item.id}" class="spot" style="left:${coords[i][0]}%;top:${coords[i][1]}%" aria-label="${item.name}"><span>${item.name}</span></button>`).join('')}</div></div>
    <aside><h3>In this look</h3>${lookPanel(p)}</aside>`,
  );
}
const sound = new Audio();
sound.loop = true;
let playing = false,
  soundOn = false,
  video;
function stopMedia() {
  playing = false;
  sound.pause();
  if (video) {
    video.pause();
    video = null;
  }
}
function audioState() {
  if (soundOn && playing) {
    if (!sound.src) sound.src = 'assets/muse.mp3';
    sound.play().catch(() => {
      soundOn = false;
      audioState();
    });
  } else sound.pause();
  const btn = $('[data-do=sound]');
  if (btn) btn.textContent = soundOn ? 'Sound on' : 'Sound off';
}
function playStory(p) {
  if (p && !p.video) return;
  const caption = document.createElement('span');
  caption.textContent = p?.title || '';
  const label = document.createElement('span');
  label.textContent = p?.collection || '';
  const cta = p?.permalink
    ? external(p.permalink, 'View on Instagram ↗', 'pill')
    : '<a class="pill" href="rack.html">Explore the rack</a>';
  openPanel(
    'story' + (p ? '' : ' wide'),
    p ? p.title : 'The Muse Film',
    `<div class="visual"><video muted playsinline></video></div>${round('pause', 'Pause', 'pause', 'pause')}<button data-do="sound"></button><div class="caption">${p ? `<small>${label.innerHTML}</small>${caption.innerHTML}<div class="controls">${arrows('media', cta)}</div>` : '<a class="pill" href="rack.html">Explore the collection</a>'}</div><div class="timebar"></div>`,
  );
  video = $('.visual video');
  video.poster = p ? p.cover : 'assets/media/film.webp';
  video.src = p ? p.video : 'assets/media/film.mp4';
  playing = true;
  soundOn = !!p;
  sound.currentTime = 0;
  video.ontimeupdate = () => {
    if (video?.duration) $('.timebar').style.width = (video.currentTime / video.duration) * 100 + '%';
  };
  video.onended = () => {
    if (p) next('media', 1);
    else togglePlay();
  };
  video.play().catch(() => {
    if (video?.paused && playing) togglePlay();
  });
  audioState();
}
function togglePlay() {
  playing = !playing;
  if (playing) {
    if (video.ended) sound.currentTime = 0;
    video.play().catch(() => {
      if (video?.paused && playing) togglePlay();
    });
  } else video.pause();
  $('.pause').innerHTML = svg(playing ? 'pause' : 'play');
  $('.pause').setAttribute('aria-label', playing ? 'Pause' : 'Play');
  audioState();
}
function next(name, by) {
  if (name === 'rail')
    $('.rail-window').scrollBy({ left: by * innerWidth * 0.62, behavior: motion.matches ? 'instant' : 'smooth' });
  else if (name === 'media') {
    const s = strips.muse;
    let offset = by;
    while (Math.abs(offset) < s.list.length && !s.list[wrap(s.index + offset, s.list.length)].video) offset += by;
    if (Math.abs(offset) >= s.list.length) {
      dialog.close();
      return;
    }
    move('muse', offset);
    playStory(s.list[s.index]);
  } else move(name, by);
}
if (page === 'product') {
  const product = byId[document.body.dataset.product];
  const group = products.filter((p) => p.kind === product.kind && p.id !== product.id);
  group.sort((a, b) => Number(b.style === product.style) - Number(a.style === product.style));
  $('#related').innerHTML = gallery(group.slice(0, 4));
  $('#photoHeart').innerHTML = save(product);
  $('#heartControl').innerHTML = save(product)
    .replace('round save', 'save save-wide')
    .replace('</button>', '<span></span></button>');
  const message = `Hello ${shop.name}, could you tell me the price and availability of ${product.name} (${product.style}, ref. ${product.id.toUpperCase()})?`;
  const enquiry = message + (location.protocol.startsWith('http') ? '\n' + location.href.split('#')[0] : '');
  $('#enquiries').innerHTML = `<a class="pill" href="tel:+${shop.phone}">${svg('phone')} Call ${phone}</a>
    ${external(instagram, svg('instagram') + ' @' + shop.instagram, 'pill white')}
    <div class="contact">${external(wa(enquiry), 'Ask on WhatsApp ↗', 'link')}<button class="link" data-do="copy">Copy enquiry for Instagram</button></div>`;
  $('[data-do=copy]').onclick = async () => {
    try {
      await navigator.clipboard.writeText(enquiry);
      notify('Enquiry copied. Paste it in your Instagram message.');
    } catch {
      openPanel('drawer', 'Copy enquiry', `<h2>Copy enquiry</h2><textarea readonly></textarea>${socialLink}`);
      $('textarea').value = enquiry;
      $('textarea').select();
    }
  };
  const image = $('#productImage');
  // Only animate a recent catalogue selection. Direct links and reloads stay still.
  try {
    const origin = JSON.parse(sessionStorage.getItem('mlj-selection'));
    sessionStorage.removeItem('mlj-selection');
    if (!motion.matches && origin?.url === location.href && Date.now() - origin.time < 3000) {
      const flyIn = () => {
        const rect = image.getBoundingClientRect();
        const x = origin.x - rect.left - rect.width / 2;
        const y = origin.y - rect.top - rect.height / 2;
        const scale = Math.min(1, origin.h / rect.height);
        image.animate(
          [
            {
              transform: `perspective(850px) translate3d(${x}px,${y}px,0) rotateY(-18deg) scale(${scale})`,
              opacity: 0.45,
            },
            {
              transform: 'perspective(850px) translateY(-10px) rotateY(4deg) scale(1.02)',
              opacity: 1,
              offset: 0.78,
            },
            { transform: 'none' },
          ],
          { duration: 560, easing: 'cubic-bezier(.22,.72,.22,1)' },
        );
      };
      if (image.complete) flyIn();
      else image.addEventListener('load', flyIn, { once: true });
    }
  } catch {
    /* Storage can be disabled. The image remains visible. */
  }
  function showView(button) {
    image.src = button.dataset.image;
    image.alt = product.name + ' — ' + button.textContent;
    $$('.viewChoice').forEach((b) => b.setAttribute('aria-pressed', b === button));
    if (!motion.matches)
      image.animate(
        [
          { transform: 'perspective(700px) rotateY(74deg)', opacity: 0.45 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 480, easing: 'ease-out' },
      );
  }
  $$('.viewChoice').forEach((b) => (b.onclick = () => showView(b)));
  const views = $$('.viewChoice');
  let down;
  image.ontouchstart = (e) => {
    down = e.touches[0].clientX;
  };
  image.ontouchend = (e) => {
    const dx = e.changedTouches[0].clientX - down;
    if (Math.abs(dx) > 48 && views.length > 1)
      views[wrap(views.indexOf($('.viewChoice[aria-pressed=true]')) - Math.sign(dx), views.length)].click();
  };
}
document.addEventListener('click', (e) => {
  const link = e.target.closest('a.hanger, .tile a, a.face');
  if (link && !motion.matches && !e.ctrlKey && !e.metaKey && link.querySelector('img')) {
    const rect = link.querySelector('img').getBoundingClientRect();
    try {
      sessionStorage.setItem(
        'mlj-selection',
        JSON.stringify({
          url: link.href,
          time: Date.now(),
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          h: rect.height,
        }),
      );
    } catch {}
  }
  const b = e.target.closest('[data-do]');
  if (!b) return;
  const [action, key, value] = b.dataset.do.split(':');
  switch (action) {
    case 'scene':
      changeScene();
      break;
    case 'menu':
      menu();
      break;
    case 'close':
      dialog.close();
      break;
    case 'prev':
    case 'next':
      next(key, action === 'prev' ? -1 : 1);
      break;
    case 'focus': {
      const s = strips[key],
        target = s.list[value];
      if (s.index !== Number(value)) move(key, Number(value) - s.index);
      else if (key === 'muse') playStory(target);
      else if (key === 'look') styleLook(target);
      else location.href = pathFor(target);
      break;
    }
    case 'detail':
      location.href = pathFor(byId[key]);
      break;
    case 'filter':
      setFilter(key);
      break;
    case 'save':
      toggleSaved(byId[key]);
      break;
    case 'film':
      playStory();
      break;
    case 'sound':
      soundOn = !soundOn;
      audioState();
      break;
    case 'pause':
      togglePlay();
      break;
    case 'autoplay':
      auto = !auto;
      autoLabel();
      break;
  }
});
sync();
