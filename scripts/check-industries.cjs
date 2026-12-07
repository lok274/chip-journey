const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const { JSDOM } = require('jsdom');

const root = path.resolve(__dirname, '..');
const manifest = require(path.join(root, 'data/industries.json'));
const site = new URL('https://example.org/chip-journey/');
const hrefPath = (href, base = site) => new URL(href, base).pathname;
const disk = file => path.join(root, file);
const names = new Map();
const ids = new Set();
const paths = new Set();

assert.ok(Array.isArray(manifest) && manifest.length, '行業清單不可為空');
for (const item of manifest) {
  assert.ok(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id), `不合法的行業 ID: ${item.id}`);
  assert.ok(item.name && item.group, `${item.id}: 名稱或分組缺失`);
  assert.equal(item.path, item.id === 'chip' ? './' : `${item.id}/`, `${item.id}: 路徑與 ID 不一致`);
  assert.ok(!ids.has(item.id), `行業 ID 重複: ${item.id}`);
  assert.ok(!paths.has(item.path), `行業路徑重複: ${item.path}`);
  ids.add(item.id);
  paths.add(item.path);
  names.set(hrefPath(item.entry || item.path), item);
}
assert.ok(ids.has('chip'), '清單缺少半導體教材');

function html(file, url) {
  assert.ok(fs.existsSync(disk(file)), `找不到 ${file}`);
  const dom = new JSDOM(fs.readFileSync(disk(file), 'utf8'), { url });
  for (const el of dom.window.document.querySelectorAll('script[src],link[rel="stylesheet"]')) {
    const ref = el.getAttribute('src') || el.getAttribute('href');
    const asset = new URL(ref, url);
    if (asset.origin !== site.origin) continue;
    assert.ok(asset.pathname.startsWith(site.pathname), `${file}: 資源超出網站目錄 ${ref}`);
    const local = decodeURIComponent(asset.pathname.slice(site.pathname.length));
    assert.ok(fs.existsSync(disk(local)), `${file}: 缺少資源 ${ref}`);
  }
  return dom;
}

function loadData(file, key) {
  assert.ok(fs.existsSync(disk(file)), `找不到 ${file}`);
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(disk(file), 'utf8'), context, { filename: file, timeout: 1000 });
  assert.ok(context.window[key], `${file}: 缺少 ${key}`);
  return context.window[key];
}

function checkNavigation(document, file, url, current) {
  const nav = document.querySelector('.studio-modules');
  assert.ok(nav, `${file}: 缺少行業導覽`);
  const found = new Set();
  for (const link of nav.querySelectorAll('a')) {
    const href = link.getAttribute('href');
    const target = hrefPath(href, url);
    if (target === hrefPath('catalog.html')) {
      assert.equal(link.getAttribute('aria-current') === 'page', current === 'catalog', `${file}: 目錄目前頁狀態錯誤`);
      continue;
    }
    const item = names.get(target);
    assert.ok(item, `${file}: 行業導覽連結不在清單內 ${href}`);
    assert.ok(!found.has(item.id), `${file}: 行業導覽重複 ${item.id}`);
    found.add(item.id);
    assert.equal(link.querySelector('strong')?.textContent.trim(), item.name, `${file}: ${item.id} 導覽名稱不符`);
    assert.equal(link.getAttribute('aria-current') === 'page', item.id === current, `${file}: ${item.id} 目前頁狀態錯誤`);
    const panel = link.closest('.studio-group-links');
    const button = panel && nav.querySelector(`[aria-controls="${panel.id}"]`);
    assert.equal(button?.textContent.trim(), item.group, `${file}: ${item.id} 導覽分組不符`);
  }
  assert.equal(found.size, manifest.length, `${file}: 行業導覽數量不符`);
}

