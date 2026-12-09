const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const catalogDoc = new JSDOM(fs.readFileSync('catalog.html', 'utf8')).window.document;
const ids = [...catalogDoc.querySelectorAll('.catalog-ready')].map(link => link.getAttribute('href')).filter(href => href !== 'chip.html').map(href => href.replace(/\/$/, ''));
assert.deepEqual(new Set(ids), new Set(require('../data/industries.json').filter(industry => industry.id !== 'chip').map(industry => industry.id)));
for (const id of ids) {
  const dom = new JSDOM(fs.readFileSync(path.join(id, 'index.html'), 'utf8'), {
    url: `https://example.org/chip-journey/${id}/`, runScripts: 'outside-only'
  });
  const { window } = dom;
  const { document } = window;
  for (const el of document.querySelectorAll('script[src], link[rel=stylesheet]')) {
    const ref = (el.getAttribute('src') || el.getAttribute('href')).split('?')[0];
    assert.ok(fs.existsSync(path.resolve(id, ref)), `${id}: missing asset ${ref}`);
  }
  assert.equal(document.querySelectorAll('.studio-modules a').length, ids.length + 2);
  window.matchMedia = () => ({ matches: false, addEventListener() {} });
  for (const file of [`${id}/data.js`, 'quiz-ui.js', 'modules/theme.js', 'studio-shell.js', 'modules/sector-visuals.js', 'sector-app.js', 'industry-nav.js']) window.eval(fs.readFileSync(file, 'utf8'));
  const data = window.SECTOR_DATA;
  const count = data.steps.length;
  assert.ok(count > 0, `${id}: no steps`);
  for (const question of [...data.steps.map(step => step.quiz), ...data.finalQuiz]) {
    assert.ok(typeof question.question === 'string' && question.question.trim(), `${id}: empty quiz question`);
    assert.ok(question.options.length >= 2 && question.options.every(option => typeof option === 'string' && option.trim()), `${id}: empty quiz option`);
    assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length, `${id}: invalid quiz answer`);
    assert.ok(typeof question.explanation === 'string' && question.explanation.trim(), `${id}: empty quiz explanation`);
  }
  assert.equal(window.CHIP_FINAL_QUIZ, undefined, `${id}: quiz data leaked into semiconductor global`);
  const find = selector => document.querySelector(selector);
  const click = selector => { const el = find(selector); assert.ok(el, `${id}: missing ${selector}`); el.click(); return el; };
  const group = find('.studio-group-toggle');
  const panel = document.getElementById(group.getAttribute('aria-controls'));
  const initial = panel.hidden;
  group.click();
  assert.equal(panel.hidden, !initial);
  assert.equal(group.getAttribute('aria-expanded'), String(initial));
  group.click();
  assert.equal(panel.hidden, initial);
  assert.equal(data.steps.length, count);
  assert.equal(find('#sector-name').textContent, data.name);
  assert.equal(document.querySelectorAll('.industry-card').length, 6);
  assert.equal(document.querySelectorAll('#glossary-list details').length, data.glossary.length);
  assert.equal(find('#studio-hero-bar').max, count);
  for (const category of (data.categories || ['全部', '研發設計', '工程製造', '軟件與數據']).slice(1)) {
    assert.ok(data.industries.some(item => item.careers.some(career => career.categories.includes(category))), `${id}: no careers in ${category}`);
  }
  if (data.flowMode === 'topics') assert.ok([...document.querySelectorAll('#flow b')].every(el => el.textContent === '·'));
  for (let i = 0; i < count; i++) {
    click(`[data-step="${i}"]`);
    assert.equal(find('#step-title').textContent, data.steps[i].title);
    assert.match(find('#process-visual').innerHTML, /<svg/);
    const beforeScene = find('#process-visual [data-scene]').innerHTML;
    assert.ok(data.steps[i].detail.length && data.steps[i].industry);
    assert.ok(data.steps[i].quiz.answer >= 0 && data.steps[i].quiz.answer < data.steps[i].quiz.options.length);
    click('#action-button');
    assert.notEqual(find('#process-visual [data-scene]').innerHTML, beforeScene, `${id}: visual for step ${i + 1} must change`);
    assert.match(find(`[data-step="${i}"]`).getAttribute('aria-label'), /已完成/);
  }
  assert.equal(find('#studio-hero-bar').value, count);
  assert.equal(find('#studio-hero-progress').textContent, `${count} / ${count}`);
  click('#tab-question');
  const answer = data.steps[count - 1].quiz.answer;
  const feedback = find('#step-quiz .quiz-feedback');
  click(`[data-mini-answer="${answer}"]`);
  assert.equal(find('#step-quiz .quiz-feedback'), feedback);
  assert.match(find('#step-quiz .quiz-feedback').textContent, /答對了/);
  const filterCategory = (data.categories || ['全部', '研發設計', '工程製造', '軟件與數據']).at(-1);
  click(`[data-career-filter="${filterCategory}"]`);
  assert.ok(document.querySelectorAll('.industry-card').length > 0);
  const link = find('[data-related-step]');
  const stepIndex = Number(link.dataset.relatedStep);
  link.click();
  assert.equal(find('#step-title').textContent, data.steps[stepIndex].title);
  assert.equal(window.location.hash, '#lab');
  const search = find('#glossary-search');
  search.value = 'no-match-123';
  search.dispatchEvent(new window.Event('input', { bubbles: true }));
  assert.match(find('#glossary-status').textContent, /找不到/);
  search.value = '';
  search.dispatchEvent(new window.Event('input', { bubbles: true }));
  assert.equal(document.querySelectorAll('#glossary-list details').length, data.glossary.length);
  assert.equal(find('[data-quiz-action=next]').disabled, true);
  click(`[data-quiz-jump="${data.finalQuiz.length - 1}"]`);
  const lastAnswer = data.finalQuiz.at(-1).answer;
  const lastInput = find(`input[name="final-quiz-answer"][value="${lastAnswer}"]`);
  lastInput.checked = true;
  lastInput.dispatchEvent(new window.Event('change', { bubbles: true }));
  assert.equal(find('[data-quiz-action=next]').textContent, '繼續未答題目');
  click('[data-quiz-action=next]');
  assert.equal(find('#quiz-score').textContent, '', `${id}: unanswered questions must not complete the quiz`);
  assert.match(find('.quiz-progress-top').textContent, /第 1 \/ /, `${id}: return to first unanswered question`);
  data.finalQuiz.forEach(question => {
    const input = find(`input[name="final-quiz-answer"][value="${question.answer}"]`);
    assert.ok(input);
    input.checked = true;
    input.dispatchEvent(new window.Event('change', { bubbles: true }));
    click('[data-quiz-action=next]');
  });
  assert.match(find('#quiz-score').textContent, /6\s*\/\s*6/);
  assert.equal(find('.quiz-recommendation a').getAttribute('href'), data.next.href);
  assert.ok(data.sources.every(source => source.url.startsWith('https://')));
  assert.ok(data.industries.every(item => item.steps.every(i => Number.isInteger(i) && i >= 0 && i < count)));
  const target = path.resolve(id, data.next.href);
  assert.ok(fs.existsSync(target.endsWith('.html') ? target : path.join(target, 'index.html')));
  dom.window.close();
}
const catalogDom = new JSDOM(fs.readFileSync('catalog.html', 'utf8'), { url: 'https://example.org/chip-journey/catalog.html', runScripts: 'outside-only' });
catalogDom.window.localStorage.setItem('chip-journey-theme', 'dark');
catalogDom.window.eval(fs.readFileSync('modules/theme.js', 'utf8'));
catalogDom.window.eval(fs.readFileSync('catalog-theme.js', 'utf8'));
const catalog = catalogDom.window.document;
assert.equal(catalog.documentElement.dataset.theme, 'dark');
catalog.querySelector('#catalog-theme').click();
assert.equal(catalog.documentElement.dataset.theme, 'light');
const topicLinks = new Set([...catalog.querySelectorAll('.catalog-topics a')].map(link => link.getAttribute('href')));
for (const industry of require('../data/industries.json')) {
  assert.ok(topicLinks.has(industry.entry || industry.path), `${industry.id}: missing from the exploration categories`);
}
assert.equal(catalog.querySelectorAll('.catalog-ready').length, ids.length + 1);
for (const link of catalog.querySelectorAll('.catalog-ready')) {
  const target = link.getAttribute('href');
  assert.ok(fs.existsSync(target.endsWith('.html') ? target : path.resolve(target, 'index.html')), `Missing catalog target ${target}`);
}
catalogDom.window.close();
console.log(`通過：${ids.length} 個行業的步驟、圖解、進度、篩選、術語、測驗、導覽和跨行業連結。`);
