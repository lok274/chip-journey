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
  html = html
    .replace(/app\.js\?v=ui-audit-20261207/g, 'app.js?v=levels-20261203-ui-audit-20261207')
    .replace(/sector-app\.js\?v=ui-audit-20261207/g, 'sector-app.js?v=levels-20261203-ui-audit-20261207')
    .replace(/learning-path\.js\?v=ui-audit-20261207/g, 'learning-path.js?v=subjects-20261203-ui-audit-20261207');
  fs.writeFileSync(file, html);
}
console.log(`已保留既有 app 版本標記並加入 ${files.length} 個入口頁的快取後綴。`);
