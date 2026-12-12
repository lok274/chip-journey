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
const illustrations = {
  'digital': `
    <ellipse class="catalog-art-wash" cx="71" cy="36" rx="54" ry="28"/>
    <rect class="catalog-art-fill" x="22" y="14" width="45" height="32" rx="4"/>
    <path d="M22 20h45M43 46v8m-9 0h18"/>
    <path class="catalog-art-accent" d="m38 27-5 5 5 5m11-10 5 5-5 5m-3-12-4 14"/>
    <path d="M67 31h16m13 0h12m-18 6v12h21m-21-24V15h21"/>
    <rect class="catalog-art-fill" x="83" y="24" width="13" height="13" rx="3"/>
    <circle class="catalog-art-mark" cx="116" cy="15" r="5"/>
    <circle class="catalog-art-mark" cx="113" cy="31" r="5"/>
    <circle class="catalog-art-mark" cx="116" cy="49" r="5"/>
  `,
  'engineering': `
    <ellipse class="catalog-art-wash" cx="72" cy="37" rx="55" ry="28"/>
    <path d="M19 57h106m-75-20h14m-14 9h14m-37 0h-8m8-9h-8m14-5v-7m12 7v-7m-12 27v5m12-5v5"/>
    <rect class="catalog-art-fill" x="27" y="32" width="29" height="20" rx="3"/>
    <rect class="catalog-art-mark" x="34" y="37" width="15" height="10" rx="2"/>
    <path class="catalog-art-fill" d="M79 57v-7h13l-4-15-17-11 5-9 23 12 6 23h9v7z"/>
    <path d="m71 24-7 6v7m0-7-7 1v5"/>
    <circle class="catalog-art-mark" cx="72" cy="22" r="4"/>
    <circle class="catalog-art-mark" cx="95" cy="32" r="4"/>
  `,
  'energy-environment': `
    <ellipse class="catalog-art-wash" cx="71" cy="37" rx="54" ry="28"/>
    <path d="M17 58h110m-39-5 3-25m3 0 3 25"/>
    <path class="catalog-art-fill" d="m92 24 1-16 4 1v14l12 9-2 3-13-7-12 9-2-3z"/>
    <circle class="catalog-art-mark" cx="94" cy="25" r="3"/>
    <path class="catalog-art-fill" d="M30 32h43l8 17H22z"/>
    <path d="m44 32-4 17m20-17 4 17m-37-8h50m-31 8v9m12-9v9"/>
    <circle class="catalog-art-mark" cx="53" cy="19" r="6"/>
    <path class="catalog-art-accent" d="M53 8V5m0 28v-3m-11-11h-4m30 0h-4m-19-8-2-2m20 20-2-2"/>
    <path class="catalog-art-accent" d="M109 57v-8m0 1c3-8 8-8 12-8-1 5-4 8-12 8m0 3c-1-5-6-8-10-8 1 5 4 7 10 8"/>
  `,
  'transport-construction': `
    <ellipse class="catalog-art-wash" cx="73" cy="37" rx="54" ry="29"/>
    <path d="M13 57h118M89 57V13m-10 0h45m-44 0 9-8 13 8m13 0v11m-26 0 7 7-7 7 7 7-7 7"/>
    <path class="catalog-art-fill" d="M111 25h10v9h-10zM24 29h43v23H24zm43 11h12l10 9v3H67z"/>
    <path d="M32 35v9m8-9v9m8-9v9m8-9v9m15-3h8"/>
    <circle class="catalog-art-mark" cx="35" cy="53" r="5"/>
    <circle class="catalog-art-mark" cx="77" cy="53" r="5"/>
  `,
  'health-public': `
    <ellipse class="catalog-art-wash" cx="71" cy="36" rx="54" ry="28"/>
    <path class="catalog-art-fill" d="M22 54V26h10V17h30v9h10v28z"/>
    <path class="catalog-art-accent" d="M47 26v12m-6-6h12"/>
    <path d="M41 54V43h12v11m-22-18v5m33-5v5"/>
    <rect class="catalog-art-fill" x="78" y="23" width="41" height="26" rx="4"/>
    <path class="catalog-art-accent" d="M83 36h7l4-7 6 13 4-6h9"/>
    <path d="M99 49v5m-8 0h16M17 54h110"/>
  `,
  'consumer-culture': `
    <ellipse class="catalog-art-wash" cx="72" cy="36" rx="54" ry="28"/>
    <path class="catalog-art-fill" d="M23 28h45v27H23zm-2 0 7-12h35l7 12z"/>
    <path d="m37 16-3 12m14-12v12m9-12 3 12m-37 0c3 9 8 9 11 0 3 9 9 9 13 0 3 9 9 9 13 0 3 8 7 8 10 0m-40 15h15v8H30zm22-2h10v14"/>
    <rect class="catalog-art-fill" x="81" y="28" width="40" height="26" rx="3"/>
    <path class="catalog-art-fill" d="m81 28 37-16 4 8-38 16z"/>
    <path d="m89 25 8 5m2-9 9 5m1-9 9 5"/>
    <path class="catalog-art-mark" d="m98 39 8 5-8 5z"/>
  `,
  'finance-professional': `
    <ellipse class="catalog-art-wash" cx="71" cy="36" rx="54" ry="28"/>
    <rect class="catalog-art-fill" x="21" y="14" width="44" height="43" rx="4"/>
    <path d="M30 24h25m-25 7h25m-25 7h13m-13 7h13"/>
    <circle class="catalog-art-mark" cx="53" cy="47" r="5"/>
    <path d="M96 16v35m-11 3h22M74 26h44m-22-10 17 10m-17-10-17 10m0 0-7 15h14zm34 0-7 15h14z"/>
    <path class="catalog-art-accent" d="M71 41c1 6 14 6 16 0m18 0c1 6 14 6 16 0"/>
  `
};
const groupIds = new Set(), categoryIds = new Set(), referenced = new Set();
if (byId.size !== manifest.length || taxonomy.length !== 7) throw new Error('行業 ID 重複或大類數量不符');
for (const group of taxonomy) {
  if (!/^[a-z0-9-]+$/.test(group.id) || !group.name || groupIds.has(group.id) || !group.categories.length) throw new Error(`大類資料不完整或重複：${group.id}`);
  if (!Object.hasOwn(illustrations, group.id)) throw new Error(`缺少大類圖解：${group.id}`);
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
  const id = escape(group.id);
  return `<li><a class="reading-map-link catalog-map-node" data-catalog-major="${id}" href="#major-${id}"><svg class="catalog-map-art" viewBox="0 0 144 70" width="144" height="70" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${illustrations[group.id].trim()}</svg><strong>${escape(group.name)}</strong><span>${samples}</span></a></li>`;
}).join('\n            ');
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
