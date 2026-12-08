const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const files = [path.join(root, 'chip.html'), ...fs.readdirSync(root, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && fs.existsSync(path.join(root, entry.name, 'index.html')))
  .map(entry => path.join(root, entry.name, 'index.html'))];
const versions = {
  'studio-theme.css': 'design-final3-20261207',
  'quiz-ui.js': 'design-final-20261207',
  'studio-shell.js': 'play-20261207',
  'modules/sector-visuals.js': 'explore-20261208',
  'sector-app.js': 'design-final-20261207',
  'app.js': 'play-20261207',
  'modules/chip-micro-lab.js': 'play-20261207',
  'studio-play.css': 'explore-20261208',
  'studio-play.js': 'explore-20261208'
};
for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  for (const [asset, version] of Object.entries(versions)) {
    const escaped = asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    html = html.replace(new RegExp(`${escaped}\\?v=[^"']+`, 'g'), `${asset}?v=${version}`);
  }
  const prefix = file === path.join(root, 'chip.html') ? '' : '../';
  if (!html.includes('studio-play.css')) html = html.replace('</head>', `<link rel="stylesheet" href="${prefix}studio-play.css?v=explore-20261208"><script defer src="${prefix}studio-play.js?v=explore-20261208"></script></head>`);
  fs.writeFileSync(file, html);
}
console.log(`已更新 ${files.length} 個入口頁面的設計版資源版本號。`);
