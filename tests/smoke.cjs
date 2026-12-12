const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');

const dom = new JSDOM(fs.readFileSync('chip.html', 'utf8'), { url: 'https://example.org/chip-journey/chip.html', runScripts: 'outside-only' });
const { window } = dom;
const { document } = window;
window.matchMedia = query => ({ matches: query.includes('max-width') || query.includes('prefers-reduced-motion'), addEventListener() {} });
for (const file of ['lessons.js', 'industry.js', 'industry-ui.js', 'quiz-ui.js', 'modules/theme.js', 'studio-shell.js', 'modules/chip-micro-lab.js', 'app.js']) window.eval(fs.readFileSync(file, 'utf8'));
const find = selector => document.querySelector(selector);
const click = selector => { const item = find(selector); assert.ok(item, `Missing ${selector}`); item.click(); return item; };
const labTab = find('.lab-tabs');
assert.equal(find('#micro-lab').dataset.mode, 'cut');
assert.equal(find('.studio-sidebar-body > .studio-nav').getAttribute('aria-label'), '本頁學習章節');
assert.equal(find('[role=tab][aria-selected=true]').textContent, '原理');
click('#tab-question');
assert.equal(find('#panel-question').hidden, false);
assert.equal(find('#panel-principle').hidden, true);
find('#tab-question').focus();
labTab.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
assert.equal(document.activeElement.id, 'tab-principle');
assert.equal(document.activeElement.getAttribute('aria-selected'), 'true');
click('#tab-question');
click('#step-quiz [data-answer="1"]');
assert.match(find('#step-quiz .quiz-feedback').textContent, /答對了/);
click('#action-button');
assert.match(find('[data-step="0"]').getAttribute('aria-label'), /已完成/);
assert.equal(find('#studio-hero-progress').textContent, '1 / 10');
assert.equal(find('#studio-hero-bar').value, 1);
assert.match(find('#studio-progress').textContent, /1 \/ 10/);
assert.ok(find('[data-step="0"] .step-done'));
assert.match(find('#step-quiz .quiz-feedback').textContent, /答對了/);
assert.equal(find('#tab-question').getAttribute('aria-selected'), 'true');
click('#next-step');
assert.equal(find('#step-title').textContent, '沉積薄膜');
click('#action-button');
assert.match(find('#progress-text').textContent, /2 \/ 10/);
for (let i = 2; i < 10; i++) {
  click(`[data-step="${i}"]`);
  assert.equal(find('#step-title').textContent, window.CHIP_LESSONS[i].title);
  if (i === 2) {
    assert.equal(find('#micro-lab').dataset.mode, 'alignment');
    const slider = find('#micro-lab input[type=range]');
    slider.value = '0';
    slider.dispatchEvent(new window.Event('input', { bubbles:true }));
    assert.equal(slider.getAttribute('aria-valuetext'), '對位偏移 0 格');
    click('#micro-lab [data-micro-action="coat"]');
    click('#micro-lab [data-micro-action="expose"]');
    assert.match(find('#progress-text').textContent, /2 \/ 10/);
    click('#micro-lab [data-micro-action="develop"]');
  }
  if (i === 9) {
    const toggle = find('#micro-lab input[type=checkbox]');
    toggle.checked = true;
    toggle.dispatchEvent(new window.Event('change', { bubbles:true }));
    assert.match(find('#micro-lab output').textContent, /已測試 0 \/ 50/);
    assert.match(find('#micro-lab').textContent, /假設/);
  }
  if (i === 8) assert.equal(find('#micro-lab').dataset.mode, 'package');
  if (i !== 2) click('#action-button');
  if (i === 9) assert.match(find('#micro-lab output').textContent, /29 \/ 50.*58%/);
  assert.match(find(`[data-step="${i}"]`).getAttribute('aria-label'), /已完成/);
}
assert.match(find('#progress-text').textContent, /10 \/ 10/);
assert.ok(find('.studio-nav a[href="#lab"]').classList.contains('is-complete'));
click('#studio-theme');
assert.equal(document.documentElement.dataset.theme, 'dark');
click('#studio-theme');
assert.equal(document.documentElement.dataset.theme, 'light');
click('#studio-menu');
assert.equal(find('#studio-menu').getAttribute('aria-expanded'), 'true');
document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
assert.equal(find('#studio-menu').getAttribute('aria-expanded'), 'false');
click('#studio-search');
assert.equal(document.activeElement.id, 'glossary-search');

