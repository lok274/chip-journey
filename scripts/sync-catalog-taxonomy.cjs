const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const manifest = require(path.join(root, 'data/industries.json'));
const taxonomy = require(path.join(root, 'data/taxonomy.json'));
const mode = process.argv[2] || '--check';
if (!['--check', '--write'].includes(mode) || process.argv.length > 3) {
  console.error('用法：node scripts/sync-catalog-taxonomy.cjs [--check|--write]');
  process.exit(2);
}
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const byId = new Map(manifest.map(item => [item.id, item]));
const groupIds = new Set(), categoryIds = new Set(), referenced = new Set();
if (byId.size !== manifest.length || taxonomy.length !== 7) throw new Error('行業 ID 重複或大類數量不符');
for (const group of taxonomy) {
  if (!/^[a-z0-9-]+$/.test(group.id) || !group.name || groupIds.has(group.id) || !group.categories.length) throw new Error(`大類資料不完整或重複：${group.id}`);
  groupIds.add(group.id);
  for (const category of group.categories) {
    if (!/^[a-z0-9-]+$/.test(category.id) || !category.name || !category.description || categoryIds.has(category.id) || !category.industries.length || new Set(category.industries).size !== category.industries.length) throw new Error(`子類資料不完整或重複：${category.id}`);
    categoryIds.add(category.id);
    for (const id of category.industries) {
      if (!byId.has(id)) throw new Error(`${category.id}：行業不在清單中 ${id}`);
      referenced.add(id);
    }
  }
}
if (categoryIds.size !== 19) throw new Error('子類數量不符');
for (const industry of manifest) {
  if (!referenced.has(industry.id)) throw new Error(`${industry.id}：行業未列入分類`);
  if (!taxonomy.some(group => group.name === industry.group && group.categories.some(category => category.industries.includes(industry.id)))) throw new Error(`${industry.id}：側欄主要分類與目錄不符`);
}

const sections = taxonomy.map(group => {
  const cards = group.categories.map(category => `<article class="catalog-card"><h3>${escape(category.name)}</h3><p>${escape(category.description)}</p><div class="catalog-topics">${category.industries.map(id => { const item = byId.get(id); return `<a href="${escape(item.entry || item.path)}">${escape(item.name)}</a>`; }).join('')}</div></article>`).join('\n            ');
  return `          <section class="catalog-major" aria-labelledby="major-${escape(group.id)}"><h2 id="major-${escape(group.id)}">${escape(group.name)}</h2><div class="catalog-grid">\n            ${cards}\n          </div></section>`;
}).join('\n');
const nodes = taxonomy.map(group => {
  const samples = group.categories.slice(0, 2).map(category => escape(category.name)).join(' · ');
  return `<li><a class="reading-map-link catalog-map-node" href="#major-${escape(group.id)}"><strong>${escape(group.name)}</strong><span>${samples}</span></a></li>`;
}).join('');
const content = `<!-- taxonomy:start -->
        <nav class="catalog-reading-navigation" hidden></nav>
        <section id="reading-map" class="reading-map catalog-map" aria-labelledby="fields-heading">
          <div class="catalog-section-head"><h2 id="fields-heading">按行業分類探索</h2><p>部分行業會出現在多個分類。</p></div>
          <nav class="catalog-major-nav" aria-label="行業大類"><ul class="reading-map-grid" role="list">${nodes}</ul></nav>
          <nav class="catalog-map-links" aria-label="其他目錄入口"><a href="#ready-heading">完整行業清單</a><a href="#sources-heading">分類參考</a></nav>
        </section>
${sections}
        <!-- taxonomy:end -->`;
const file = path.join(root, 'catalog.html');
const html = fs.readFileSync(file, 'utf8');
const marked = /<!-- taxonomy:start -->[\s\S]*?<!-- taxonomy:end -->/g;
const prior = /<section class="catalog-section" aria-labelledby="fields-heading">[\s\S]*?<\/section>(?=\s*<section class="catalog-sources")/g;
const matches = [...html.matchAll(marked)];
const migration = [...html.matchAll(prior)];
if (matches.length > 1 || (!matches.length && migration.length !== 1)) throw new Error('目錄分類區段不唯一');
const updated = html.replace(matches.length ? marked : prior, () => content);
if (mode === '--check' && updated !== html) {
  console.error('行業分類與清單不一致；以 --write 同步。');
  process.exitCode = 1;
} else if (mode === '--write') {
  if (updated !== html) fs.writeFileSync(file, updated, 'utf8');
  console.log(`已同步 ${taxonomy.length} 個大類、${categoryIds.size} 個子類及 ${referenced.size} 個行業。`);
} else {
  console.log(`通過：${taxonomy.length} 個大類、${categoryIds.size} 個子類及 ${referenced.size} 個行業分類一致。`);
}
