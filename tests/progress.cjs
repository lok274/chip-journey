const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');

const read = file => fs.readFileSync(file, 'utf8');
const key = 'chip-journey-level-progress-v1';
const make = (html = '<!doctype html><html><body></body></html>', path = '') => new JSDOM(html, { url:`https://example.org/chip-journey/${path}`, runScripts:'outside-only' });
const evaluate = (window, files) => files.forEach(file => window.eval(read(file)));
const choose = (window, selector) => {
  const input = window.document.querySelector(selector);
  assert.ok(input, `missing ${selector}`);
  input.checked = true;
  input.dispatchEvent(new window.Event('change', { bubbles:true }));
};
const submit = (window, selector) => window.document.querySelector(selector).dispatchEvent(new window.Event('submit', { bubbles:true, cancelable:true }));

{
  const dom = make();
  const { window } = dom;
  window.localStorage.setItem('chip-journey-theme', 'dark');
  window.localStorage.setItem(key, '{invalid JSON');
  evaluate(window, ['modules/industry-progress.js']);
  const progress = window.IndustryProgress;
  assert.equal(progress.isPersistent(), true);
  assert.equal(progress.get('chip').basic, false);
  let changes = 0;
  window.document.addEventListener('industry-progress-change', () => changes++);
  assert.equal(progress.markComplete('chip', 'basic'), true);
  progress.markComplete('solar', 'advanced');
  progress.markComplete('chip', 'intermediate');
  assert.equal(progress.get('chip').basic, true);
  assert.equal(progress.get('chip').intermediate, true);
  assert.equal(progress.get('chip').advanced, false);
  assert.equal(progress.get('solar').advanced, true);
  assert.equal(changes, 3);
  const saved = JSON.parse(window.localStorage.getItem(key));
  assert.deepEqual(saved, { version:1, industries:{ chip:{ basic:true, intermediate:true }, solar:{ advanced:true } } });
  assert.equal(window.localStorage.getItem('chip-journey-theme'), 'dark');
  const other = make();
  other.window.localStorage.setItem(key, JSON.stringify(saved));
  evaluate(other.window, ['modules/industry-progress.js']);
  assert.equal(other.window.IndustryProgress.get('chip').basic, true);
  assert.equal(other.window.IndustryProgress.get('solar').advanced, true);
  window.dispatchEvent(new window.StorageEvent('storage', { key, newValue:JSON.stringify({version:1, industries:{finance:{basic:true}}}) }));
  assert.equal(progress.get('finance').basic, true);
  assert.equal(progress.get('chip').basic, false);
  assert.equal(progress.clear(), true);
  assert.equal(window.localStorage.getItem(key), null);
  assert.equal(window.localStorage.getItem('chip-journey-theme'), 'dark');
  other.window.close();
  window.close();
}

{
  const dom = make();
  const { window } = dom;
  Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });
  evaluate(window, ['modules/industry-progress.js']);
  assert.equal(window.IndustryProgress.isPersistent(), false);
  assert.equal(window.IndustryProgress.markComplete('chip', 'basic'), false);
  assert.equal(window.IndustryProgress.get('chip').basic, true);
  assert.equal(window.IndustryProgress.clear(), false);
  assert.equal(window.IndustryProgress.get('chip').basic, false);
  window.close();
}

{
  const dom = make();
  const { window } = dom;
  window.Storage.prototype.setItem = function() { throw new Error('quota'); };
  evaluate(window, ['modules/industry-progress.js']);
  assert.equal(window.IndustryProgress.isPersistent(), true);
  assert.equal(window.IndustryProgress.markComplete('chip', 'basic'), false);
  assert.equal(window.IndustryProgress.get('chip').basic, true);
  assert.equal(window.IndustryProgress.isPersistent(), false);
  window.close();
}

for (const id of ['chip', 'solar']) {
  const directory = id === 'chip' ? '' : `${id}/`;
  const dom = make(read(id === 'chip' ? 'chip.html' : `${directory}index.html`), id === 'chip' ? 'chip.html' : directory);
  const { window } = dom;
  window.matchMedia = () => ({matches:false,addEventListener(){}});
  const files = id === 'chip'
    ? ['lessons.js', 'industry.js', 'industry-ui.js', 'quiz-ui.js', 'modules/theme.js', 'studio-shell.js', 'modules/industry-progress.js', 'app.js']
    : ['solar/data.js', 'quiz-ui.js', 'modules/theme.js', 'studio-shell.js', 'modules/sector-visuals.js', 'modules/industry-progress.js', 'sector-app.js'];
  evaluate(window, files);
  const questions = id === 'chip' ? window.CHIP_FINAL_QUIZ : window.SECTOR_DATA.finalQuiz;
  assert.equal(window.IndustryProgress.get(id).basic, false);
  for (const question of questions) {
    choose(window, `input[name="final-quiz-answer"][value="${(question.answer + 1) % question.options.length}"]`);
    window.document.querySelector('[data-quiz-action=next]').click();
  }
  assert.match(window.document.querySelector('#quiz-score').textContent, new RegExp(`0\\s*/\\s*${questions.length}`));
  assert.equal(window.IndustryProgress.get(id).basic, true);
  window.document.querySelector('[data-quiz-action=restart]').click();
  assert.equal(window.IndustryProgress.get(id).basic, true);
  window.close();
}

for (const [page, level] of [['development.html', 'intermediate'], ['deep.html', 'advanced']]) {
  const dom = make(read(`solar/${page}`), `solar/${page}`);
  const { window } = dom;
  window.matchMedia = () => ({matches:false,addEventListener(){}});
  const files = page === 'deep.html'
    ? ['deep-data/solar.js', 'modules/theme.js', 'catalog-theme.js', 'modules/industry-progress.js', 'deep-app.js']
    : ['solar/development.js', 'company-data/solar.js', 'modules/theme.js', 'catalog-theme.js', 'modules/development-render.js', 'modules/industry-progress.js', 'development-app.js'];
  evaluate(window, files);
  const data = page === 'deep.html' ? window.INDUSTRY_DEEP_DIVE : window.INDUSTRY_DEVELOPMENT;
  const prefix = page === 'deep.html' ? 'deep-q' : 'dev-question-';
  const form = page === 'deep.html' ? '#deep-quiz-form' : '#dev-quiz-form';
  submit(window, form);
  assert.equal(window.IndustryProgress.get('solar')[level], false);
  data.quiz.forEach((q, i) => choose(window, `input[name="${prefix}${i}"][value="${(q.answer + 1) % q.options.length}"]`));
  assert.equal(window.IndustryProgress.get('solar')[level], false);
  submit(window, form);
  assert.equal(window.IndustryProgress.get('solar')[level], true);
  assert.match(window.document.querySelector(page === 'deep.html' ? '#deep-score' : '#dev-score').textContent, new RegExp(`0\\s*/\\s*${data.quiz.length}`));
  window.close();
}
console.log('通過：分層進度儲存、清除、儲存受限及三層測驗完成條件。');
