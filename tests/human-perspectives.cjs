const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');
const industries = require('../data/industries.json');

const datePattern = /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/;
for (const {id} of industries) {
  const dir = id === 'chip' ? '.' : id;
  const html = fs.readFileSync(path.join(dir, 'development.html'), 'utf8');
  const dom = new JSDOM(html, {url:`https://example.org/chip-journey/${id === 'chip' ? '' : `${id}/`}development.html`, runScripts:'outside-only'});
  const {window} = dom;
  window.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}});
  const document = window.document;
  const scripts = [...document.querySelectorAll('script[src]')].map(el => path.normalize(path.join(dir, el.getAttribute('src').split('?')[0])).replaceAll('\\','/'));
  const dataIndex = scripts.indexOf('data/human-perspectives.js');
  const moduleIndex = scripts.indexOf('modules/industry-human-perspective.js');
  assert.ok(dataIndex >= 0 && moduleIndex > dataIndex, `${id}: human perspective scripts missing or unordered`);
  assert.ok(scripts.indexOf('modules/industry-advanced-angles.js') < dataIndex, `${id}: human data must follow advanced data`);
  for (const file of scripts) {
    assert.ok(fs.existsSync(file), `${id}: missing ${file}`);
    window.eval(fs.readFileSync(file, 'utf8'));
  }
  const data = window.IndustryHumanPerspectives[id];
  assert.ok(data, `${id}: missing human perspective data`);
  assert.equal(data.stakeholders.length, 4, `${id}: expected four stakeholders`);
  assert.equal(data.journeyLabels.length, 5, `${id}: expected five journey steps`);
  assert.equal(data.caseStudies.length, 4, `${id}: expected four case studies`);
  assert.equal(data.subjectLinks.length, 3, `${id}: expected three subject links`);
  data.subjectLinks.forEach(link => assert.ok(link.href.includes(`subjects.html?industry=${id}`), `${id}: broken subject link`));
  data.stakeholders.forEach((persona, personaIndex) => {
    assert.ok(persona.id && persona.title && persona.focus, `${id}: stakeholder ${personaIndex} missing identity`);
    assert.equal(persona.journey.length, 5, `${id}: stakeholder ${persona.id} missing five journey steps`);
    persona.journey.forEach(step => ['stage','question','experience','indicator'].forEach(field => assert.ok(step[field]?.trim(), `${id}: ${persona.id} journey missing ${field}`)));
  });
  data.caseStudies.forEach((item, index) => {
    for (const field of ['stakeholder','title','date','region','sourceType','description','lesson','limitation','sourceTitle','sourceUrl']) assert.ok(item[field]?.toString().trim(), `${id}: case ${index} missing ${field}`);
    assert.ok(datePattern.test(item.date), `${id}: case ${index} has invalid date`);
    assert.ok(/^https:\/\//.test(item.sourceUrl), `${id}: case ${index} source is not HTTPS`);
  });
  const section = document.querySelector('#human-perspective');
  assert.ok(section, `${id}: missing human perspective section`);
  assert.equal(section.querySelectorAll('[data-human-persona]').length, 4, `${id}: stakeholder controls not rendered`);
  assert.equal(section.querySelectorAll('[data-human-step]').length, 5, `${id}: journey controls not rendered`);
  assert.equal(section.querySelectorAll('.human-case-card').length, 4, `${id}: cases not rendered`);
  assert.equal(document.querySelectorAll('#industry-angles details').length, 7, `${id}: base angles changed`);
  assert.equal(document.querySelectorAll('#advanced-angles details').length, 8, `${id}: advanced angles changed`);
  assert.ok(document.querySelector('a[href="#human-perspective"]'), `${id}: missing nav link`);
  const panel = section.querySelector('#human-journey-panel');
  const initial = panel.textContent;
  section.querySelector('[data-human-persona="1"]').click();
  section.querySelector('[data-human-step="2"]').click();
  assert.notEqual(panel.textContent, initial, `${id}: journey panel did not update`);
  assert.equal(section.querySelector('[data-human-persona="1"]').getAttribute('aria-pressed'), 'true');
  assert.equal(section.querySelector('[data-human-step="2"]').getAttribute('aria-pressed'), 'true');
  const details = section.querySelector('.human-case-card');
  const before = details.open;
  details.querySelector('summary').click();
  assert.notEqual(details.open, before, `${id}: case disclosure did not toggle`);
  const decision = section.querySelector('[data-human-decision="0"]');
  decision.click();
  assert.equal(decision.getAttribute('aria-pressed'), 'true');
  assert.ok(section.querySelector('.human-decision-result:not([hidden])'), `${id}: decision result not shown`);
  dom.window.close();
}
console.log(`通過：${industries.length} 個行業的人物旅程、四類人物、四宗案例及鍵盤可操作互動。`);

