const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const files = [path.join(root, 'chip.html'), ...fs.readdirSync(root, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && fs.existsSync(path.join(root, entry.name, 'index.html')))
  .map(entry => path.join(root, entry.name, 'index.html'))];
const versions = {
  'lessons.js': 'industries-20261203',
  'studio-theme.css': 'design-final3-20261207',
  'quiz-ui.js': 'review-20261209',
  'studio-shell.js': 'play-20261207',
  'modules/sector-visuals.js': 'explore-20261208',
  'modules/sector-interactions.js': 'scenarios-20261210',
  'sector-app.js': 'design-final-20261207',
  'app.js': 'play-20261207',
  'modules/chip-micro-lab.js': 'play-20261207',
  'studio-play.css': 'scenarios-20261210',
  'studio-play.js': 'scenarios-20261210'
};
const chipVersions = {
  'lessons.js': 'litho-20261210',
  'app.js': 'process-20261210',
  'modules/chip-micro-lab.js': 'process-20261210',
  'studio-play.css': 'process-20261210',
  'studio-play.js': 'process-20261210'
};
for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  for (const [asset, version] of Object.entries(versions)) {
    const escaped = asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    html = html.replace(new RegExp(`${escaped}\\?v=[^"']+`, 'g'), `${asset}?v=${file === path.join(root, 'chip.html') ? chipVersions[asset] || version : version}`);
  }
  const prefix = file === path.join(root, 'chip.html') ? '' : '../';
  if (!html.includes('studio-play.css')) html = html.replace('</head>', `<link rel="stylesheet" href="${prefix}studio-play.css?v=${file === path.join(root, 'chip.html') ? chipVersions['studio-play.css'] : versions['studio-play.css']}"><script defer src="${prefix}studio-play.js?v=${file === path.join(root, 'chip.html') ? chipVersions['studio-play.js'] : versions['studio-play.js']}"></script></head>`);
  if (file !== path.join(root, 'chip.html') && !html.includes('sector-interactions.js')) html = html.replace(/<script defer src="\.\.\/studio-play\.js\?v=[^"]+"><\/script>/, `<script defer src="../modules/sector-interactions.js?v=${versions['modules/sector-interactions.js']}"></script>$&`);
  fs.writeFileSync(file, html);
}
const developmentFiles = [path.join(root, 'development.html'), ...fs.readdirSync(root, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && fs.existsSync(path.join(root, entry.name, 'development.html')))
  .map(entry => path.join(root, entry.name, 'development.html'))];
for (const file of developmentFiles) {
  const html = fs.readFileSync(file, 'utf8')
    .replace(/advanced-angle-data\.js\?v=[^"']+/g, 'advanced-angle-data.js?v=review-20261209')
    .replace(/industry-advanced-angles\.js\?v=[^"']+/g, 'industry-advanced-angles.js?v=review-20261209');
  fs.writeFileSync(file, html);
}
console.log(`已更新 ${files.length} 個入口頁及 ${developmentFiles.length} 個發展頁的資源版本號。`);
