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
const source = (p, view = 'front') => root + productImagePath(p, view);
const storySrc = (p, detail = false) => source(p, detail ? 'detail' : 'story');
const img = (url, alt = '') => `<img src="${url}" loading="lazy" alt="${alt}" draggable="false">`;
const wrap = (n, len) => ((n % len) + len) % len;
const wa = (message) => 'https://wa.me/' + shop.phone + '?text=' + encodeURIComponent(message);

const pathFor = (p) => root + productPagePath(p);
const collectionsPath = (filter) => route('collections') + '?style=' + encodeURIComponent(filter);
const productLink = (p, label = 'View piece') =>
  `<a class="pill" href="${pathFor(p)}">${label}<i>${svg('up')}</i></a>`;

let timer;
function notify(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => el.classList.remove('show'), 3000);
}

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
