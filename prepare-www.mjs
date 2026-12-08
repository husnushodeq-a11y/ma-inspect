import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', 'manifest.json', 'sw.js', 'icon.svg', 'logo-ma.png', 'logo-bdms.png'];
fs.rmSync('www', { recursive: true, force: true });
fs.mkdirSync('www', { recursive: true });

for (const file of files) {
  if (fs.existsSync(file)) {
    fs.copyFileSync(file, path.join('www', file));
  }
}
console.log('Prepared www/ with', files.filter(f => fs.existsSync(f)).length, 'files.');
