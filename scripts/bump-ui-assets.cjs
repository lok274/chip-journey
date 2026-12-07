const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const files = [path.join(root, 'index.html')].concat(
  fs.readdirSync(root, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && fs.existsSync(path.join(root, entry.name, 'index.html')))
    .map(entry => path.join(root, entry.name, 'index.html'))
);

const replacements = [
  [/upgrades\.css\?v=industries-20261203/g, 'upgrades.css?v=ui-audit-20261207'],
  [/quiz-ui\.css\?v=industries-20261203/g, 'quiz-ui.css?v=ui-audit-20261207'],
  [/studio-theme\.css\?v=industries-20261203/g, 'studio-theme.css?v=ui-audit-20261207'],
  [/modules\/industry-progress\.js\?v=levels-20261203/g, 'modules/industry-progress.js?v=ui-audit-20261207'],
  [/app\.js\?v=levels-20261203/g, 'app.js?v=ui-audit-20261207'],
  [/sector-app\.js\?v=levels-20261203/g, 'sector-app.js?v=ui-audit-20261207'],
  [/learning-path\.js\?v=subjects-20261203/g, 'learning-path.js?v=ui-audit-20261207']
];

for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  for (const [pattern, replacement] of replacements) html = html.replace(pattern, replacement);
  fs.writeFileSync(file, html);
}
console.log(`已更新 ${files.length} 個入口頁面的 UI 資源版本號。`);
