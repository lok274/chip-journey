const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const manifest = require(path.join(root, 'data/industries.json'));
const mode = process.argv[2] || '--check';
if (!['--check', '--write'].includes(mode) || process.argv.length > 3) {
  console.error('用法：node scripts/sync-industry-navigation.cjs [--check|--write]');
  process.exit(2);
}

const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const groups = [...new Set(manifest.map(item => item.group))];
function navigation(current, prefix) {
  let output = '<nav class="studio-modules" aria-label="選擇行業">';
  groups.forEach((group, index) => {
    output += `<button class="studio-group-toggle" type="button" aria-controls="studio-group-${index}" aria-expanded="true" hidden>${escape(group)}</button><div id="studio-group-${index}" class="studio-group-links">`;
    for (const item of manifest.filter(entry => entry.group === group)) {
      const href = item.id === 'chip' ? (prefix || './') : `${prefix}${item.path}`;
      const active = item.id === current;
      output += `<a class="${active ? 'studio-current-module' : 'studio-other-module'}" href="${escape(href)}"${active ? ' aria-current="page"' : ''}><span aria-hidden="true">◈</span><strong>${escape(item.name)}</strong></a>`;
    }
    output += '</div>';
  });
  return output + `<a class="studio-other-module" href="${prefix}catalog.html"${current === 'catalog' ? ' aria-current="page"' : ''}><span aria-hidden="true">▦</span><strong>行業學習目錄</strong></a></nav>`;
}

const files = [{ file:'catalog.html', id:'catalog', prefix:'' }, ...manifest.map(item => ({ file:path.join(item.path,'index.html'), id:item.id, prefix:item.id === 'chip' ? '' : '../' }))];
const pattern = /<nav class="studio-modules" aria-label="選擇行業">[\s\S]*?<\/nav>/g;
const updates = [];
for (const entry of files) {
  const file = path.join(root, entry.file);
  const original = fs.readFileSync(file, 'utf8');
  const matches = [...original.matchAll(pattern)];
  if (matches.length !== 1) throw new Error(`${entry.file}: 預期恰有一個行業導覽，找到 ${matches.length} 個`);
  const replacement = navigation(entry.id, entry.prefix);
  if (matches[0][0] !== replacement) updates.push({ file, relative:entry.file, original, replacement });
}
if (mode === '--check' && updates.length) {
  console.error(`以下頁面的行業導覽與清單不一致：${updates.map(item => item.relative).join('、')}`);
  console.error('確認變更後，以 --write 更新，再執行一致性檢查。');
  process.exitCode = 1;
} else if (mode === '--write') {
  for (const item of updates) fs.writeFileSync(item.file, item.original.replace(pattern, () => item.replacement), 'utf8');
  console.log(`已更新 ${updates.length} 個頁面的行業導覽。`);
} else {
  console.log(`通過：${files.length} 個頁面的行業導覽與清單一致。`);
}
