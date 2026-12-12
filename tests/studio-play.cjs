const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const industries = require('../data/industries.json');

function boot(id) {
  const base = id === 'chip' ? '.' : id;
  const html = fs.readFileSync(path.join(base, id === 'chip' ? 'chip.html' : 'index.html'), 'utf8');
  const dom = new JSDOM(html, { url:`https://example.org/chip-journey/${id === 'chip' ? 'chip.html' : `${id}/`}`, runScripts:'outside-only' });
  const { window } = dom;
  window.matchMedia = query => ({ matches:id === 'chip' && query.includes('prefers-reduced-motion'), addEventListener() {} });
  window.HTMLElement.prototype.scrollIntoView = function () {};
  const scripts = id === 'chip'
    ? ['modules/industry-progress.js','lessons.js','industry.js','industry-ui.js','quiz-ui.js','modules/theme.js','studio-shell.js','modules/chip-micro-lab.js','app.js','industry-nav.js','learning-path.js','studio-play.js']
    : ['modules/industry-progress.js',`${id}/data.js`,'quiz-ui.js','modules/theme.js','studio-shell.js','modules/sector-visuals.js','sector-app.js','industry-nav.js','learning-path.js','modules/sector-interactions.js','modules/sector-practice.js','studio-play.js'];
  for (const script of scripts) window.eval(fs.readFileSync(script, 'utf8'));
  return dom;
}