const catalog = html('catalog.html', new URL('catalog.html', site).href);
const homepage = html('index.html', site.href);
assert.match(homepage.window.document.title, /行業學習目錄/, '首頁應前往行業目錄');
const redirect = homepage.window.document.querySelector('script')?.textContent || '';
for (const [hash, expected] of [['', 'catalog.html'], ['#lab', 'chip.html#lab']]) {
  let target;
  vm.runInNewContext(redirect, { location:{ hash, replace(value) { target = value; } } }, { filename:'index.html', timeout:1000 });
  assert.equal(target, expected, `首頁 ${hash || '根網址'} 轉址錯誤`);
}
assert.equal(homepage.window.document.querySelector('noscript meta[http-equiv="refresh"]')?.getAttribute('content'), '0; url=catalog.html', '停用 JavaScript 時仍應顯示目錄');
homepage.window.close();
const catalogLinks = catalog.window.document.querySelectorAll('.catalog-ready');
assert.equal(catalogLinks.length, manifest.length, '行業目錄卡片數量與清單不一致');
const foundCatalog = new Set();
for (const link of catalogLinks) {
  const item = names.get(hrefPath(link.getAttribute('href')));
  assert.ok(item, `目錄連結不在清單內: ${link.getAttribute('href')}`);
  assert.ok(!foundCatalog.has(item.id), `目錄卡片重複: ${item.id}`);
  foundCatalog.add(item.id);
  assert.equal(link.querySelector('strong')?.textContent.trim(), item.name, `${item.id}: 目錄名稱不符`);
}
checkNavigation(catalog.window.document, 'catalog.html', new URL('catalog.html', site), 'catalog');
catalog.window.close();

for (const item of manifest) {
  const indexFile = item.entry || path.posix.join(item.path, 'index.html');
  const developmentFile = path.posix.join(item.path, 'development.html');
  const indexURL = new URL(indexFile, site);
  const developmentURL = new URL(`${item.path}development.html`, site);
  const index = html(indexFile, indexURL);
  checkNavigation(index.window.document, indexFile, indexURL, item.id);
  const developmentLinks = [...index.window.document.querySelectorAll('a[href]')].filter(link => hrefPath(link.getAttribute('href'), indexURL) === developmentURL.pathname);
  assert.ok(developmentLinks.length, `${indexFile}: 沒有行業發展專題入口`);
  index.window.close();

  const dev = html(developmentFile, developmentURL);
  const scripts = [...dev.window.document.querySelectorAll('script[src]')].map(el => hrefPath(el.getAttribute('src'), developmentURL));
  const developmentDataFile = item.id === 'chip' ? 'chip-development.js' : `${item.path}development.js`;
  const companyFile = `company-data/${item.id}.js`;
  assert.ok(scripts.includes(hrefPath(developmentDataFile)), `${developmentFile}: 未載入專題資料`);
  assert.ok(scripts.includes(hrefPath(companyFile)), `${developmentFile}: 未載入公司資料`);
  const returnLink = dev.window.document.querySelector('.dev-return');
  assert.equal(returnLink && hrefPath(returnLink.getAttribute('href'), developmentURL), hrefPath(item.entry || item.path), `${developmentFile}: 返回教材連結錯誤`);
  dev.window.close();

  const development = loadData(developmentDataFile, 'INDUSTRY_DEVELOPMENT');
  const companies = loadData(companyFile, 'INDUSTRY_COMPANIES');
  assert.equal(development.id, item.id, `${developmentDataFile}: ID 不符`);
  assert.equal(development.name, item.name, `${developmentDataFile}: 名稱不符`);
  assert.equal(companies.id, item.id, `${companyFile}: ID 不符`);
  if (item.id !== 'chip') {
    const sectorFile = `${item.path}data.js`;
    const sector = loadData(sectorFile, 'SECTOR_DATA');
    assert.equal(sector.id, item.id, `${sectorFile}: ID 不符`);
    assert.equal(sector.name, item.sectorName || item.name, `${sectorFile}: 名稱不符`);
  }
}
execFileSync(process.execPath, [path.join(root, 'scripts/sync-catalog-taxonomy.cjs'), '--check'], { stdio:'inherit' });
console.log(`通過：${manifest.length} 個行業的清單、目錄、導覽、資料及頁面資源一致。`);
