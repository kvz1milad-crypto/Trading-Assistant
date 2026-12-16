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
const normalizePersian = value => value.normalize('NFKC').replace(/[\u200c\u200f\u202a-\u202e]/g, ' ').replace(/[：:،؛]/g, ' ').replace(/\s+/g, ' ').trim();
const normalizedHtml = normalizePersian(html);
const required = ['سازنده و توسعه دهنده محمد کواز', 'تمامی حقوق مادی و معنوی محفوظ می باشد'];
for (const phrase of required) if (!normalizedHtml.includes(normalizePersian(phrase))) throw new Error(`Required footer text missing: ${phrase}`);
if (!html.includes('mobile-quickbar') || !html.includes('data-sec="money"') || !html.includes('icons/icon-128.png')) throw new Error('Mobile quick navigation or app icon reference missing.');
const quickItems = [...html.matchAll(/class="[^"]*mobile-quick-item[^"]*"/g)].length;
if (quickItems !== 5) throw new Error(`Expected exactly five mobile quick buttons, found ${quickItems}.`);
if (!html.includes('.mobile-quickbar{display:none}') || !html.includes('@media (max-width:768px)')) throw new Error('Mobile quick navigation must be hidden on desktop.');
const iconBase64 = fs.readFileSync(path.join(root, 'resources', 'icon-128.png.base64'), 'utf8').trim();
const iconBytes = Buffer.from(iconBase64, 'base64');
if (iconBase64.length % 4 !== 0 || iconBytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') throw new Error('Supplied app icon is not valid PNG base64.');
if (!html.includes('overflow-y:scroll') || !html.includes('height:calc(100dvh - 82px') || !html.includes('overscroll-behavior-y:contain') || !html.includes('webkitOverflowScrolling = \'touch\'')) throw new Error('Mobile sidebar scrolling safeguards missing.');
if (!html.includes('td[class~="calendar__actual"]') || !html.includes('data-column="actual"')) throw new Error('Forex Factory Actual parser fallbacks missing.');
const pngWidth = iconBytes.readUInt32BE(16), pngHeight = iconBytes.readUInt32BE(20);
if (pngWidth < 128 || pngHeight < 128) throw new Error('App icon source must be at least 128x128.');
if (!html.includes('class="app-footer"')) throw new Error('Bottom footer class missing.');
if (!/<html\b/i.test(html) || !/<body\b/i.test(html) || !/<\/body\s*>/i.test(html) || !/<\/html\s*>/i.test(html)) {
  throw new Error('Dashboard HTML document structure is incomplete.');
}
console.log(`Checks passed: ${checked} inline scripts, Electron entry, service worker, 4 JSON configs, footer, and HTML document structure.`);