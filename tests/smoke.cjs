const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const elements = new Map();
function element(id) {
  if (!elements.has(id)) elements.set(id, {
    id, textContent: '', innerHTML: '', disabled: false, dataset: {}, attributes: {},
    listeners: {}, classList: { toggle() {} },
    addEventListener(name, handler) { this.listeners[name] = handler; },
    setAttribute(name, value) { this.attributes[name] = value; }
  });
  return elements.get(id);
}
const document = { getElementById: element, listeners: {}, addEventListener(name, handler) { this.listeners[name] = handler; } };
const context = vm.createContext({ window: {}, document, location: { hash: '' }, console });
for (const file of ['lessons.js', 'industry.js', 'app.js']) vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
const lessons = context.window.CHIP_LESSONS;
assert.equal(lessons.length, 10);
assert.equal(context.window.CHIP_INDUSTRY.length, 6);
assert.equal(context.window.CHIP_FINAL_QUIZ.length, 6);
assert.equal(context.window.CHIP_GLOSSARY.length, 12);
assert.equal(element('step-title').textContent, lessons[0].title);
for (let i = 0; i < lessons.length; i++) {
  assert.equal(element('step-title').textContent, lessons[i].title);
  assert.match(element('process-visual').innerHTML, /<svg/);
  assert.equal(element('action-button').disabled, false);
  element('action-button').listeners.click();
  assert.equal(element('action-button').disabled, true);
  assert.match(element('action-result').textContent, /操作完成/);
  assert.match(element('progress-text').textContent, new RegExp(`${i + 1} / 10`));
  if (i < lessons.length - 1) element('next-step').listeners.click();
}
element('next-step').listeners.click();
assert.equal(context.location.hash, 'industry');
element('previous-step').listeners.click();
assert.equal(element('step-title').textContent, lessons[8].title);
assert.equal(element('action-button').disabled, true);
for (const q of [...lessons.map(item => item.quiz), ...context.window.CHIP_FINAL_QUIZ]) {
  assert.ok(q.options.length >= 2);
  assert.ok(q.answer >= 0 && q.answer < q.options.length);
  assert.ok(q.explanation);
}
for (let i = 0; i < context.window.CHIP_FINAL_QUIZ.length; i++) {
  const q = context.window.CHIP_FINAL_QUIZ[i];
  const feedback = { textContent: '', classList: { toggle() {} } };
  const container = { querySelectorAll: () => [button], querySelector: () => feedback };
  const button = { dataset: { quiz: 'final', question: String(i), answer: String(q.answer) }, classList: { toggle() {} }, setAttribute() {}, closest: selector => selector === '[data-quiz]' ? button : container };
  document.listeners.click({ target: button });
  assert.match(feedback.textContent, /答對了/);
}
assert.match(element('quiz-score').textContent, /答對 6 題/);
console.log('通過：10 個工序操作、進度與導覽、資料結構及 6 題綜合測驗。');
