const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const industries = require('../data/industries.json');
const keys = ['market','competition','technology','policy','risk','impact','metrics'];
for (const {id} of industries) {
  const dir = id === 'chip' ? '.' : id;
  const html = fs.readFileSync(path.join(dir,'development.html'),'utf8');
  const dom = new JSDOM(html, {url:`https://example.org/chip-journey/${id === 'chip' ? '' : `${id}/`}development.html`,runScripts:'outside-only'});
  const {window} = dom, {document} = window;
  window.matchMedia = () => ({matches:false,addEventListener(){}});
  const scripts = [...document.querySelectorAll('script[src]')].map(el => path.normalize(path.join(dir,el.getAttribute('src').split('?')[0])).replaceAll('\\','/'));
  const moduleIndex = scripts.indexOf('modules/industry-angles.js');
  for (const file of ['development-app.js','data/angles-tech.js','data/angles-industry.js','data/angles-services.js','data/angle-cases-tech.js','data/angle-cases-industry.js','data/angle-cases-services.js']) assert.ok(scripts.indexOf(file) >= 0 && scripts.indexOf(file) < moduleIndex, `${id}: missing or unordered ${file}`);
  for (const file of scripts) { assert.ok(fs.existsSync(file), `${id}: missing ${file}`); window.eval(fs.readFileSync(file,'utf8')); }
  const data = window.IndustryAngles[id];
  const detail = window.IndustryAngleDetails[id];
  assert.ok(data,`${id}: missing content`);
  assert.ok(detail,`${id}: missing expanded explanations and cases`);
  const cards = [...document.querySelectorAll('#industry-angles details')];
  assert.equal(cards.length,7,`${id}: expected seven angles`);
  assert.ok(document.querySelector('a[href="#industry-angles"]'),`${id}: missing link`);
  keys.forEach((key,i) => {
    const item = data[key];
    assert.ok(item?.description?.trim() && item.question?.trim(),`${id}: missing ${key} content`);
    const expanded = detail[key], example = expanded?.caseStudy;
    assert.ok(expanded?.explanation?.trim().length >= 20 && expanded.explanation !== item.description,`${id}: missing expanded ${key} explanation`);
    for (const field of ['title','date','description','lesson','sourceTitle','sourceUrl']) assert.ok(typeof example?.[field] === 'string' && example[field].trim(),`${id}: ${key} case missing ${field}`);
    assert.ok(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(example.date),`${id}: invalid ${key} case date`);
    assert.ok(/^https:\/\//.test(example.sourceUrl),`${id}: invalid ${key} case URL`);
    assert.ok(Array.isArray(item.sourceIndices) && item.sourceIndices.every(index => Number.isInteger(index) && window.INDUSTRY_DEVELOPMENT.sources[index]),`${id}: invalid ${key} background source`);
    assert.ok((item.extraSources || []).every(source => source.title?.trim() && /^https:\/\//.test(source.url)),`${id}: invalid ${key} external source`);
    assert.ok(cards[i].textContent.includes(item.description) && cards[i].textContent.includes(item.question),`${id}: ${key} not rendered`);
    assert.ok(cards[i].textContent.includes(expanded.explanation) && cards[i].textContent.includes(example.description) && cards[i].textContent.includes(example.lesson),`${id}: ${key} detail not rendered`);
    assert.ok([...cards[i].querySelectorAll('.angle-case a')].some(link => link.getAttribute('href') === example.sourceUrl),`${id}: ${key} missing case source`);
    const summary = cards[i].querySelector('summary');
    const wasOpen = cards[i].open; summary.click(); assert.notEqual(cards[i].open,wasOpen,`${id}: ${key} disclosure did not toggle`);
    for (const a of cards[i].querySelectorAll('a[href^="#"]')) assert.ok(document.querySelector(a.getAttribute('href')),`${id}: broken ${key} source link`);
  });
  dom.window.close();
}
console.log(`通過：${industries.length} 個行業的七個觀察角度、來源連結與展開操作。`);
