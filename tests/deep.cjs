const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');
const manifest = require('../data/industries.json');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const nonempty = value => typeof value === 'string' && value.trim().length > 0;

for (const item of manifest) {
  const directory = item.id === 'chip' ? '' : item.id;
  const source = `deep-data/${item.id}.js`;
  const context = { window: {} };
  vm.runInNewContext(read(source), context, { filename:source, timeout:1000 });
  const data = context.window.INDUSTRY_DEEP_DIVE;
  assert.equal(data.id, item.id, `${item.id}: wrong data`);
  assert.ok(nonempty(data.title) && nonempty(data.intro), `${item.id}: missing introduction`);
  assert.ok(Array.isArray(data.sources) && data.sources.length >= 3, `${item.id}: too few sources`);
  for (const source of data.sources) {
    assert.ok(nonempty(source.title) && /^https:\/\//.test(source.url) && /^\d{4}-\d{2}-\d{2}$/.test(source.accessed), `${item.id}: invalid source`);
  }
  assert.equal(data.sections.length, 4, `${item.id}: expected four sections`);
  for (const section of data.sections) {
    assert.ok(nonempty(section.title) && nonempty(section.objective), `${item.id}: missing section heading or goal`);
    assert.ok(section.paragraphs.length >= 2 && section.paragraphs.every(p => nonempty(p) && p.trim().length >= 30), `${item.id}: insufficient explanation`);
    assert.ok(section.sourceIndices.length && section.sourceIndices.every(n => Number.isInteger(n) && n >= 0 && n < data.sources.length), `${item.id}: invalid section references`);
  }
  assert.ok(['flow','comparison','roles'].includes(data.diagram.kind) && nonempty(data.diagram.title) && nonempty(data.diagram.caption) && data.diagram.nodes.length >= 3 && data.diagram.nodes.every(nonempty), `${item.id}: invalid diagram`);
  assert.ok(nonempty(data.realCase.title) && nonempty(data.realCase.date) && nonempty(data.realCase.description) && Number.isInteger(data.realCase.sourceIndex) && data.sources[data.realCase.sourceIndex], `${item.id}: invalid case`);
  assert.ok(nonempty(data.scenario.title) && nonempty(data.scenario.prompt) && data.scenario.options.length >= 2 && data.scenario.options.every(option => nonempty(option.label) && nonempty(option.impact)), `${item.id}: invalid scenario`);
  assert.equal(data.quiz.length, 5, `${item.id}: expected five questions`);
  assert.equal(new Set(data.quiz.map(q => q.question)).size, 5, `${item.id}: repeated questions`);
  for (const q of data.quiz) {
    assert.ok(nonempty(q.question) && q.options.length >= 3 && q.options.every(nonempty) && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length && nonempty(q.explanation) && q.explanation.trim() !== q.options[q.answer].trim(), `${item.id}: invalid question or explanation`);
  }

  const html = read(path.join(directory, 'deep.html'));
  const dom = new JSDOM(html, { url:`https://example.org/chip-journey/${directory ? `${directory}/` : ''}deep.html`, runScripts:'outside-only' });
  const { window } = dom;
  const { document } = window;
  for (const el of document.querySelectorAll('script[src],link[rel=stylesheet]')) {
    const ref = (el.getAttribute('src') || el.getAttribute('href')).split('?')[0];
    assert.ok(fs.existsSync(path.resolve(root, directory, ref)), `${item.id}: missing asset ${ref}`);
  }
  assert.ok(read(path.join(directory, item.id === 'chip' ? 'chip.html' : 'index.html')).includes('href="deep.html?v=deep-20261203"'), `${item.id}: no entry link`);
  window.matchMedia = () => ({matches:false,addEventListener(){}});
  for (const file of [source, 'modules/theme.js', 'catalog-theme.js', 'modules/reading-map.js', 'modules/deep-diagram-art.js', 'deep-app.js']) window.eval(read(file));
  document.dispatchEvent(new window.Event('DOMContentLoaded'));
  assert.equal(document.querySelectorAll('.deep-section').length, 4);
  assert.equal(document.querySelectorAll('.deep-nodes li').length, data.diagram.nodes.length);
  const drawings = [...document.querySelectorAll('.deep-nodes .deep-node-art[aria-hidden="true"]')];
  assert.equal(drawings.length, data.diagram.nodes.length, `${item.id}: each object or stage has an illustration`);
  assert.equal(new Set(drawings.map(drawing => drawing.innerHTML)).size, drawings.length, `${item.id}: drawings distinguish nodes`);
  assert.deepEqual([...document.querySelectorAll('.deep-node-label')].map(label => label.textContent), [...data.diagram.nodes]);
  assert.equal(document.querySelector('.deep-nodes').tagName, data.diagram.kind === 'flow' ? 'OL' : 'UL');
  assert.equal(document.querySelectorAll('.dev-source-list li').length, data.sources.length);
  assert.ok(document.querySelector('#reading-map #deep-diagram'), `${item.id}: overview contains the industry diagram`);
  assert.equal(document.querySelector('#deep-section-1').hidden, true, `${item.id}: prose chapter hidden on arrival`);
  document.querySelector('#reading-map a[href="#deep-section-1"]').click();
  assert.equal(document.querySelector('#reading-map').hidden, true);
  assert.equal(document.querySelector('#deep-section-1').hidden, false);
  assert.equal(document.querySelector('#deep-section-2').hidden, true);
  document.querySelector('#deep-section-1 .deep-refs a').click();
  assert.equal(document.querySelector('#deep-sources').hidden, false, `${item.id}: reference opens the correct panel`);
  assert.equal(document.querySelector('#deep-section-1').hidden, true);
  for (const ref of document.querySelectorAll('.deep-refs a, #deep-case .dev-source-ref')) assert.ok(document.querySelector(ref.getAttribute('href')), `${item.id}: broken citation`);
  document.querySelector('[data-deep-choice="0"]').click();
  assert.equal(document.querySelector('#deep-impact').textContent, data.scenario.options[0].impact);
  document.querySelector('[data-deep-choice="1"]').click();
  assert.equal(document.querySelector('#deep-impact').textContent, data.scenario.options[1].impact);
  const form = document.querySelector('#deep-quiz-form');
  form.dispatchEvent(new window.Event('submit', { bubbles:true, cancelable:true }));
  assert.match(document.querySelector('#deep-score').textContent, /請先回答/);
  data.quiz.forEach((question, i) => {
    const wrong = (question.answer + 1) % question.options.length;
    let input = document.querySelector(`#deep-q${i}-${wrong}`);
    input.checked = true;
    input.dispatchEvent(new window.Event('change', { bubbles:true }));
    assert.match(document.querySelector(`#deep-feedback-${i}`).textContent, /再想想/);
    input = document.querySelector(`#deep-q${i}-${question.answer}`);
    input.checked = true;
    input.dispatchEvent(new window.Event('change', { bubbles:true }));
    assert.match(document.querySelector(`#deep-feedback-${i}`).textContent, /答對了/);
  });
  form.dispatchEvent(new window.Event('submit', { bubbles:true, cancelable:true }));
  assert.match(document.querySelector('#deep-score').textContent, /5\s*\/\s*5/);
  document.querySelector('#catalog-theme').click();
  assert.equal(document.documentElement.dataset.theme, 'dark');
  dom.window.close();
}
console.log(`通過：${manifest.length} 個深入教材的圖像、資料、連結、情境、答題及主題切換。`);
