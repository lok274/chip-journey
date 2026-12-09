const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');
const industries = require('../data/industries.json');

const keys = ['customerJourney','valueChainPower','geographyInfrastructure','talentOrg','standardsIp','lifecycle','capitalCycle','dataEthics'];
const datePattern = /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/;

for (const {id} of industries) {
  const dir = id === 'chip' ? '.' : id;
  const html = fs.readFileSync(path.join(dir, 'development.html'), 'utf8');
  const dom = new JSDOM(html, {url:`https://example.org/chip-journey/${id === 'chip' ? '' : `${id}/`}development.html`, runScripts:'outside-only'});
  const {window} = dom;
  window.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}});
  const document = window.document;
  const scripts = [...document.querySelectorAll('script[src]')].map(el => path.normalize(path.join(dir, el.getAttribute('src').split('?')[0])).replaceAll('\\','/'));
  const advancedIndex = scripts.indexOf('modules/industry-advanced-angles.js');
  assert.ok(advancedIndex > 0, `${id}: missing advanced renderer`);
  for (const file of ['data/subjects-tech.js','data/subjects-industry.js','data/subjects-services.js','data/subjects-extra.js','data/advanced-angle-data.js']) {
    assert.ok(scripts.indexOf(file) >= 0 && scripts.indexOf(file) < advancedIndex, `${id}: missing or unordered ${file}`);
  }
  assert.ok(scripts.indexOf('modules/industry-angles.js') < advancedIndex, `${id}: advanced renderer must follow base angles`);
  for (const file of scripts) {
    assert.ok(fs.existsSync(file), `${id}: missing ${file}`);
    window.eval(fs.readFileSync(file, 'utf8'));
  }
  const data = window.IndustryAdvancedAngles[id];
  assert.ok(data, `${id}: missing advanced angle data`);
  if (id === 'chip') {
    assert.match(data.standardsIp.caseStudy.sourceUrl, /^https:\/\/www\.semi\.org\//);
    assert.match(data.dataEthics.caseStudy.sourceUrl, /^https:\/\/www\.semiconductors\.org\//);
    assert.equal(data.standardsIp.caseStudy.contextOnly, false);
    assert.equal(data.dataEthics.caseStudy.contextOnly, false);
  }
  assert.deepEqual(Object.keys(data), keys, `${id}: expected exactly eight advanced angles`);
  const cards = [...document.querySelectorAll('#advanced-angles details')];
  assert.equal(cards.length, 8, `${id}: expected eight advanced cards`);
  assert.equal(document.querySelectorAll('#industry-angles details').length, 7, `${id}: base seven angles changed`);
  assert.ok(document.querySelector('a[href="#advanced-angles"]'), `${id}: missing advanced nav link`);
  keys.forEach((key, index) => {
    const item = data[key];
    assert.ok(item.title && item.description && item.question, `${id}: ${key} missing copy`);
    assert.ok(Array.isArray(item.metrics) && item.metrics.length >= 2 && item.metrics.length <= 4, `${id}: ${key} invalid metrics`);
    assert.equal(item.subjectLinks.length, 3, `${id}: ${key} should link three subjects`);
    item.subjectLinks.forEach(link => assert.ok(link.subject && link.href.includes(`subjects.html?industry=${id}`), `${id}: ${key} broken subject link`));
    for (const field of ['title','date','description','lesson','sourceTitle','sourceUrl']) assert.ok(item.caseStudy?.[field], `${id}: ${key} case missing ${field}`);
    assert.ok(datePattern.test(item.caseStudy.date), `${id}: ${key} invalid case date`);
    assert.ok(/^https:\/\//.test(item.caseStudy.sourceUrl), `${id}: ${key} source is not HTTPS`);
    assert.ok(item.decisionExercise?.prompt && item.decisionExercise.options.length >= 2, `${id}: ${key} missing decision exercise`);
    item.decisionExercise.options.forEach(option => ['label','benefit','cost','uncertainty'].forEach(field => assert.ok(option[field], `${id}: ${key} option missing ${field}`)));
    const card = cards[index];
    assert.ok(card.textContent.includes(item.description) && card.textContent.includes(item.question), `${id}: ${key} copy not rendered`);
    assert.equal(card.querySelectorAll('.advanced-angle-metrics li').length, item.metrics.length, `${id}: ${key} metrics not rendered`);
    assert.equal(card.querySelectorAll('.advanced-angle-subjects a').length, 3, `${id}: ${key} subject links not rendered`);
    assert.ok(card.querySelector('.angle-case a[href^="https://"]'), `${id}: ${key} source link not rendered`);
    assert.match(card.querySelector('.angle-case-label').textContent, item.caseStudy.contextOnly ? /真實背景事件/ : /本角度案例/);
    assert.equal(card.querySelectorAll('.advanced-angle-choice').length, 2, `${id}: ${key} choice buttons not rendered`);
  });
  const first = cards[0];
  const before = first.open;
  first.querySelector('summary').click();
  assert.notEqual(first.open, before, `${id}: native details did not toggle`);
  first.querySelector('.advanced-angle-choice').click();
  assert.equal(first.querySelector('.advanced-angle-choice').getAttribute('aria-pressed'), 'true', `${id}: choice state not announced`);
  const selectedResult = first.querySelector('.advanced-angle-result:not([hidden])');
  assert.ok(selectedResult, `${id}: choice result not shown`);
  assert.match(selectedResult.textContent, /可能好處|代價|仍不確定/);
  dom.window.close();
}
console.log(`通過：${industries.length} 個行業各有八個進階角度、案例來源、學科連結及取捨互動。`);
