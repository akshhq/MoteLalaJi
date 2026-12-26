const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const check = process.argv.includes('--check');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

function output(file, content) {
  const target = path.join(root, file);
  if (fs.existsSync(target) && read(file) === content) return;
  if (check) {
    console.error('Out of date: ' + file + '. Run node scripts/build.cjs');
    process.exitCode = 1;
    return;
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}

module.exports = { root, check, read, output };
