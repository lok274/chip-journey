const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const files = fs.readdirSync(root, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && !entry.name.startsWith('.') && fs.existsSync(path.join(root, entry.name, 'index.html')))
  .map(entry => path.join(entry.name, 'index.html'))
  .concat('index.html');

let changed = 0;
for (const relative of files) {
  const file = path.join(root, relative);
  const html = fs.readFileSync(file, 'utf8');
  const match = html.match(/(<main id="main">)(\s*<div id="learning-path"[^>]*><\/div>)(\s*<noscript>[\s\S]*?<\/noscript>)?(\s*<section class="hero" id="top">[\s\S]*?<\/section>)/);
  if (!match) throw new Error(`找不到可安全重排的首屏結構：${relative}`);
  const replacement = `${match[1]}${match[3] || ''}${match[4]}\n        ${match[2].trim()}`;
  const next = html.replace(match[0], replacement);
  if (next === html) continue;
  fs.writeFileSync(file, next);
  changed++;
}
console.log(`已將 ${changed} 個頁面的 Hero 放到學習路線之前。`);
