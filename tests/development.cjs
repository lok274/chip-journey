const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const ids = require('../data/industries.json').map(industry => industry.id);
const built = ids.filter(id => fs.existsSync(id === 'chip' ? 'development.html' : `${id}/development.html`));
assert.equal(built.length, ids.length, 'Some industry development pages are missing');
for (const id of built) {
  const dir = id === 'chip' ? '.' : id;
  const dataFile = id === 'chip' ? 'chip-development.js' : `${id}/development.js`;
  const dom = new JSDOM(fs.readFileSync(path.join(dir,'development.html'),'utf8'), { url:`https://example.org/chip-journey/${id === 'chip' ? '' : `${id}/`}development.html`,runScripts:'outside-only' });
  const { window } = dom;
  const { document } = window;
  for (const el of document.querySelectorAll('script[src],link[rel=stylesheet]')) {
    const ref = (el.getAttribute('src') || el.getAttribute('href')).split('?')[0];
    assert.ok(fs.existsSync(path.resolve(dir,ref)), `${id}: missing ${ref}`);
  }
  window.matchMedia = () => ({matches:false,addEventListener(){}});
  for (const file of [dataFile,'modules/theme.js','catalog-theme.js',`company-data/${id}.js`,'modules/development-render.js','modules/reading-map.js','development-app.js']) window.eval(fs.readFileSync(file,'utf8'));
  document.dispatchEvent(new window.Event('DOMContentLoaded'));
  const data = window.INDUSTRY_DEVELOPMENT;
  for (const question of data.quiz) {
    assert.ok(typeof question.question === 'string' && question.question.trim(), `${id}: empty development question`);
    assert.ok(question.options.length >= 2 && question.options.every(option => typeof option === 'string' && option.trim()), `${id}: empty development option`);
  }
  const find = selector => { const el=document.querySelector(selector); assert.ok(el, `${id}: missing ${selector}`); return el; };
  assert.equal(data.id,id);
  assert.ok(data.milestones.length >= 4 && data.ecosystem.participants.length >= 4 && data.challenges.length >= 2 && data.scenarios.length >= 2 && data.careers.length >= 3 && data.quiz.length >= 3 && data.sources.length >= 3,`${id}: incomplete content`);
  assert.ok(data.milestones.every(m => Number.isInteger(m.source) && data.sources[m.source] && m.period && m.title && m.description),`${id}: invalid milestone source`);
  assert.ok(data.sources.every(s => s.url.startsWith('https://') && /^\d{4}-\d{2}-\d{2}$/.test(s.accessed)),`${id}: invalid source`);
  for (const match of JSON.stringify(data).matchAll(/〔來源\s*(\d+(?:\s*[、,，]\s*\d+)*)〕/g)) for (const number of match[1].split(/[、,，]/)) assert.ok(Number(number) >= 1 && Number(number) <= data.sources.length,`${id}: invalid reference`);
  for (const link of document.querySelectorAll('.dev-source-ref[href^="#"]')) assert.ok(document.querySelector(link.getAttribute('href')), `${id}: broken source link`);
  assert.ok(fs.readFileSync(path.join(dir,id === 'chip' ? 'chip.html' : 'index.html'),'utf8').includes('href="development.html?v=companies-20261203"'));
  const companies = window.INDUSTRY_COMPANIES;
  assert.equal(companies.id,id);
  assert.equal(companies.companies.length,3,`${id}: expected three companies`);
  assert.equal(document.querySelectorAll('#dev-companies .company-card').length,3);
  assert.ok(document.querySelector('a[href="#dev-companies"]'));
  assert.ok(document.querySelector('a[href="deep.html?v=deep-20261203"]'), `${id}: missing deep learning link`);
  assert.equal(find('#reading-map').hidden, false, `${id}: reading map should be the landing view`);
  assert.equal(find('#dev-history').hidden, true, `${id}: chapters should only appear on demand`);
  find('#reading-map a[href="#dev-history"]').click();
  assert.equal(find('#dev-history').hidden, false);
  assert.equal(find('#dev-companies').hidden, true);
  find('#dev-milestone-detail a[href^="#dev-source-"]').click();
  assert.equal(find('#dev-sources').hidden, false, `${id}: an inline citation should reveal its sources chapter`);
  assert.equal(find('#dev-history').hidden, true);
  for (const c of companies.companies) {
    assert.ok(c.name && c.role && c.recent && c.sourceTitle && /^https:\/\//.test(c.sourceUrl),`${id}: incomplete company`);
    for (const key of ['date','accessed']) assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(c[key]) && !Number.isNaN(Date.parse(c[key])) && new Date(c[key]).toISOString().slice(0,10) === c[key],`${id}: invalid ${key}`);
    assert.ok(c.date <= c.accessed,`${id}: future announcement`);
  }
  find('[data-milestone="1"]').click();
  assert.equal(find('[data-milestone="1"]').getAttribute('aria-pressed'),'true');
  assert.match(find('#dev-milestone-detail').textContent,new RegExp(data.milestones[1].title.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
  for (let i=0;i<data.scenarios.length;i++) {
    find(`[data-scenario="${i}"][data-choice="A"]`).click();
    assert.equal(find(`#dev-impact-${i}`).textContent,data.scenarios[i].impactA);
    find(`[data-scenario="${i}"][data-choice="B"]`).click();
    assert.equal(find(`#dev-impact-${i}`).textContent,data.scenarios[i].impactB);
  }
  const form=find('#dev-quiz-form');
  form.dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));
  assert.match(find('#dev-score').textContent,/請先回答/);
  data.quiz.forEach((q,i) => {
    assert.ok(q.answer>=0 && q.answer<q.options.length && q.explanation,`${id}: bad answer`);
    const input=find(`input[name="dev-question-${i}"][value="${q.answer}"]`);
    input.checked=true; input.dispatchEvent(new window.Event('change',{bubbles:true}));
    assert.match(find(`#dev-feedback-${i}`).textContent,/答對了/);
  });
  form.dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));
  assert.match(find('#dev-score').textContent,new RegExp(`${data.quiz.length} / ${data.quiz.length}`));
  find('#catalog-theme').click();
  assert.equal(document.documentElement.dataset.theme,'dark');
  dom.window.close();
}
console.log(`通過：${built.length} 個發展專題的來源、時間軸、情境比較、測驗及深色模式。`);
