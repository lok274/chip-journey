const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const manifest = require('../data/industries.json');
const read = file => fs.readFileSync(file, 'utf8');
for (const item of manifest) {
  const dir = item.id === 'chip' ? '.' : item.id;
  for (const [page, level, script] of [[item.id === 'chip' ? 'chip.html' : 'index.html','basic',item.id === 'chip' ? 'app.js' : 'sector-app.js'], ['development.html','intermediate','development-app.js'], ['deep.html','advanced','deep-app.js']]) {
    const html = read(path.join(dir,page));
    const dom = new JSDOM(html, { url:`https://example.org/chip-journey/${item.id === 'chip' ? '' : `${item.id}/`}${page}`, runScripts:'outside-only' });
    const { window } = dom;
    const { document } = window;
    const root = document.getElementById('learning-path');
    assert.equal(root.dataset.industry,item.id);
    assert.equal(root.dataset.level,level);
    const scripts = [...document.querySelectorAll('script[src]')].map(el => el.getAttribute('src'));
    const progress = scripts.findIndex(src => src.includes('modules/industry-progress.js'));
    const app = scripts.findIndex(src => src.includes(script));
    assert.ok(progress >= 0 && app > progress && scripts[app].includes('?v='),`${item.id}/${page}: progress load order`);
    for (const el of document.querySelectorAll('script[src],link[rel=stylesheet]')) {
      const src = (el.getAttribute('src') || el.getAttribute('href')).split('?')[0];
      assert.ok(fs.existsSync(path.resolve(dir,src)),`${item.id}/${page}: missing ${src}`);
    }
    window.eval(read('modules/industry-progress.js'));
    window.eval(read('learning-path.js'));
    assert.equal(root.querySelectorAll('.learning-path-levels a').length,3);
    assert.equal(root.querySelector('.learning-path-levels a').getAttribute('href'), item.id === 'chip' ? 'chip.html' : './');
    assert.equal(root.querySelectorAll('[aria-current="page"]').length,1);
    assert.equal(root.querySelector('#learning-path-progress').value,0);
    window.IndustryProgress.markComplete(item.id,level);
    assert.equal(root.querySelector('#learning-path-progress').value,1);
    assert.match(root.querySelector(`[data-level-status="${level}"]`).textContent,/已完成/);
    assert.equal(root.querySelector('#learning-path-label').textContent,'已完成 1 / 3 層');
    window.close();
  }
}
{
  const dom = new JSDOM('<div id="learning-path" data-industry="chip" data-level="basic"></div>', { url:'https://example.org/chip-journey/', runScripts:'outside-only' });
  const { window } = dom;
  window.localStorage.setItem('chip-journey-theme','dark');
  window.eval(read('modules/industry-progress.js'));
  window.eval(read('learning-path.js'));
  window.IndustryProgress.markComplete('chip','basic');
  window.IndustryProgress.markComplete('solar','advanced');
  window.confirm = () => false;
  window.document.querySelector('#learning-path-clear').click();
  assert.equal(window.IndustryProgress.get('chip').basic,true);
  window.confirm = () => true;
  window.document.querySelector('#learning-path-clear').click();
  assert.equal(window.IndustryProgress.get('chip').basic,false);
  assert.equal(window.IndustryProgress.get('solar').advanced,false);
  assert.equal(window.localStorage.getItem('chip-journey-theme'),'dark');
  assert.match(window.document.querySelector('#learning-path-message').textContent,/已清除/);
  window.IndustryProgress.markComplete('chip','basic');
  assert.equal(window.document.querySelector('#learning-path-message').textContent,'');
  window.close();
}
{
  const dom = new JSDOM('<div id="learning-path" data-industry="chip" data-level="basic"></div>', { url:'https://example.org/chip-journey/', runScripts:'outside-only' });
  const { window } = dom;
  Object.defineProperty(window,'localStorage',{ get() { throw new Error('blocked'); } });
  window.eval(read('modules/industry-progress.js'));
  window.eval(read('learning-path.js'));
  assert.match(window.document.querySelector('#learning-path-message').textContent,/儲存不可用/);
  window.IndustryProgress.markComplete('chip','basic');
  assert.equal(window.document.querySelector('#learning-path-progress').value,1);
  window.close();
}
console.log(`通過：${manifest.length * 3} 個頁面的分層導覽及進度顯示、清除和儲存受限提示。`);
