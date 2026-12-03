const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const industries = require('../data/industries.json');
for (const {id} of industries) {
  const dir = id === 'chip' ? '.' : id;
  const html = fs.readFileSync(path.join(dir, 'development.html'), 'utf8');
  const dom = new JSDOM(html, {url: `https://example.org/chip-journey/${id === 'chip' ? '' : `${id}/`}development.html`, runScripts:'outside-only'});
  const {window} = dom, {document} = window;
  const scripts = [...document.querySelectorAll('script[src]')].map(element => element.getAttribute('src').split('?')[0]);
  const paths = scripts.map(file => path.normalize(path.join(dir,file)).replaceAll('\\','/'));
  for (const file of paths) assert.ok(fs.existsSync(file), `${id}: missing ${file}`);
  const last = paths.indexOf('modules/industry-perspectives.js');
  for (const file of ['development-app.js','data/perspectives-first.js','data/perspectives-second.js']) assert.ok(paths.indexOf(file) >= 0 && last > paths.indexOf(file), `${id}: missing ${file} or wrong script order`);
  window.matchMedia = () => ({matches:false,addEventListener(){}});
  for (const file of paths) window.eval(fs.readFileSync(file,'utf8'));
  const data = window.IndustryPerspectives[id];
  assert.ok(data, `${id}: missing perspectives`);
  for (const key of ['customers','revenue','costs']) assert.ok(data.business[key]?.trim(), `${id}: missing ${key}`);
  assert.ok(data.map.length >= 4 && data.map.every(item => item.role?.trim() && item.detail?.trim()), `${id}: incomplete map`);
  assert.ok(data.sourceIndices.length && data.sourceIndices.every(i => Number.isInteger(i) && window.INDUSTRY_DEVELOPMENT.sources[i]), `${id}: invalid sources`);
  assert.ok((data.companySourceIndices || []).every(i => Number.isInteger(i) && window.INDUSTRY_COMPANIES.companies[i]?.sourceUrl.startsWith('https://')), `${id}: invalid company sources`);
  assert.ok(data.scenario.prompt?.trim() && data.scenario.options.length >= 2, `${id}: incomplete scenario`);
  for (const key of ['business','map','scenario']) assert.ok(document.querySelector(`#perspective-${key}`), `${id}: missing ${key} section`);
  data.scenario.options.forEach((option,i) => {
    for (const key of ['label','benefit','cost','uncertainty']) assert.ok(option[key]?.trim(), `${id}: option missing ${key}`);
    const button = document.querySelector(`[data-perspective-choice="${i}"]`);
    assert.ok(button); button.click();
    assert.equal(button.getAttribute('aria-pressed'),'true');
    assert.equal(document.querySelectorAll('[data-perspective-choice][aria-pressed="true"]').length,1);
    const feedback = document.querySelector('#perspective-result').textContent;
    for (const key of ['benefit','cost','uncertainty']) assert.ok(feedback.includes(option[key]), `${id}: missing ${key} feedback`);
  });
  for (const link of document.querySelectorAll('#perspective-scenario a[href^="#"]')) assert.ok(document.querySelector(link.getAttribute('href')), `${id}: broken source reference`);
  dom.window.close();
}
console.log(`通過：${industries.length} 個行業的商業模式、運作地圖、情境選擇及來源連結。`);
