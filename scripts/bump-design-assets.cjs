const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const files = [path.join(root, 'index.html')].concat(
  fs.readdirSync(root, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && fs.existsSync(path.join(root, entry.name, 'index.html')))
    .map(entry => path.join(root, entry.name, 'index.html'))
);
const replacements = [
  [/upgrades\.css\?v=ui-audit-20261207/g, 'upgrades.css?v=design-20261207'],
  [/quiz-ui\.css\?v=ui-audit-20261207/g, 'quiz-ui.css?v=design-20261207'],
  [/studio-theme\.css\?v=ui-audit-20261207/g, 'studio-theme.css?v=design-20261207'],
  [/learning-path\.css\?v=subjects-20261203(?:-design-20261207)?/g, 'learning-path.css?v=subjects-20261203-design-20261207c'],
  [/modules\/industry-progress\.js\?v=levels-20261203/g, 'modules/industry-progress.js?v=levels-20261203-design-20261207'],
  [/app\.js\?v=levels-20261203-ui-audit-20261207/g, 'app.js?v=levels-20261203-design-20261207'],
  [/sector-app\.js\?v=levels-20261203-ui-audit-20261207/g, 'sector-app.js?v=levels-20261203-design-20261207'],
  [/learning-path\.js\?v=subjects-20261203-ui-audit-20261207/g, 'learning-path.js?v=subjects-20261203-design-20261207'],
  [/quiz-ui\.js\?v=levels-20261203/g, 'quiz-ui.js?v=levels-20261203-design-20261207'],
  [/industry-ui\.js\?v=levels-20261203/g, 'industry-ui.js?v=levels-20261203-design-20261207'],
  [/studio-shell\.js\?v=modular-20261203/g, 'studio-shell.js?v=modular-20261203-design-20261207']
];
for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  for (const [pattern, replacement] of replacements) html = html.replace(pattern, replacement);
  fs.writeFileSync(file, html);
}
console.log(`已更新 ${files.length} 個入口頁面的設計版資源版本號。`);
