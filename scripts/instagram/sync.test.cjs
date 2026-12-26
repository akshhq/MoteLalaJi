'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { sync, thumbnail } = require('./sync.cjs');

const me = { username: 'motelalajii', user_id: '123' };
const post = (id) => ({
  id: String(id),
  media_product_type: 'REELS',
  timestamp: new Date(1700000000000 + id * 1000).toISOString(),
  caption: 'A new outfit #fashion\nMore information',
  thumbnail_url: 'https://scontent.cdninstagram.com/cover.jpg?temporary=123',
  permalink: 'https://www.instagram.com/reel/sample' + id + '/?tracking=remove',
});
const stub = async () => Buffer.from('sample');
async function fixture(t) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'reels-'));
  t.after(() => fs.rm(dir, { force: true, recursive: true }));
  await fs.mkdir(path.join(dir, 'data'));
  const file = path.join(dir, 'data/reels.json');
  await fs.writeFile(file, 'existing');
  return { dir, read: () => fs.readFile(file, 'utf8') };
}
test('verifies the account, filters, paginates, sorts, deduplicates and skips existing covers', async (t) => {
  const { dir, read } = await fixture(t);
  const api = async (url, params) => {
    if (url.endsWith('/me')) return { data: [me] };
    assert.ok(url.endsWith('/123/media'));
    if (params.after === 'cursor') return { data: [post(2), post(3)] };
    return {
      data: [post(1), { media_product_type: 'FEED' }, post(2)],
      paging: { next: 'ignored', cursors: { after: 'cursor' } },
    };
  };
  await sync(dir, api, stub);
  const body = await read(),
    records = JSON.parse(body);
  assert.equal(records.length, 3);
  assert.deepEqual(records[0], {
    title: 'A new outfit',
    collection: '@motelalajii',
    cover: 'assets/images/instagram/3.webp',
    permalink: 'https://www.instagram.com/reel/sample3/',
  });
  assert.ok(!body.includes('temporary'));
  await sync(dir, api, () => assert.fail('duplicate download'));
  assert.equal(await read(), body);
  await sync(
    dir,
    async (url) => (url.endsWith('/me') ? me : { data: Array.from({ length: 20 }, (_, n) => post(4 + n)) }),
    stub,
  );
  assert.equal(JSON.parse(await read()).length, 12);
  assert.equal((await fs.readdir(path.join(dir, 'assets/images/instagram'))).length, 12);
});
test('a different account, missing cover, empty feed or API failure preserves the working feed', async (t) => {
  const { dir, read } = await fixture(t);
  await assert.rejects(
    sync(dir, async () => ({ ...me, username: 'other' }), stub),
    /does not identify/,
  );
  for (const data of [
    [],
    [{ ...post(1), thumbnail_url: null }],
    [{ ...post(1), permalink: 'https://example.org/reel/1/' }],
  ]) {
    await assert.rejects(sync(dir, async (url) => (url.endsWith('/me') ? me : { data }), thumbnail));
  }
  await assert.rejects(
    sync(
      dir,
      async () => {
        throw Error('offline');
      },
      stub,
    ),
  );
  assert.equal(await read(), 'existing');
});
test('rejects non-Meta hosts', async () => {
  await assert.rejects(thumbnail('https://cdninstagram.com.example.org/cover'), /Unexpected/);
});
test(
  'runner converts a real image into a small WebP offline',
  { skip: process.platform === 'win32' },
  async (t) => {
    const original = global.fetch;
    t.after(() => {
      global.fetch = original;
    });
    global.fetch = async () => new Response(await fs.readFile('assets/images/posters/film.webp'));
    const bytes = await thumbnail(post(1).thumbnail_url);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    assert.ok(bytes.length < 150000);
  },
);