assert.equal(document.querySelectorAll('.industry-card').length, 6);
click('[data-career-filter="軟件與數據"]');
assert.equal(find('[data-career-filter="軟件與數據"]').getAttribute('aria-pressed'), 'true');
assert.equal([...document.querySelectorAll('.industry-card')].filter(card => !card.hidden).length, 2);
assert.match(find('#industry-tools .career-list').textContent, /軟件工程師/);
assert.doesNotMatch(find('#industry-tools .career-list').textContent, /電路模組設計工程師/);
click('[data-career-filter="全部"]');
click('#industry-fabrication [data-related-step="2"]');
assert.equal(find('#step-title').textContent, '光刻：畫出圖案');
assert.equal(window.location.hash, '#lab');
const term = find('[data-term]');
assert.ok(term);
term.focus();
assert.equal(find('#term-popover').hidden, false);
document.dispatchEvent(new window.KeyboardEvent('keydown', { key:'Escape', bubbles:true }));
assert.equal(find('#term-popover').hidden, true);

const search = find('#glossary-search');
function searchFor(value) { search.value = value; search.dispatchEvent(new window.Event('input', { bubbles: true })); }
searchFor(' 光刻 ');
assert.ok([...document.querySelectorAll('#glossary-list summary')].some(el => el.textContent.includes('光刻')));
searchFor('not-a-term');
assert.match(find('#glossary-status').textContent, /找不到/);
searchFor('');
assert.equal(document.querySelectorAll('#glossary-list details').length, 12);

const quiz = find('#final-quiz');
assert.equal(quiz.querySelectorAll('fieldset').length, 1);
assert.equal(find('[data-quiz-action=next]').disabled, true);
const answers = window.CHIP_FINAL_QUIZ;
function choose(n) { const input = find(`input[name="final-quiz-answer"][value="${n}"]`); input.checked = true; input.dispatchEvent(new window.Event('change', { bubbles: true })); }
for (let i = 0; i < answers.length; i++) {
  choose(i === 0 ? (answers[i].answer + 1) % answers[i].options.length : answers[i].answer);
  assert.equal(find('[data-quiz-action=next]').disabled, false);
  click('[data-quiz-action=next]');
}
assert.match(find('#quiz-score').textContent, /5\s*\/\s*6/);
assert.match(find('#chip-outcome').textContent, /10 個工序完成/);
assert.equal(find('#chip-outcome [data-review-question]').dataset.reviewQuestion, '0');
click('[data-quiz-action=review]');
for (let i = 5; i > 0; i--) click('[data-quiz-action=back]');
choose(answers[0].answer);
for (let i = 0; i < 6; i++) click('[data-quiz-action=next]');
assert.match(find('#quiz-score').textContent, /6\s*\/\s*6/);
assert.equal(find('#chip-outcome [data-review-question]'), null);
assert.equal(find('.quiz-recommendation a').getAttribute('href'), 'solar/');
assert.match(find('.quiz-recommendation').textContent, /太陽能光伏/);
click('[data-quiz-action=restart]');
assert.equal(find('#chip-outcome'), null);
assert.equal(find('[data-quiz-action=next]').disabled, true);
assert.match(find('.quiz-progress-label').textContent, /0 \/ 6/);
console.log('通過：分頁與鍵盤、工序完成、產業篩選與跳轉、術語搜尋、逐題測驗與推薦。');
dom.window.close();