(async () => {
  const diagramVersion = 'hands-on-20261212';
  const challengeVersion = 'challenge-mode-20261212';
  for (const item of industries) {
    const html = fs.readFileSync(item.id === 'chip' ? 'chip.html' : `${item.id}/index.html`, 'utf8');
    assert.ok(html.includes(`studio-play.css?v=${diagramVersion}`), `${item.id}: visual stylesheet missing`);
    assert.ok(html.includes(`studio-play.js?v=${challengeVersion}`), `${item.id}: visual module missing`);
    assert.ok(html.includes(`modules/industry-challenge-lab.js?v=${challengeVersion}`));
    if (item.id !== 'chip') {
      for (const asset of ['sector-practice.css', 'sector-scenario-motion.css']) {
        assert.ok(html.includes(`${asset}?v=${diagramVersion}`), `${item.id}: missing ${asset}`);
      }
      for (const asset of ['modules/sector-interactions.js', 'modules/sector-practice.js']) {
        assert.ok(html.includes(`${asset}?v=${challengeVersion}`), `${item.id}: missing ${asset}`);
      }
      for (const asset of ['modules/sector-physical-motion.js','modules/sector-material-motion.js']) assert.ok(html.includes(`${asset}?v=operation-motion-20261212`));
    }
    if (item.id === 'solar') {
      assert.ok(html.includes(`modules/solar-assembly-practice.js?v=${challengeVersion}`));
      assert.ok(html.includes(`solar-assembly-practice.css?v=${diagramVersion}`));
    }
  }
  const chip = boot('chip');
  const { window } = chip;
  const doc = window.document;
  const $ = selector => doc.querySelector(selector);
  assert.ok($('#learning-path').compareDocumentPosition($('#top')) & window.Node.DOCUMENT_POSITION_FOLLOWING);
  assert.ok($('.mobile-subject-link'));
  assert.equal(doc.querySelectorAll('.exploded-layer').length, 4);
  const exploded = $('#exploded-range');
  exploded.value = '100'; exploded.dispatchEvent(new window.Event('input', { bubbles:true }));
  assert.equal(exploded.getAttribute('aria-valuetext'), '拆解 100%');
  const zoom = $('#zoom-range');
  zoom.value = '3'; zoom.dispatchEvent(new window.Event('input', { bubbles:true }));
  assert.match($('.zoom-caption').textContent, /製程節點名稱不等於元件尺寸/);
  assert.equal(doc.querySelectorAll('.zoom-hotspots button').length, 2);
  assert.equal(doc.querySelectorAll('.lab-disclosure').length, 3);
  assert.equal($('.lab-tabs').hidden, true);
  assert.equal($('#micro-lab').parentElement.className, 'visual-stage');
  assert.equal(doc.querySelectorAll('#industry-flow .flow-node').length, 6);
  assert.equal(doc.querySelectorAll('#glossary-list .flashcard-symbol').length, 12);
  assert.equal(doc.querySelectorAll('.visual-challenges [data-picture]').length, 3);
  $('.visual-challenges [data-picture="1"]').click();
  assert.match($('.picture-feedback').textContent, /答對/);
  $('.order-check').click();
  assert.match($('.order-feedback').textContent, /未排對/);
  $('.order-list [data-move="up"]').click();
  assert.match($('.order-feedback').textContent, /現在排第/);
  const cut = $('#micro-lab input[type=range]');
  cut.value = '95'; cut.dispatchEvent(new window.Event('input', { bubbles:true }));
  await Promise.resolve(); await Promise.resolve();
  assert.match($('#progress-text').textContent, /1 \/ 10/);
  assert.match($('#action-button').textContent, /下一關/);
  $('#action-button').click();
  await Promise.resolve(); await Promise.resolve();
  assert.match($('#step-label').textContent, /02/);
  const film = $('#micro-lab input[type=range]');
  film.value = '55'; film.dispatchEvent(new window.Event('input', { bubbles:true }));
  await Promise.resolve(); await Promise.resolve();
  assert.match($('#progress-text').textContent, /2 \/ 10/);
  $('#action-button').click();
  await Promise.resolve(); await Promise.resolve();
  assert.equal($('#micro-lab').dataset.mode, 'alignment');
  assert.equal($('#micro-lab').dataset.stage, 'uncoated');
  $('#micro-lab [data-micro-action="develop"]').click();
  assert.match($('#micro-lab output').textContent, /請先完成對準及曝光/);
  const align = $('#micro-lab input[type=range]');
  align.value = '0'; align.dispatchEvent(new window.Event('input', { bubbles:true }));
  assert.equal(align.getAttribute('aria-valuetext'), '對位偏移 0 格');
  assert.match($('#progress-text').textContent, /2 \/ 10/, '對準前須先塗光阻及曝光');
  $('#micro-lab [data-micro-action="coat"]').click();
  $('#micro-lab [data-micro-action="expose"]').click();
  assert.equal($('#micro-lab').dataset.stage, 'exposed');
  assert.match($('#progress-text').textContent, /2 \/ 10/, '曝光後仍須顯影');
  let lithographyCompletions = 0;
  $('#micro-lab').addEventListener('chip-micro-complete', () => lithographyCompletions++);
  $('#micro-lab [data-micro-action="develop"]').click();
  await Promise.resolve(); await Promise.resolve();
  assert.equal($('#micro-lab').dataset.stage, 'developed');
  assert.match($('#progress-text').textContent, /3 \/ 10/);
  $('#next-step').click();
  $('#previous-step').click();
  await Promise.resolve(); await Promise.resolve();
  assert.equal(lithographyCompletions, 1, '重看已完成工序不應再次觸發完成事件');
  const modes = ['etch','implant','layers','scan','dice','package','yield'];
  for (let i = 3; i < 10; i++) {
    $('#action-button').click();
    await Promise.resolve(); await Promise.resolve();
    assert.equal($('#micro-lab').dataset.mode, modes[i - 3]);
    if (i === 9) {
      const toggle = $('#micro-lab input[type=checkbox]');
      toggle.checked = true;
      toggle.dispatchEvent(new window.Event('change', { bubbles:true }));
    }
    const range = $('#micro-lab input[type=range]');
    range.value = i === 5 ? '8' : '100';
    range.dispatchEvent(new window.Event('input', { bubbles:true }));
    await Promise.resolve(); await Promise.resolve();
    assert.match($('#progress-text').textContent, new RegExp(`${i + 1} \\/ 10`));
  }
  assert.equal(window.ChipMicroLab.getYield(), 58);
  chip.window.close();

  for (const { id } of industries.filter(item => item.id !== 'chip')) {
    const dom = boot(id);
    const w = dom.window, d = w.document;
    const find = selector => d.querySelector(selector);
    assert.match(find('#lab .lab-heading').textContent, /親手移動/, `${id}: instructions match the controls`);
    assert.equal(d.querySelectorAll('.exploded-layer').length, 0, `${id}: unrelated steps are not object layers`);
    assert.equal(d.querySelectorAll('.sector-overview-option').length, 4, `${id}: four introductory steps`);
    assert.equal(find('#exploded-range'), null, `${id}: no object disassembly slider`);
    assert.match(find('.sector-overview .exploded-head').textContent, /入門步驟/);
    assert.equal(d.querySelectorAll('.concept-options button').length, 3, `${id}: concept explorer`);
    assert.equal(d.querySelectorAll('#industry-flow .flow-node').length, 6, `${id}: industry flow`);
    assert.equal(d.querySelectorAll('#glossary-list .flashcard-symbol').length, w.SECTOR_DATA.glossary.length, `${id}: glossary cards`);
    assert.equal(find('#micro-lab').dataset.mode, 'practice', `${id}: hands-on exercise`);
    assert.equal(find('#micro-lab input[type=range]'), null, `${id}: no misleading percentage slider`);
    assert.equal(find('#micro-lab .practice-stage').querySelectorAll('svg').length, 1, `${id}: only one diagram is visible`);
    assert.equal(find('#action-button').hidden, true, `${id}: no duplicate action button`);
    const graphic = find('.practice-stage');
    const before = graphic.querySelector('[data-scene]').innerHTML;
    assert.equal(find('#micro-lab').dataset.view, 'before', `${id}: starts before the operation`);
    find('[data-practice-demo]').click();
    assert.match(find('#progress-text').textContent, /0 \/ /, `${id}: demonstration does not record practice`);
    find('[data-practice-demo]').click();
    for (let i = 0; i < Number(find('#micro-lab').dataset.practiceTotal); i++) {
      const item = find('[data-practice-item]:not([hidden])');
      const target = find(`[data-practice-drop="${item.dataset.practiceGoal}"]:not([hidden])`);
      item.focus();
      item.click();
      target.click();
    }
    await Promise.resolve(); await Promise.resolve();
    assert.equal(d.activeElement, find('[data-practice-reset]'), `${id}: focused action after completion`);
    assert.notEqual(graphic.querySelector('[data-scene]').innerHTML, before, `${id}: main drawing changes`);
    assert.equal(find('#micro-lab').dataset.view, 'after', `${id}: displays result state`);
    assert.match(find('#progress-text').textContent, /1 \/ /, `${id}: direct interaction completion`);
    assert.equal(find('.sector-view-label').textContent, w.SECTOR_DATA.steps[0].visual.after, `${id}: result label visible`);
    find('[data-practice-reset]').click();
    assert.equal(find('#micro-lab').dataset.view, 'before', `${id}: can revisit starting state`);
    assert.match(find('#progress-text').textContent, /1 \/ /, `${id}: revisiting does not erase completion`);
    assert.equal(!!find('.order-challenge'), w.SECTOR_DATA.flowMode !== 'topics', `${id}: order only for sequences`);
    const scene = w.SectorInteractions.scenes[id];
    assert.ok(scene, `${id}: own scenario`);
    find(`#step-nav [data-step="${scene.at}"]`).click();
    await Promise.resolve(); await Promise.resolve();
    assert.equal(find('#micro-lab').dataset.mode, scene.mode, `${id}: matching interaction`);
    assert.match(find('#micro-lab .sector-sim-question').textContent, /./, `${id}: prompt`);
    if (scene.mode === 'assembly') find('#micro-lab').querySelectorAll('[data-sim-part]').forEach(button => button.click());
    else if (scene.mode === 'sequence') { find('[data-sim-move="1:1"]').click(); find('[data-sim-check]').click(); }
    else if (scene.mode === 'tune') { const range = find('.sector-sim-range-label input'); range.value = '2'; range.dispatchEvent(new w.Event('input', {bubbles:true})); find('[data-sim-apply]').click(); }
    else find('[data-sim-choice="1"]').click();
    await Promise.resolve(); await Promise.resolve();
    assert.match(find('#micro-lab .sector-sim-result').textContent, /。/, `${id}: explained result`);
    assert.match(find('#progress-text').textContent, /2 \/ /, `${id}: scenario records completion`);
    const outcome = find('#micro-lab .sector-sim-result').textContent;
    find('#step-nav [data-step="0"]').click();
    await Promise.resolve(); await Promise.resolve();
    find(`#step-nav [data-step="${scene.at}"]`).click();
    await Promise.resolve(); await Promise.resolve();
    assert.equal(find('#micro-lab .sector-sim-result').textContent, outcome, `${id}: revisit keeps scenario result`);
    find('[data-sim-reset]').click();
    assert.match(find('#progress-text').textContent, /2 \/ /, `${id}: retry keeps saved progress`);
    dom.window.close();
  }
  console.log('通過：37 個一致視覺入口、晶片與跨行業直接操作、圖像概念、產業鏈、術語及挑戰。');
})().catch(error => { console.error(error); process.exitCode = 1; });
