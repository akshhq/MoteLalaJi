// Optional local check. Run with node scripts/check-catalog.cjs after editing the catalogue.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { root, read } = require('./output.cjs');
const catalog = vm.runInNewContext(
  read('data/catalog.js') +
    '\n;({ shop, products, categoryName, categoryPath, productPagePath, productImagePath })',
);
const { shop, products, categoryName, categoryPath, productImagePath } = catalog;
const categories = new Map();
const ids = new Set();
let checks = 0;
const issues = [];
function asset(name) {
  checks++;
  if (!fs.existsSync(path.join(root, name))) issues.push('Missing ' + name);
}
function hasSpin(p) {
  return Boolean(p.color && fs.existsSync(path.join(root, productImagePath(p, 'spin'))));
}
for (const p of products) {
  if (!/^[a-z0-9-]+$/.test(p.id) || p.id === 'index' || ids.has(p.id))
    issues.push('Invalid, reserved or duplicate ID ' + p.id);
  const folder = categoryPath(p);
  if (!/^(men|women)\/[a-z0-9-]+$/.test(folder)) issues.push('Invalid category for ' + p.id);
  if (categories.has(folder) && categories.get(folder) !== categoryName(p))
    issues.push('Conflicting categories for ' + folder);
  categories.set(folder, categoryName(p));
  ids.add(p.id);
  if (!p.name) issues.push('Missing product name for ' + p.id);
  if (p.kind === 'Silk sarees' && !products.some((q) => q.id === p.blouse && q.kind === 'Blouses'))
    issues.push('Missing matching blouse for ' + p.id);
  if (['Silk sarees', 'Half sarees'].includes(p.kind) && !p.color) issues.push('Missing card colour for ' + p.id);
  asset(productImagePath(p, 'front'));
  asset(productImagePath(p, 'back'));
  if (!['Men', 'Women'].includes(p.department)) issues.push('Missing department for ' + p.id);
  if (p.pair && !products.some((q) => q.id === p.pair && q.department === p.department))
    issues.push('Missing pairing for ' + p.id);
  if (p.color) asset(productImagePath(p, 'styled'));
  if (hasSpin(p)) asset(productImagePath(p, 'spin'));
  if (p.story) {
    asset(productImagePath(p, 'story'));
    asset(productImagePath(p, 'detail'));
  }
}
if (!/^\d{10,15}$/.test(shop.phone) || !/^[a-zA-Z0-9._]+$/.test(shop.instagram))
  issues.push('Check contact details');
for (const [label, id, tag] of shop.moods) {
  const item = products.find((p) => p.id === id && p.story);
  if (item) asset(productImagePath(item, 'arch'));
  else issues.push('Check image for ' + label);
  if (!products.some((p) => [p.style, p.kind, ...p.tags].includes(tag))) issues.push('Check filter for ' + label);
}
for (const reel of JSON.parse(read('data/reels.json'))) {
  for (const file of [reel.cover, reel.video].filter(Boolean)) {
    if (file.startsWith('assets/')) asset(file);
  }
}
for (const file of [
  'images/brand/logo.webp',
  'images/brand/wordmark.webp',
  'images/brand/mark.png',
  'images/showroom/curtain.webp',
  'images/showroom/hero.webp',
  'images/showroom/shop.webp',
  'images/showroom/hero-mobile.webp',
  'images/showroom/campaign.webp',
  'images/showroom/campaign-mobile.webp',
  'videos/film.mp4',
  'images/posters/film.webp',
  'audio/muse.mp3',
  'fonts/manrope.woff2',
  'fonts/anton.woff2',
])
  asset('assets/' + file);
module.exports = { ...catalog, categories, hasSpin };
if (issues.length) {
  console.error(issues.join('\n'));
  process.exitCode = 1;
} else
  console.log(
    products.length +
      ' unique products, ' +
      shop.families.length +
      ' groups, ' +
      checks +
      ' asset references verified.',
  );
