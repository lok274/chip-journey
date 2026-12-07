const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const files = [path.join(root, 'index.html')].concat(
  fs.readdirSync(root, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && fs.existsSync(path.join(root, entry.name, 'index.html')))
    .map(entry => path.join(root, entry.name, 'index.html'))
);
for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  html = html.replace(/(<div class="visual-stage">)/, '<div id="step-metrics" class="step-metrics" aria-label="步驟關鍵指標"></div>$1');
  html = html.replace(/(<button id="action-button"[^>]*><\/button>)/, '$1<div id="micro-lab" class="micro-lab" hidden></div><button id="quick-next" class="quick-next" type="button" hidden></button>');
  html = html.replace('</body>', '<div id="term-popover" class="term-popover" role="status" hidden></div></body>');
  fs.writeFileSync(file, html);
}
console.log(`已為 ${files.length} 個入口頁加入步驟指標、微實驗及術語提示容器。`);
