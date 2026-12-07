(() => {
  const lessons = window.CHIP_LESSONS;
  const completed = new Set();
  const stepAnswers = new Map();
  let current = 0;
  const $ = (id) => document.getElementById(id);
  const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
  const svgText = (x, y, text, color = '#4d6c86', size = 14) => `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="${size}" font-family="sans-serif">${text}</text>`;
  const wafer = (grid = false) => `<ellipse cx="200" cy="115" rx="122" ry="64" fill="#a7d9ea" stroke="#538db5" stroke-width="3"/><ellipse cx="200" cy="110" rx="122" ry="64" fill="#d5edf5" stroke="#538db5" stroke-width="3"/>${grid ? '<g stroke="#6aabc6" stroke-width="1.5" opacity=".9"><path d="M106 74h188M86 94h228M80 114h240M90 134h220M115 154h170"/><path d="M140 56v109M165 49v122M190 47v126M215 47v126M240 50v120M265 57v106"/></g>' : ''}`;
  const stack = (index, done) => {
    let parts = `<rect x="66" y="139" width="268" height="38" rx="3" fill="#6a8fb8"/><path d="M66 139h268" stroke="#5579a0" stroke-width="3"/>${svgText(200, 164, '矽基底', '#fff', 14)}`;
    if (index === 1 && done) parts += `<rect x="66" y="119" width="268" height="20" fill="#58c8bb"/>${svgText(200, 108, '新薄膜', '#288c83', 13)}`;
    if (index === 2) parts += `<rect x="66" y="119" width="268" height="20" fill="#58c8bb"/>${done ? '<path d="M66 98h72v21H66z M178 98h74v21h-74z M293 98h41v21h-41z" fill="#e5ab64"/>' : '<rect x="66" y="98" width="268" height="21" fill="#e5ab64"/>'}${svgText(200, 86, done ? '顯影後的光阻圖案' : '光阻層', '#a16b36', 13)}`;
    if (index === 3) parts += done ? `<path d="M66 119h72v20H66z M178 119h74v20h-74z M293 119h41v20h-41z" fill="#58c8bb"/>${svgText(200, 100, '留下的薄膜圖案', '#288c83', 13)}` : `<rect x="66" y="119" width="268" height="20" fill="#58c8bb"/><path d="M66 98h72v21H66z M178 98h74v21h-74z M293 98h41v21h-41z" fill="#e5ab64"/>${svgText(200, 84, '遮罩保護部分材料', '#a16b36', 13)}`;
    if (index === 4) parts += `${done ? '<g fill="#f3bc6f"><circle cx="135" cy="151" r="4"/><circle cx="151" cy="157" r="4"/><circle cx="235" cy="151" r="4"/><circle cx="251" cy="157" r="4"/></g>' : ''}<g stroke="#e8a760" stroke-width="3"><path d="M144 77v35m-6-7 6 7 6-7M242 77v35m-6-7 6 7 6-7"/></g>${svgText(200, 65, done ? '特定原子進入部分區域' : '離子束（示意）', '#a16b36', 13)}`;
    if (index >= 5) parts += `<rect x="66" y="124" width="268" height="15" fill="#58c8bb"/><path d="M66 109h65v15H66z M165 109h74v15h-74z M270 109h64v15h-64z" fill="#f0be6a"/>${done || index > 5 ? '<rect x="66" y="94" width="268" height="15" fill="#b1a6db"/><path d="M85 83h65v11H85z M185 83h110v11H185z" fill="#5da5da"/>' : ''}${svgText(200, 71, done || index > 5 ? '多層結構與連線（示意）' : '已有的結構', '#557d99', 13)}`;
    return parts;
  };
  function visual(index, done) {
    let content;
    if (index === 0) content = done ? wafer(true) + svgText(200, 201, '平整的矽晶圓（網格僅作位置示意）') : `<rect x="145" y="48" width="110" height="106" fill="#8cb5cf"/><ellipse cx="200" cy="48" rx="55" ry="22" fill="#cde7f0" stroke="#6e9db9" stroke-width="2"/><ellipse cx="200" cy="154" rx="55" ry="22" fill="#7ca6c1"/>${svgText(200, 201, '高純度矽晶棒')}`;
    else if (index <= 6) content = stack(index, done) + (index === 6 ? `<circle cx="280" cy="95" r="29" fill="#ffffffaa" stroke="#267caa" stroke-width="5"/><path d="M300 116l25 24" stroke="#267caa" stroke-width="9" stroke-linecap="round"/>${svgText(200, 205, done ? '已檢查示意結構' : '觀察結構是否符合要求')}` : '');
    else if (index === 7) content = done ? `<g fill="#76b3d1" stroke="#4d89ae" stroke-width="2">${[0,1,2,3,4,5,6,7,8].map(i => `<rect x="${102 + (i % 3) * 68}" y="${43 + Math.floor(i / 3) * 47}" width="50" height="32" rx="2"/>`).join('')}</g>${svgText(200, 201, '切割後的獨立晶粒')}` : wafer(true) + svgText(200, 201, '先測試晶圓上的晶粒');
    else if (index === 8) content = done ? `<rect x="119" y="45" width="162" height="125" rx="12" fill="#244f79"/><rect x="143" y="65" width="114" height="85" rx="4" fill="#5c9dbd" stroke="#a5dcd8" stroke-width="3"/><path d="M110 70h9m-9 25h9m-9 25h9m-9 25h9m162-75h9m-9 25h9m-9 25h9m-9 25h9" stroke="#dfa95f" stroke-width="7"/>${svgText(200, 116, '晶粒', '#fff', 17)}${svgText(200, 201, '封裝提供保護與電連接')}` : `<rect x="154" y="70" width="92" height="70" rx="3" fill="#63adc8" stroke="#3c7fa7" stroke-width="3"/>${svgText(200, 112, '晶粒', '#fff', 17)}${svgText(200, 201, '準備封裝的晶粒')}`;
    else content = `<rect x="127" y="51" width="146" height="116" rx="12" fill="#315f89"/><rect x="148" y="72" width="104" height="74" rx="5" fill="#76bbc6"/>${done ? '<path d="M175 110l16 16 37-39" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' : svgText(200, 116, '?', '#fff', 34)}${svgText(200, 201, done ? '示例測試完成' : '準備檢查功能和品質')}`;
    return `<svg viewBox="0 0 400 220" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
  }
  function quizMarkup(q, prefix, index) {
    const selected = stepAnswers.get(index);
    const feedback = selected === undefined ? '' : `${selected === q.answer ? '答對了！' : '再想想。'} ${q.explanation}`;
    return `<div class="quiz-question"><p>${q.question}</p><div class="quiz-options" role="group" aria-label="${q.question}">${q.options.map((option, i) => `<button type="button" class="quiz-option${selected === i ? ' selected' : ''}" data-quiz="${prefix}" data-question="${index}" data-answer="${i}" aria-pressed="${selected === i}">${option}</button>`).join('')}</div><p class="quiz-feedback" aria-live="polite">${feedback}</p></div>`;
  }
  function renderStep() {
    const step = lessons[current];
    const done = completed.has(current);
    $('step-count').textContent = `${lessons.length} 個工序`;
    $('step-nav').innerHTML = lessons.map((s, i) => `<button type="button" data-step="${i}" class="${i === current ? 'active' : ''}" aria-label="第 ${i + 1} 步：${s.title}，${completed.has(i) ? '已完成' : '未完成'}" ${i === current ? 'aria-current="step"' : ''}><span class="step-num">${String(i + 1).padStart(2, '0')}</span><span class="step-name">${s.title}</span>${completed.has(i) ? '<span class="step-done" aria-hidden="true">✓</span>' : ''}</button>`).join('');
    const stepNav = $('step-nav');
    if (stepNav.scrollWidth > stepNav.clientWidth) {
      const active = stepNav.querySelector('[aria-current="step"]');
      const containerRect = stepNav.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      if (activeRect.left < containerRect.left) stepNav.scrollBy({ left: activeRect.left - containerRect.left });
      else if (activeRect.right > containerRect.right) stepNav.scrollBy({ left: activeRect.right - containerRect.right });
    }
    $('step-label').textContent = `STEP ${String(current + 1).padStart(2, '0')} / ${String(lessons.length).padStart(2, '0')}`;
    $('step-title').textContent = step.title;
    $('step-subtitle').textContent = step.subtitle;
    $('step-summary').innerHTML = glossaryMarkup(step.summary);
    $('step-details').innerHTML = `<ul>${step.detail.map(item => `<li>${glossaryMarkup(item)}</li>`).join('')}</ul>`;
    $('step-industry').textContent = step.industry;
    $('step-quiz').innerHTML = quizMarkup(step.quiz, 'step', current);
    $('process-visual').innerHTML = visual(current, done);
    $('step-metrics').innerHTML = [['步驟目標', step.subtitle], ['對應產業', step.industry.split('；')[0]], ['目前狀態', done ? '已完成' : '待操作']].map(([label, value]) => `<div class="step-metric"><small>${label}</small><strong>${escapeHtml(value)}</strong></div>`).join('');
    renderMicroLab(current, done);
    $('process-visual').setAttribute('aria-label', `${step.title}：${done ? '操作完成。' + step.summary : '操作前的示意圖。'}`);
    $('visual-caption').textContent = done ? '操作完成，觀察上方變化' : '按下操作按鈕，看看會發生甚麼';
    $('action-button').textContent = done ? '✓ 已完成操作' : step.action;
    $('action-button').disabled = done;
    $('action-result').textContent = done ? completionFeedback(current, lessons.length) : '';
    const quickNext = $('quick-next');
    quickNext.hidden = !done;
    quickNext.textContent = current === lessons.length - 1 ? '探索產業地圖 →' : `下一步：${String(current + 2).padStart(2, '0')} ${lessons[current + 1].title} →`;
    $('previous-step').disabled = current === 0;
    $('next-step').innerHTML = current === lessons.length - 1 ? '探索產業地圖 <span aria-hidden="true">→</span>' : '下一個工序 <span aria-hidden="true">→</span>';
    $('progress-text').textContent = `已操作 ${completed.size} / ${lessons.length} 步`;
    window.dispatchEvent(new window.CustomEvent('chip-progress', { detail: { completed: completed.size, total: lessons.length } }));
  }

  function glossaryMarkup(text) {
    const items = [...window.CHIP_GLOSSARY].sort((a, b) => b.term.length - a.term.length);
    const pattern = new RegExp(items.map(item => escapeHtml(item.term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
    return escapeHtml(text).replace(pattern, match => `<button type="button" class="term-help" data-term="${escapeHtml(match)}">${escapeHtml(match)}</button>`);
  }

  function renderMicroLab(index, done) {
    const root = $('micro-lab');
    if (!root) return;
    const configs = {
      2: { mode:'focus', label:'曝光對準精度', min:0, max:100, value:done ? 88 : 42, output:value => `${value}% 清晰度`, note:'把圖案對準已有結構，感受微小誤差的影響。' },
      3: { mode:'focus', label:'蝕刻對位精度', min:0, max:100, value:done ? 92 : 55, output:value => `${value}% 對位`, note:'對位越準，留下的薄膜圖案越接近設計。' },
      5: { mode:'layers', label:'模擬堆疊層數', min:1, max:10, value:done ? 8 : 3, output:value => `${value} 層`, note:'真實產品的層數因設計和製程而不同。' },
      7: { mode:'split', label:'切割與封裝對照', min:0, max:100, value:done ? 75 : 25, output:value => `內部 ${value}%`, note:'拖動看晶粒從晶圓到獨立元件的轉換。' },
      8: { mode:'split', label:'封裝保護比例', min:0, max:100, value:done ? 80 : 35, output:value => `保護 ${value}%`, note:'封裝同時處理保護、散熱和對外連接。' }
    };
    const config = configs[index];
    if (!config) { root.hidden = true; root.innerHTML = ''; return; }
    root.hidden = false;
    root.dataset.mode = config.mode;
    root.innerHTML = `<label>${config.label}<output data-micro-output>${config.output(config.value)}</output><input type="range" min="${config.min}" max="${config.max}" value="${config.value}" data-micro-range aria-label="${config.label}"></label><span class="micro-note">${config.note}</span>`;
    updateMicroVisual(config.mode, config.value);
  }

  function updateMicroVisual(mode, value) {
    const visual = $('process-visual');
    if (!visual) return;
    visual.dataset.microMode = mode;
    visual.style.setProperty('--micro-level', value);
    const output = $('micro-lab')?.querySelector('[data-micro-output]');
    if (output) output.textContent = mode === 'layers' ? `${value} 層` : `${value}%`;
  }

  function completionFeedback(index, total) {
    return index === total - 1
      ? '完成：已完成全部工序，可到產業地圖延伸探索。'
      : '完成：示意圖已更新，按「下一個工序」繼續。';
  }
  function renderGlossary(query = '') {
    const term = query.trim().toLocaleLowerCase();
    const matches = window.CHIP_GLOSSARY.filter(item => `${item.term} ${item.definition}`.toLocaleLowerCase().includes(term));
    $('glossary-list').innerHTML = matches.map(item => `<details><summary>${item.term}<span aria-hidden="true">＋</span></summary><p>${item.definition}</p></details>`).join('');
    $('glossary-status').textContent = matches.length ? `找到 ${matches.length} 個術語` : '找不到符合的術語，請試試其他關鍵字。';
  }
  function activateTab(tab, focus = false) {
    document.querySelectorAll('.lab-tabs [role="tab"]').forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focus) tab.focus();
  }
  function init() {
    renderStep();
    window.initIndustryUI({ onStep(index) {
      current = index;
      renderStep();
      location.hash = 'lab';
      $('step-title').focus({ preventScroll: true });
    } });
    window.initQuizUI({ questions: window.CHIP_FINAL_QUIZ, onComplete: () => window.IndustryProgress?.markComplete('chip', 'basic') });
    renderGlossary();
    $('glossary-search').addEventListener('input', event => renderGlossary(event.target.value));
    const flow = document.querySelector('.journey-line');
    flow?.addEventListener('click', event => {
      const node = event.target.closest('[data-flow-step]');
      if (!node) return;
      current = Number(node.dataset.flowStep);
      renderStep();
      location.hash = 'lab';
    });
    flow?.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      event.target.click();
    });
    const tablist = document.querySelector('.lab-tabs');
    tablist.addEventListener('click', event => {
      const tab = event.target.closest('[role="tab"]');
      if (tab) activateTab(tab);
    });
    tablist.addEventListener('keydown', event => {
      const tabs = [...tablist.querySelectorAll('[role="tab"]')];
      const currentIndex = tabs.indexOf(document.activeElement);
      if (currentIndex < 0) return;
      let next;
      if (event.key === 'ArrowRight') next = (currentIndex + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (currentIndex + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      activateTab(tabs[next], true);
    });
  }
  $('step-nav').addEventListener('click', event => {
    const button = event.target.closest('[data-step]');
    if (button) { current = Number(button.dataset.step); renderStep(); $('step-nav').querySelector(`[data-step="${current}"]`).focus(); }
  });
  $('action-button').addEventListener('click', () => { completed.add(current); renderStep(); $('action-result').textContent = completionFeedback(current, lessons.length); });
  $('quick-next')?.addEventListener('click', () => { if (current < lessons.length - 1) { current++; renderStep(); } else location.hash = 'industry'; });
  $('previous-step').addEventListener('click', () => { if (current > 0) { current--; renderStep(); } });
  $('next-step').addEventListener('click', () => { if (current < lessons.length - 1) { current++; renderStep(); } else { location.hash = 'industry'; } });
  $('micro-lab')?.addEventListener('input', event => { if (event.target.matches('[data-micro-range]')) updateMicroVisual(event.currentTarget.dataset.mode, Number(event.target.value)); });
  document.addEventListener('click', event => {
    const term = event.target.closest('[data-term]');
    if (!term) return;
    const item = window.CHIP_GLOSSARY.find(entry => entry.term === term.dataset.term);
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
    if (event.key === 'ArrowRight' && current < lessons.length - 1) { current++; renderStep(); }
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-quiz="step"]');
    if (!button) return;
    const index = Number(button.dataset.question);
    const q = lessons[index].quiz;
    const answer = Number(button.dataset.answer);
    const container = button.closest('.quiz-question');
    container.querySelectorAll('.quiz-option').forEach(option => { const selected = option === button; option.classList.toggle('selected', selected); option.setAttribute('aria-pressed', String(selected)); });
    stepAnswers.set(index, answer);
    container.querySelector('.quiz-feedback').textContent = `${answer === q.answer ? '答對了！' : '再想想。'} ${q.explanation}`;
  });
  init();
})();
