(() => {
  const data = window.SECTOR_DATA;
  document.documentElement.dataset.sector = data.id;
  const $ = id => document.getElementById(id);
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const completed = new Set();
  const miniAnswers = new Map();
  let current = 0;
  const glossaryMarkup = text => {
    const items = [...data.glossary].sort((a, b) => b.term.length - a.term.length);
    const pattern = new RegExp(items.map(item => esc(item.term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
    return esc(text).replace(pattern, match => `<button type="button" class="term-help" data-term="${esc(match)}">${esc(match)}</button>`);
  };
  const categories = data.categories || ['全部', '研發設計', '工程製造', '軟件與數據'];
  let category = '全部';

  function miniQuestion(step, index) {
    const q = step.quiz;
    const selected = miniAnswers.get(index);
    const feedback = selected === undefined ? '' : `${selected === q.answer ? '答對了！' : '再想想。'} ${q.explanation}`;
    return `<div class="quiz-question"><p>${esc(q.question)}</p><div class="quiz-options" role="group" aria-label="${esc(q.question)}">${q.options.map((option, i) => `<button type="button" class="quiz-option${selected === i ? ' selected' : ''}" data-mini-answer="${i}" aria-pressed="${selected === i}">${esc(option)}</button>`).join('')}</div><p class="quiz-feedback" aria-live="polite">${esc(feedback)}</p></div>`;
  }
  function renderStep() {
    const step = data.steps[current], done = completed.has(current);
    $('step-count').textContent = `${data.steps.length} 個步驟`;
    $('step-nav').innerHTML = data.steps.map((item, i) => `<button type="button" data-step="${i}" class="${i === current ? 'active' : ''}" aria-label="第 ${i + 1} 步：${esc(item.title)}，${completed.has(i) ? '已完成' : '未完成'}" ${i === current ? 'aria-current="step"' : ''}><span class="step-num">${String(i + 1).padStart(2, '0')}</span><span class="step-name">${esc(item.title)}</span>${completed.has(i) ? '<span class="step-done" aria-hidden="true">✓</span>' : ''}</button>`).join('');
    const nav = $('step-nav');
    if (nav.scrollWidth > nav.clientWidth) {
      const selected = nav.querySelector('[aria-current="step"]');
      const box = nav.getBoundingClientRect(), target = selected.getBoundingClientRect();
      if (target.left < box.left) nav.scrollBy({ left: target.left - box.left });
      else if (target.right > box.right) nav.scrollBy({ left: target.right - box.right });
    }
    $('step-label').textContent = `STEP ${String(current + 1).padStart(2, '0')} / ${String(data.steps.length).padStart(2, '0')}`;
    $('step-title').textContent = step.title;
    $('step-subtitle').textContent = step.subtitle;
    $('step-summary').innerHTML = glossaryMarkup(step.summary);
    $('step-details').innerHTML = `<ul>${step.detail.map(item => `<li>${glossaryMarkup(item)}</li>`).join('')}</ul>`;
    $('step-industry').textContent = step.industry;
    $('step-quiz').innerHTML = miniQuestion(step, current);
    $('process-visual').innerHTML = window.SectorVisuals.picture(step, done);
    $('step-metrics').innerHTML = [['步驟目標', step.subtitle], ['對應產業', step.industry.split('；')[0]], ['目前狀態', done ? '已完成' : '待操作']].map(([label, value]) => `<div class="step-metric"><small>${label}</small><strong>${esc(value)}</strong></div>`).join('');
    $('process-visual').setAttribute('aria-label', `${step.title}：${done ? step.visual.after : step.visual.before}。${step.summary}`);
    $('visual-caption').textContent = done ? step.visual.after : '按操作按鈕，觀察示意變化';
    $('action-button').textContent = done ? '✓ 已完成操作' : step.action;
    $('action-button').disabled = done;
    $('action-result').textContent = done ? completionFeedback(current, data.steps.length) : '';
    const quickNext = $('quick-next');
    quickNext.hidden = !done;
    quickNext.textContent = current === data.steps.length - 1 ? '探索產業地圖 →' : `下一步：${String(current + 2).padStart(2, '0')} ${data.steps[current + 1].title} →`;
    $('previous-step').disabled = current === 0;
    $('next-step').textContent = current === data.steps.length - 1 ? '探索產業地圖' : '下一個步驟';
    $('progress-text').textContent = `已操作 ${completed.size} / ${data.steps.length} 步`;
    window.dispatchEvent(new window.CustomEvent('chip-progress', { detail: { completed: completed.size, total: data.steps.length } }));
  }

  function completionFeedback(index, total) {
    return index === total - 1
      ? '完成：已完成全部步驟，可到產業地圖延伸探索。'
      : '完成：示意圖已更新，按「下一個步驟」繼續。';
  }
  function renderFilter() {
    $('career-filters').innerHTML = `<div class="career-filter-heading">探索相關職業</div><div class="career-filter-buttons" role="group" aria-label="職業分類篩選">${categories.map(value => `<button type="button" data-career-filter="${value}" aria-pressed="${value === category}">${value}</button>`).join('')}</div><p class="career-filter-status" role="status"></p>`;
    const matches = data.industries.map((item, index) => ({ item, index, careers: category === '全部' ? item.careers : item.careers.filter(career => career.categories.includes(category)) })).filter(entry => entry.careers.length);
    $('industry-grid').innerHTML = matches.map(({ item, index, careers }) => `<article class="industry-card"><span class="industry-number">${String(index + 1).padStart(2, '0')} / INDUSTRY</span><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><div class="career">相關職業：${careers.map(c => esc(c.name)).join('、')}</div><div class="related-steps"><span class="coverage-label">涵蓋工序（01–${String(data.steps.length).padStart(2, '0')}）</span><div class="coverage-grid" role="group" aria-label="${esc(item.title)} 涵蓋工序">${data.steps.map((step, stepIndex) => `<button class="coverage-cell${item.steps.includes(stepIndex) ? ' is-covered' : ''}" type="button" data-related-step="${stepIndex}" aria-label="前往工序 ${String(stepIndex + 1).padStart(2, '0')}：${esc(step.title)}" title="${esc(step.title)}">${String(stepIndex + 1).padStart(2, '0')}</button>`).join('')}</div></div></article>`).join('');
    const visibleSteps = matches.flatMap(({ item }) => item.steps);
    const range = visibleSteps.length ? `，涵蓋實驗室第 ${String(Math.min(...visibleSteps) + 1).padStart(2, '0')}–${String(Math.max(...visibleSteps) + 1).padStart(2, '0')} 步` : '';
    $('career-filters').querySelector('.career-filter-status').textContent = matches.length ? `顯示 ${matches.length} 個產業環節${category === '全部' ? '' : `，職業分類：${category}`}${range}。` : '沒有符合這個分類的職業。';
  }
  function renderGlossary(query = '') {
    const term = query.trim().toLocaleLowerCase();
    const matches = data.glossary.filter(item => `${item.term} ${item.definition}`.toLocaleLowerCase().includes(term));
    $('glossary-list').innerHTML = matches.map(item => `<details><summary>${esc(item.term)}<span aria-hidden="true">＋</span></summary><p>${esc(item.definition)}</p></details>`).join('');
    $('glossary-status').textContent = matches.length ? `找到 ${matches.length} 個術語` : '找不到符合的術語，請試試其他關鍵字。';
  }
  function selectTab(tab, focus = false) {
    document.querySelectorAll('.lab-tabs [role="tab"]').forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      $(item.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focus) tab.focus();
  }
  $('sector-name').textContent = data.name;
  $('hero-line1').textContent = data.heroLine1;
  $('hero-line2').textContent = data.heroLine2;
  $('hero-description').textContent = data.heroDescription;
  $('concepts').innerHTML = data.concepts.map((item, i) => `<article><span class="concept-index">${String(i + 1).padStart(2, '0')}</span><div class="concept-icon material-icon" aria-hidden="true">✦</div><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p><span class="concept-scale">核心焦點：${esc(item.tag)}</span><span class="concept-tag">${esc(item.tag)}</span></article>`).join('');
  $('flow').innerHTML = data.flow.map((item, i) => `${i ? `<b aria-hidden="true">${data.flowMode === 'topics' ? '·' : '→'}</b>` : ''}<span data-flow-step="${Math.min(i, data.steps.length - 1)}" tabindex="0" role="button">${esc(item)}</span>`).join('');
  $('source-links').innerHTML = data.sources.map(source => `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(source.title)}</span><b aria-hidden="true">↗</b></a>`).join('');
  $('step-nav').addEventListener('click', event => { const button = event.target.closest('[data-step]'); if (button) { current = Number(button.dataset.step); renderStep(); $('step-nav').querySelector(`[data-step="${current}"]`).focus(); } });
  $('action-button').addEventListener('click', () => { completed.add(current); renderStep(); $('action-result').textContent = completionFeedback(current, data.steps.length); });
  $('quick-next')?.addEventListener('click', () => { if (current < data.steps.length - 1) { current++; renderStep(); } else location.hash = 'industry'; });
  $('previous-step').addEventListener('click', () => { if (current > 0) { current--; renderStep(); } });
  $('next-step').addEventListener('click', () => { if (current < data.steps.length - 1) { current++; renderStep(); } else location.hash = 'industry'; });
  const flow = document.querySelector('.journey-line');
  flow?.addEventListener('click', event => { const node = event.target.closest('[data-flow-step]'); if (!node) return; current = Number(node.dataset.flowStep); renderStep(); location.hash = 'lab'; });
  flow?.addEventListener('keydown', event => { if (event.key !== 'Enter' && event.key !== ' ') return; event.preventDefault(); event.target.click(); });
  $('step-quiz').addEventListener('click', event => {
    const button = event.target.closest('[data-mini-answer]');
    if (!button) return;
    const answer = Number(button.dataset.miniAnswer);
    const question = data.steps[current].quiz;
    miniAnswers.set(current, answer);
    $('step-quiz').querySelectorAll('[data-mini-answer]').forEach(option => {
      const selected = option === button;
      option.classList.toggle('selected', selected);
      option.setAttribute('aria-pressed', String(selected));
    });
    $('step-quiz').querySelector('.quiz-feedback').textContent = `${answer === question.answer ? '答對了！' : '再想想。'} ${question.explanation}`;
  });
  $('career-filters').addEventListener('click', event => {
    const button = event.target.closest('[data-career-filter]');
    if (!button) return;
    category = button.dataset.careerFilter;
    renderFilter();
    $('career-filters').querySelector(`[data-career-filter="${category}"]`).focus();
  });
  $('industry-grid').addEventListener('click', event => {
    const button = event.target.closest('[data-related-step]');
    if (!button) return;
    current = Number(button.dataset.relatedStep);
    renderStep();
    location.hash = 'lab';
    $('step-title').focus({ preventScroll: true });
  });
  document.addEventListener('click', event => {
    const term = event.target.closest('[data-term]');
    if (!term) return;
    const item = data.glossary.find(entry => entry.term === term.dataset.term);
    const popover = $('term-popover');
    if (!item || !popover) return;
    popover.textContent = `${item.term}：${item.definition}`;
    popover.hidden = false;
    const rect = term.getBoundingClientRect();
    popover.style.left = `${Math.min(Math.max(16, rect.left), window.innerWidth - 336)}px`;
    popover.style.top = `${Math.min(window.innerHeight - 90, rect.bottom + 8)}px`;
  });
  $('term-popover')?.addEventListener('click', () => { $('term-popover').hidden = true; });
  document.addEventListener('keydown', event => {
    if (event.target?.matches?.('input, textarea, select, [contenteditable="true"]') || event.target?.closest?.('button, a, [role="tab"]') || document.activeElement?.matches?.('button, a, [role="tab"]')) return;
    if (event.key === 'ArrowLeft' && current > 0) { current--; renderStep(); }
    if (event.key === 'ArrowRight' && current < data.steps.length - 1) { current++; renderStep(); }
  });
  $('glossary-search').addEventListener('input', event => renderGlossary(event.target.value));
  const tabs = document.querySelector('.lab-tabs');
  tabs.addEventListener('click', event => { const tab = event.target.closest('[role="tab"]'); if (tab) selectTab(tab); });
  tabs.addEventListener('keydown', event => {
    const items = [...tabs.querySelectorAll('[role="tab"]')], index = items.indexOf(document.activeElement);
    if (index < 0) return;
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % items.length;
    else if (event.key === 'ArrowLeft') next = (index + items.length - 1) % items.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    else return;
    event.preventDefault(); selectTab(items[next], true);
  });
  $('sector-industry-count').textContent = data.industries.length;
  $('sector-quiz-count').textContent = data.finalQuiz.length;
  renderStep(); renderFilter(); renderGlossary(); window.initQuizUI({ questions: data.finalQuiz, recommendation: data.next, onComplete: () => window.IndustryProgress?.markComplete(data.id, 'basic') });
})();
