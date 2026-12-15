const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'www', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const blocks = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)];
let checked = 0;
for (let i = 0; i < blocks.length; i++) {
  const source = blocks[i][1].trim();
  if (!source) continue;
  new vm.Script(source, { filename: `www/index.html:inline-script-${i + 1}` });
  checked++;
}
for (const file of ['electron/main.cjs', 'www/sw.js']) {
  new vm.Script(fs.readFileSync(path.join(root, file), 'utf8'), { filename: file });
}
for (const file of ['package.json', 'capacitor.config.json', 'www/manifest.webmanifest', 'www/vercel.json']) {
  JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
}
const required = ['سازنده و توسعه دهنده محمد کواز', 'تمامی حقوق مادی و معنوی محفوظ می باشد'];
for (const phrase of required) if (!html.includes(phrase)) throw new Error(`Required footer text missing: ${phrase}`);
if (!/function makeFreshWorkspace\(\)\s*\{\s*const fresh=cloneData\(DEFAULT_DATA\);\s*fresh\.trades=\[\];/.test(html)) {
  throw new Error('New workspace must start without sample trades.');
}
console.log(`Checks passed: ${checked} inline scripts, Electron entry, service worker, 4 JSON configs, footer, and clean new workspace.`);