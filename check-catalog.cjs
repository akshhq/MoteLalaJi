// Optional local check. Run with node check-catalog.cjs after editing the catalogue.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = (file) => fs.readFileSync(path.join(__dirname, file), 'utf8');
const { shop, products } = vm.runInNewContext(read('catalog.js') + '\n;({ shop, products })');
const ids = new Set();
let checks = 0;
const issues = [];
function asset(name) {
  checks++;
  if (!fs.existsSync(path.join(__dirname, 'assets', name))) issues.push('Missing ' + name);
}
for (const p of products) {
  if (!/^[a-z0-9-]+$/.test(p.id) || ids.has(p.id)) issues.push('Invalid or duplicate ID ' + p.id);
  ids.add(p.id);
  if (!p.name) issues.push('Missing product name for ' + p.id);
  if (p.kind === 'Silk sarees' && !products.some((q) => q.id === p.blouse && q.kind === 'Blouses'))
    issues.push('Missing matching blouse for ' + p.id);
  if (['Silk sarees', 'Half sarees'].includes(p.kind) && !p.color) issues.push('Missing card colour for ' + p.id);
  asset('products/' + p.id + '.webp');
  asset('products/' + p.id + '-back.webp');
  if (!['Men', 'Women'].includes(p.department)) issues.push('Missing department for ' + p.id);
  if (p.pair && !products.some((q) => q.id === p.pair && q.department === p.department))
    issues.push('Missing pairing for ' + p.id);
  if (p.color) asset('products/' + p.id + '-look.webp');
  if (fs.existsSync(path.join(__dirname, 'assets/spins', p.id + '.webp'))) asset('spins/' + p.id + '.webp');
  if (p.story) {
    asset('stories/' + p.id + '.webp');
    asset('stories/' + p.id + '-detail.webp');
  }
}
if (!/^\d{10,15}$/.test(shop.phone) || !/^[a-zA-Z0-9._]+$/.test(shop.instagram))
  issues.push('Check contact details');
for (const [label, id, tag] of shop.moods) {
  asset('stories/' + id + '-arch.webp');
  if (!products.some((p) => p.id === id && p.story)) issues.push('Check image for ' + label);
  if (!products.some((p) => [p.style, p.kind, ...p.tags].includes(tag))) issues.push('Check filter for ' + label);
}
for (const reel of JSON.parse(read('reels.json'))) {
  for (const file of [reel.cover, reel.video].filter(Boolean)) {
    if (file.startsWith('assets/')) asset(file.slice(7));
  }
}
for (const file of [
  'logo.webp',
  'wordmark.webp',
  'mark.png',
  'curtain.webp',
  'hero.webp',
  'shop.webp',
  'hero-mobile.webp',
  'campaign.webp',
  'campaign-mobile.webp',
  'media/film.mp4',
  'media/film.webp',
  'muse.mp3',
  'fonts/manrope.woff2',
  'fonts/anton.woff2',
])
  asset(file);
module.exports = { shop, products };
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
