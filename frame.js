'use strict';
const page = document.body.dataset.page;
const root = page === 'product' ? '../' : '';
const pages = {
  index: 'Home',
  archive: 'The Archive',
  men: 'Men',
  women: 'Women',
  looks: 'Try the Look',
  silks: 'Pick a Silk',
  rack: 'The Rack',
  muse: 'The Muse',
  bridal: 'Weddings',
  film: 'Muse Film',
  reels: 'Reels',
  wishlist: 'Wishlist',
  store: 'Visit the Store',
};
const activePage = { product: 'rack', film: 'muse' }[page] || page;
const links = (keys) =>
  keys
    .map(
      (key) =>
        `<a href="${root}${key}.html" ${key === activePage ? 'class="active"' : ''} ${key === page ? 'aria-current="page"' : ''}>${pages[key]}</a>`,
    )
    .join('');
const instagram = `https://www.instagram.com/${shop.instagram}/?hl=en`;
const phone = '+' + shop.phone.replace(/^(..)(.....)(.....)$/, '$1 $2 $3');
const mapQuery = encodeURIComponent(shop.address);
const maps = 'https://www.google.com/maps/search/?api=1&query=' + mapQuery;
const storeMap = `<iframe class="store-map" id="store-map" title="Google Maps location of ${shop.name}"
  src="https://www.google.com/maps?q=${mapQuery}&amp;z=17&amp;output=embed"
  loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
const external = (href, text, cls = '') =>
  `<a href="${href}" target="_blank" rel="noopener" class="${cls}">${text}</a>`;
const svg = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const socialLink = external(instagram, svg('instagram') + ' @' + shop.instagram, 'social');
const telephone = `<a href="tel:+${shop.phone}" class="social">${svg('phone')} ${phone}</a>`;
document.body.insertAdjacentHTML(
  'afterbegin',
  `<svg class="symbols" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <symbol id="heart" viewBox="0 0 24 24">
        <path
          d="M20.8 5.7c-2.6-2.8-6.4-2-8.8.8C9.6 3.7 5.8 2.9 3.2 5.7.5 8.8 2 13.7 12 21c10-7.3 11.5-12.2 8.8-15.3Z"
        />
      </symbol>

      <symbol id="right" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7" /></symbol>
      <symbol id="left" viewBox="0 0 24 24"><path d="M20 12H4m7-7-7 7 7 7" /></symbol>
      <symbol id="up" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13" /></symbol>
      <symbol id="close" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19" /></symbol>

      <symbol id="menu" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" /></symbol>
      <symbol id="play" viewBox="0 0 24 24"><path fill="currentColor" d="m7 4 13 8-13 8z" /></symbol>
      <symbol id="pause" viewBox="0 0 24 24"><path stroke-width="4" d="M8 5v14M16 5v14" /></symbol>
      <symbol id="search" viewBox="0 0 24 24">
        <circle cx="10.5" cy="10.5" r="7.4" />
        <path d="m16 16 5 5" />
      </symbol>
      <symbol id="flower" viewBox="0 0 32 32">
        <path
          d="M16 27C6 20 14 10 16 6c2 4 10 14 0 21ZM16 27C5 26 5 17 4 12c4 1 6 2 8 5M16 27c11-1 11-10 12-15-4 1-6 2-8 5M1 21c5 6 8 7 15 6 7 1 10 0 15-6"
        />
      </symbol>
    <symbol id="instagram" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r=".6" fill="currentColor"/></symbol>
<symbol id="phone" viewBox="0 0 24 24"><path d="M5 3h3l2 5-2 2a16 16 0 0 0 6 6l2-2 5 2v3c0 1.2-1 2-2 2C11 21 3 13 3 5c0-1 .8-2 2-2z"/></symbol></svg>
    <a class="skip" href="#main">Skip to content</a>`,
);
document.querySelector('header').innerHTML = `
  <a href="${root}index.html" aria-label="Mote Lala Ji home" class="brand"><img src="${root}assets/wordmark.webp" alt="Mote Lala Ji, Aggarwal Saree Emporium"></a>
  <nav aria-label="Main navigation">${links(['index', 'men', 'women', 'rack', 'bridal', 'looks'])}</nav>
  <div class="actions">
    <a class="round" href="${root}wishlist.html" aria-label="Wishlist">${svg('heart')}<b id="savedCount"></b></a>
    <a class="round" href="${instagram}" target="_blank" rel="noopener" aria-label="Instagram @${shop.instagram}">${svg('instagram')}</a>
    <a class="pill visit" href="${root}store.html">Visit the Store <i>${svg('up')}</i></a>
    <button class="round menu" data-do="menu" aria-label="Open menu">${svg('menu')}</button>
  </div>`;
document.querySelector('footer').innerHTML = `
  <div><h2>From everyday wear<br>to wedding days.</h2><img src="${root}assets/logo.webp" alt="Mote Lala Ji" loading="lazy"></div>
  <div class="footLinks">
    <div><h3>Collection</h3>${links(['men', 'women', 'rack', 'bridal', 'silks', 'archive'])}</div>
    <div><h3>Explore</h3>${links(['looks', 'muse', 'film', 'reels', 'wishlist'])}</div>
    <div id="address">
      <h3><a href="${root}store.html">Visit the store</a></h3>
      ${external(maps, shop.address)}${telephone}${socialLink}
      ${page === 'store' ? '<a href="#store-map">View store map ↑</a>' : ''}
    </div>
    ${page === 'store' ? '' : storeMap}
  </div>
  <div><span>© Mote Lala Ji · Sample catalogue</span><a href="#top">Back to top ↑</a></div>`;

const rackSection = document.getElementById('rack');
if (rackSection) {
  const homeRail = page === 'index';
  const titleTag = homeRail ? 'h2' : 'h1';
  const tools =
    '<div class="filters"></div><div class="rack-tools"><label>' +
    svg('search') +
    '<input type="search" placeholder="Search the rack" aria-label="Search the rack"/></label><select aria-label="Filter by style" id="styles"></select></div>';
  rackSection.innerHTML = `<small>The collection</small>
 <${titleTag} class="title">On the <em>rack</em></${titleTag}>
 ${homeRail ? '' : tools}
 <div class="rail-window"><div class="rail"></div></div>
 <div class="controls" id="railNav"></div>
 ${homeRail ? '' : '<div class="gallery" id="results"></div>'}`;
}
if (document.getElementById('follow')) document.getElementById('follow').innerHTML = socialLink;
