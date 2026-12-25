'use strict';
// Optional. The normal sync never receives the GitHub secret-management token.
const { execFileSync } = require('node:child_process');
const { account, instagram } = require('./sync.cjs');

async function renew() {
  const repo = process.env.GITHUB_REPOSITORY;
  const name = 'INSTAGRAM_ACCESS_TOKEN';
  const metadata = JSON.parse(
    execFileSync('gh', ['api', 'repos/' + repo + '/actions/secrets/' + name], {
      stdio: ['ignore', 'pipe', 'ignore'],
    }),
  );
  const age = Date.now() - Date.parse(metadata.updated_at);
  if (!Number.isFinite(age)) throw Error();
  if (age < 24 * 86400000) return;
  await account(instagram);
  const result = await instagram('refresh_access_token', { grant_type: 'ig_refresh_token' });
  if (typeof result.access_token !== 'string' || !result.access_token || result.expires_in < 86400) throw Error();
  process.env[name] = result.access_token;
  await account(instagram);
  // Send the replacement via stdin, never via a command argument, file or log.
  execFileSync('gh', ['secret', 'set', name, '--repo', repo], {
    input: result.access_token,
    stdio: ['pipe', 'ignore', 'ignore'],
  });
  console.log('Instagram authorization refreshed.');
}
renew().catch(() => {
  console.error('Token renewal failed. Check the repository secret permissions and Instagram authorization.');
  process.exitCode = 1;
});
