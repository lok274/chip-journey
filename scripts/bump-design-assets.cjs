const fs = require('node:fs');
const path = require('node:path');
const {runInNewContext} = require('node:vm');
const root = path.resolve(__dirname, '..');
const readingVersion = 'visual-map-20261212';
const diagramVersion = 'inline-diagram-20261212';
const stepsVersion = 'step-diagrams-20261212';
const motionVersion = 'operation-motion-20261212';
const practiceVersion = 'hands-on-20261212';
const challengeVersion = 'challenge-mode-20261212';
function assetsByIndustry(basename, registry) {
  const assets = new Map();
  for (const kind of ['core', 'technical', 'services', 'public']) {
    const asset = 'data/' + basename + '-' + kind + '.js';
    const window = {};
    runInNewContext(fs.readFileSync(path.join(root, asset), 'utf8'), {window});
    for (const id of Object.keys(window[registry])) {
      if (assets.has(id)) throw new Error('Duplicate ' + basename + ' for ' + id);
      assets.set(id, asset);
    }
  }
  return assets;
}
const diagramDataByIndustry = assetsByIndustry('diagram', 'IndustryDiagrams');
const challengeDataByIndustry = assetsByIndustry('challenges', 'IndustryChallenges');
const files = [path.join(root, 'chip.html'), ...fs.readdirSync(root, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && fs.existsSync(path.join(root, entry.name, 'index.html')))
  .map(entry => path.join(root, entry.name, 'index.html'))];
const versions = {
  'lessons.js': 'industries-20261203',
  'studio-theme.css': 'design-final3-20261207',
  'quiz-ui.js': 'review-20261209',
  'studio-shell.js': 'reading-map-20261212b',
  'modules/sector-visuals.js': practiceVersion,
  'modules/sector-interactions.js': challengeVersion,
  'sector-app.js': readingVersion,
  'app.js': 'play-20261207',
  'modules/chip-micro-lab.js': challengeVersion,
  'studio-play.css': practiceVersion,
  'studio-play.js': challengeVersion
};
const chipVersions = {
  'lessons.js': 'litho-20261210',
  'app.js': stepsVersion
};
function withVersion(html, asset, version) {
  const escaped = asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return html.replace(new RegExp('((?:src|href)="(?:\\.\\./|\\./)?)' + escaped + '\\?v=[^"]+', 'g'),
    (_, prefix) => prefix + asset + '?v=' + version);
}
function addReadingAssets(html, prefix, scripts = [], styles = []) {
  const styleTag = asset => '<link rel="stylesheet" href="' + prefix + asset + '?v=' + readingVersion + '">';
  const scriptTag = asset => '<script defer src="' + prefix + asset + '?v=' + readingVersion + '"></script>';
  const assets = [['reading-map.css', styleTag], ...styles.map(asset => [asset, styleTag]),
    ['modules/reading-map.js', scriptTag], ...scripts.map(asset => [asset, scriptTag])];
  const missing = assets.filter(([asset]) => !html.includes(prefix + asset + '?v='));
  if (missing.length) html = html.replace('</head>', missing.map(([asset, tag]) => '  ' + tag(asset)).join('\n') + '\n</head>');
  for (const [asset] of assets) html = withVersion(html, asset, readingVersion);
  return html;
}
for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  for (const [asset, version] of Object.entries(versions)) {
    html = withVersion(html, asset, file === path.join(root, 'chip.html') ? chipVersions[asset] || version : version);
  }
  const prefix = file === path.join(root, 'chip.html') ? '' : '../';
  if (!html.includes('studio-play.css')) html = html.replace('</head>', `<link rel="stylesheet" href="${prefix}studio-play.css?v=${file === path.join(root, 'chip.html') ? chipVersions['studio-play.css'] : versions['studio-play.css']}"><script defer src="${prefix}studio-play.js?v=${file === path.join(root, 'chip.html') ? chipVersions['studio-play.js'] : versions['studio-play.js']}"></script></head>`);
  if (file !== path.join(root, 'chip.html') && !html.includes('sector-interactions.js')) html = html.replace(/<script defer src="\.\.\/studio-play\.js\?v=[^"]+"><\/script>/, `<script defer src="../modules/sector-interactions.js?v=${versions['modules/sector-interactions.js']}"></script>$&`);
  const chip = file === path.join(root, 'chip.html');
  const id = chip ? 'chip' : path.basename(path.dirname(file));
  if (!chip) {
    const motionAssets = [
      ['modules/sector-material-motion.js', motionVersion],
      ['modules/sector-physical-motion.js', motionVersion],
      ['sector-scenario-motion.css', practiceVersion],
      ['modules/sector-practice.js', challengeVersion],
      ['sector-practice.css', practiceVersion]
    ];
    if (id === 'solar') motionAssets.push(['modules/solar-assembly-practice.js', challengeVersion], ['solar-assembly-practice.css', practiceVersion]);
    for (const [asset, version] of motionAssets) {
      if (!html.includes('../' + asset + '?v=')) {
        const url = `../${asset}?v=${version}`;
        const tag = asset.endsWith('.css') ? `<link rel="stylesheet" href="${url}">` : `<script defer src="${url}"></script>`;
        html = html.replace(/<script defer src="\.\.\/studio-play\.js\?v=[^"]+"><\/script>/, tag + '$&');
      }
      html = withVersion(html, asset, version);
    }
  }
  const challengeData = challengeDataByIndustry.get(id);
  if (!challengeData) throw new Error('Missing challenges for ' + id);
  for (const asset of [challengeData, 'modules/industry-challenge-lab.js', 'industry-challenge.css']) {
    if (!html.includes(prefix + asset + '?v=')) {
      const url = `${prefix}${asset}?v=${challengeVersion}`;
      const tag = asset.endsWith('.css') ? `<link rel="stylesheet" href="${url}">` : `<script defer src="${url}"></script>`;
      html = html.replace(/<script defer src="(?:\.\.\/)?studio-play\.js\?v=[^"]+"><\/script>/, tag + '$&');
    }
    html = withVersion(html, asset, challengeVersion);
  }
  const scripts = chip ? ['modules/chip-packaging-game.js', 'modules/basic-reading-map.js'] : ['modules/basic-reading-map.js'];
  html = addReadingAssets(html, prefix, scripts, chip ? ['chip-packaging-game.css'] : []);
  if (['chemicals', 'environment', 'legal', 'tourism'].includes(id)) html = withVersion(html, 'data.js', stepsVersion);
  const diagramData = diagramDataByIndustry.get(id);
  if (!diagramData) throw new Error('Missing diagram for ' + id);
  const inlineScript = 'modules/inline-industry-diagram.js';
  const inlineStyle = 'inline-industry-diagram.css';
  const basic = 'modules/basic-reading-map.js';
  if (!html.includes(inlineScript)) {
    const tags = [
      '<link rel="stylesheet" href="' + prefix + inlineStyle + '?v=' + diagramVersion + '">',
      ...[diagramData, inlineScript].map(asset =>
        '<script defer src="' + prefix + asset + '?v=' + diagramVersion + '"></script>')
    ];
    const basicTag = '<script defer src="' + prefix + basic + '?v=' + readingVersion + '"></script>';
    html = html.replace(basicTag, tags.join('\n  ') + '\n  ' + basicTag);
  }
  for (const asset of [basic, inlineStyle, diagramData, inlineScript]) html = withVersion(html, asset, diagramVersion);
  fs.writeFileSync(file, html);
}
const developmentFiles = [path.join(root, 'development.html'), ...fs.readdirSync(root, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && fs.existsSync(path.join(root, entry.name, 'development.html')))
  .map(entry => path.join(root, entry.name, 'development.html'))];
