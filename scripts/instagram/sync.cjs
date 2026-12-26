'use strict';

// This module only runs on the Actions runner. Never put a token or a signed CDN URL in the feed.
const fs = require('node:fs/promises');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { runInNewContext } = require('node:vm');

const graph = 'https://graph.instagram.com/';
const version = 'v27.0';
const count = 12;
const folder = 'assets/images/instagram';
const root = path.resolve(__dirname, '../..');
const request = { redirect: 'error' };
const safeID = /^\d{1,32}$/;

class SyncError extends Error {}
async function instagram(endpoint, fields) {
  const url = new URL(endpoint, graph);
  url.search = new URLSearchParams({ ...fields, access_token: process.env.INSTAGRAM_ACCESS_TOKEN.trim() });
  const response = await fetch(url, { ...request, signal: AbortSignal.timeout(20000) });
  const result = await response.json();
  if (!response.ok || result.error) {
    const code = Number(result.error?.code);
    if (code === 190)
      throw new SyncError('Instagram authorization expired or was revoked. Replace INSTAGRAM_ACCESS_TOKEN.');
    throw new SyncError(
      'Instagram API error (HTTP ' +
        response.status +
        ', code ' +
        (code || 'unknown') +
        '). Check Instagram Login access and instagram_business_basic.',
    );
  }
  return result;
}

async function account(api) {
  const config = await fs.readFile(path.join(root, 'data/catalog.js'), 'utf8');
  const expected = runInNewContext(config + '\n;shop.instagram');
  const response = await api(version + '/me', { fields: 'user_id,username' });
  const profile = response.data?.[0] ?? response;
  if (!safeID.test(profile.user_id) || profile.username?.toLowerCase() !== expected.toLowerCase())
    throw new SyncError('This token does not identify @' + expected + '. No feed changes made.');
  return { id: profile.user_id, name: expected };
}

async function latest(api, profile) {
  const reels = new Map();
  let after;
  // Use the opaque cursor, never a remote next URL containing credentials.
  for (let page = 0; page < 10 && reels.size < count; page++) {
    const data = await api(version + '/' + profile.id + '/media', {
      fields: 'id,caption,media_product_type,permalink,thumbnail_url,timestamp',
      limit: '50',
      ...(after ? { after } : {}),
    });
    if (!Array.isArray(data.data)) throw new SyncError('Unexpected Instagram media response.');
    for (const post of data.data) {
      if (post.media_product_type !== 'REELS') continue;
      if (!safeID.test(post.id) || !Number.isFinite(Date.parse(post.timestamp)))
        throw new SyncError('Invalid reel metadata. Keeping the existing feed.');
      const link = new URL(post.permalink);
      if (
        !['www.instagram.com', 'instagram.com'].includes(link.hostname) ||
        !/^\/(?:reel|reels|p)\/[\w-]+\/?$/.test(link.pathname)
      )
        throw new SyncError('Invalid Instagram post link.');
      const text = (post.caption || '')
        .split(/\r?\n/)
        .map((line) => line.replace(/(?:^|\s)#[^\s]+/gu, '').trim())
        .find(Boolean);
      reels.set(post.id, {
        id: post.id,
        time: Date.parse(post.timestamp),
        image: post.thumbnail_url,
        title: Array.from(text || 'New from @' + profile.name)
          .slice(0, 58)
          .join(''),
        permalink: 'https://www.instagram.com' + link.pathname,
      });
    }
    if (!data.paging?.next) break;
    const cursor = data.paging.cursors?.after;
    if (!cursor || after === cursor) throw new SyncError('Invalid Instagram paging state.');
    after = cursor;
  }
  if (!reels.size) throw new SyncError('No reels returned. Keeping the current feed.');
  return [...reels.values()].sort((a, b) => b.time - a.time).slice(0, count);
}

async function thumbnail(source) {
  if (!source) throw new SyncError('A reel cover is still processing. Will retry at the next check.');
  const url = new URL(source);
  if (
    url.protocol !== 'https:' ||
    url.port ||
    url.username ||
    url.password ||
    !/\.(cdninstagram\.com|fbcdn\.net|instagram\.com)$/.test(url.hostname)
  )
    throw new SyncError('Unexpected Instagram image host.');
  const response = await fetch(url, { ...request, signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new SyncError('Reel cover unavailable. Will retry.');
  let bytes = 0;
  const chunks = [];
  for await (const part of response.body) {
    bytes += part.length;
    if (bytes > 10 * 1024 * 1024) throw new SyncError('Reel cover exceeded the size limit.');
    chunks.push(part);
  }
  const input = Buffer.concat(chunks);
  const type =
    input[0] === 255 && input[1] === 216
      ? 'jpeg'
      : input.toString('ascii', 1, 4) === 'PNG'
        ? 'png'
        : input.toString('ascii', 8, 12) === 'WEBP'
          ? 'webp'
          : null;
  if (!type) throw new SyncError('Unsupported Instagram thumbnail format.');
  const options = { input, env: { PATH: process.env.PATH }, timeout: 12000, maxBuffer: 1024 * 1024 };
  const args = [
    '-limit',
    'memory',
    '128MiB',
    '-limit',
    'disk',
    '0',
    type + ':-',
    '-auto-orient',
    '-thumbnail',
    '480x800>',
    '-strip',
    '-quality',
    '76',
    'webp:-',
  ];
  let result = spawnSync('magick', args, options);
  if (result.error?.code === 'ENOENT') result = spawnSync('convert', args, options);
  if (result.status !== 0 || result.stdout.toString('ascii', 8, 12) !== 'WEBP')
    throw new SyncError('ImageMagick could not convert a reel cover.');
  return result.stdout;
}

async function sync(dir = root, api = instagram, cover = thumbnail) {
  const profile = await account(api);
  const posts = await latest(api, profile);
  const out = path.join(dir, folder);
  const existing = new Set(
    await fs.readdir(out).catch((e) => {
      if (e.code === 'ENOENT') return [];
      throw e;
    }),
  );
  const keep = new Set();
  const pending = [];
  const feed = [];
  for (const post of posts) {
    const filename = post.id + '.webp';
    if (!existing.has(filename)) pending.push([filename, await cover(post.image)]);
    keep.add(filename);
    feed.push({
      title: post.title,
      collection: '@' + profile.name,
      cover: folder + '/' + filename,
      permalink: post.permalink,
    });
  }
  // No writes until the account, feed and every new thumbnail are ready.
  await fs.mkdir(out, { recursive: true });
  for (const [file, bytes] of pending) await fs.writeFile(path.join(out, file), bytes);
  const body = JSON.stringify(feed, null, 2) + '\n';
  await fs.mkdir(path.join(dir, 'data'), { recursive: true });
  await fs.writeFile(path.join(dir, 'data/reels.json'), body);
  for (const f of existing) if (/^\d+\.webp$/.test(f) && !keep.has(f)) await fs.unlink(path.join(out, f));
  console.log(
    'Prepared ' + feed.length + ' reels from @' + profile.name + ' with ' + pending.length + ' new covers.',
  );
}

module.exports = { sync, latest, account, thumbnail, instagram, SyncError };
if (require.main === module) {
  sync().catch((e) => {
    console.error(
      e instanceof SyncError
        ? e.message
        : 'Sync failed. Check the Instagram API, media and runner. The published feed was not replaced.',
    );
    process.exitCode = 1;
  });
}