for (const file of developmentFiles) {
  let html = fs.readFileSync(file, 'utf8')
    .replace(/advanced-angle-data\.js\?v=[^"']+/g, 'advanced-angle-data.js?v=review-20261209')
    .replace(/industry-advanced-angles\.js\?v=[^"']+/g, 'industry-advanced-angles.js?v=review-20261209');
  html = withVersion(withVersion(html, 'development-app.js', readingVersion), 'development.css', readingVersion);
  html = addReadingAssets(html, path.dirname(file) === root ? '' : '../');
  fs.writeFileSync(file, html);
}
const deepFiles = developmentFiles.map(file => path.join(path.dirname(file), 'deep.html'));
for (const file of deepFiles) {
  let html = fs.readFileSync(file, 'utf8');
  for (const asset of ['deep-app.js', 'deep.css', 'development.css']) html = withVersion(html, asset, readingVersion);
  const prefix = path.dirname(file) === root ? '' : '../';
  const art = 'modules/deep-diagram-art.js';
  if (!html.includes(art)) {
    const tag = '<script defer src="' + prefix + art + '?v=' + readingVersion + '"></script>';
    html = html.replace(/<script defer src="(?:\.\.\/)?deep-app\.js\?v=[^"]+"><\/script>/, tag + '$&');
  }
  html = addReadingAssets(withVersion(html, art, readingVersion), prefix);
  fs.writeFileSync(file, html);
}
for (const name of ['catalog.html', 'subjects.html']) {
  const file = path.join(root, name);
  let html = fs.readFileSync(file, 'utf8');
  if (name === 'catalog.html') {
    html = addReadingAssets(withVersion(html, 'catalog.css', readingVersion), '', ['modules/catalog-reading-map.js']);
  } else {
    for (const asset of ['development.css', 'subjects.css', 'subjects-app.js']) html = withVersion(html, asset, readingVersion);
    html = addReadingAssets(html, '');
    const reader = html.match(/<script defer src="modules\/reading-map\.js[^"]+"><\/script>/)?.[0];
    if (reader && html.indexOf(reader) > html.indexOf('src="subjects-app.js')) {
      html = html.replace('  ' + reader + '\n', '').replace('  <script defer src="subjects-app.js', '  ' + reader + '\n  <script defer src="subjects-app.js');
    }
  }
  fs.writeFileSync(file, html);
}
console.log(`已更新 ${files.length} 個入口頁、${developmentFiles.length} 個發展頁及 ${deepFiles.length} 個深入頁，並接上目錄和學科圖解。`);
