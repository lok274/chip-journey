(() => {
  const lessons = window.CHIP_LESSONS;
  const completed = new Set();
  const answers = new Map();
  let current = 0;
  const $ = (id) => document.getElementById(id);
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
    return `<div class="quiz-question"><p>${q.question}</p><div class="quiz-options" role="group" aria-label="${q.question}">${q.options.map((option, i) => `<button type="button" class="quiz-option" data-quiz="${prefix}" data-question="${index}" data-answer="${i}" aria-pressed="false">${option}</button>`).join('')}</div><p class="quiz-feedback" aria-live="polite"></p></div>`;
  }
  function renderStep() {
    const step = lessons[current];
    const done = completed.has(current);
    $('step-count').textContent = `${lessons.length} 個工序`;
    $('step-nav').innerHTML = lessons.map((s, i) => `<button type="button" data-step="${i}" class="${i === current ? 'active' : ''}" ${i === current ? 'aria-current="step"' : ''}><span class="step-num">${String(i + 1).padStart(2, '0')}</span>${s.title}</button>`).join('');
    $('step-label').textContent = `STEP ${String(current + 1).padStart(2, '0')} / ${String(lessons.length).padStart(2, '0')}`;
    $('step-title').textContent = step.title;
    $('step-subtitle').textContent = step.subtitle;
    $('step-summary').textContent = step.summary;
    $('step-details').innerHTML = `<ul>${step.detail.map(item => `<li>${item}</li>`).join('')}</ul>`;
    $('step-industry').textContent = step.industry;
    $('step-quiz').innerHTML = quizMarkup(step.quiz, 'step', current);
    $('process-visual').innerHTML = visual(current, done);
    $('process-visual').setAttribute('aria-label', `${step.title}：${done ? '操作完成。' + step.summary : '操作前的示意圖。'}`);
    $('visual-caption').textContent = done ? '操作完成，觀察上方變化' : '按下操作按鈕，看看會發生甚麼';
    $('action-button').textContent = done ? '✓ 已完成操作' : step.action;
    $('action-button').disabled = done;
    $('action-result').textContent = done ? '已完成這個工序的示意操作。' : '';
    $('previous-step').disabled = current === 0;
    $('next-step').innerHTML = current === lessons.length - 1 ? '探索產業地圖 <span aria-hidden="true">→</span>' : '下一個工序 <span aria-hidden="true">→</span>';
    $('progress-text').textContent = `已操作 ${completed.size} / ${lessons.length} 步`;
  }
  function init() {
    renderStep();
    $('industry-grid').innerHTML = window.CHIP_INDUSTRY.map((item, i) => `<article class="industry-card"><span class="industry-number">${String(i + 1).padStart(2, '0')} / ${['DESIGN','TOOLS','MATERIALS','FABRICATION','PACKAGING','PRODUCTS'][i]}</span><h3>${item.title}</h3><p>${item.description}</p><div class="career">相關職業：${item.careers.join('、')}</div></article>`).join('');
    $('glossary-list').innerHTML = window.CHIP_GLOSSARY.map(item => `<details><summary>${item.term}<span>＋</span></summary><p>${item.definition}</p></details>`).join('');
    $('final-quiz').innerHTML = window.CHIP_FINAL_QUIZ.map((q, i) => `<fieldset><legend>${i + 1}. ${q.question}</legend><div class="quiz-options" role="group" aria-label="${q.question}">${q.options.map((option, j) => `<button type="button" class="quiz-option" data-quiz="final" data-question="${i}" data-answer="${j}" aria-pressed="false">${option}</button>`).join('')}</div><p class="quiz-feedback" aria-live="polite"></p></fieldset>`).join('');
  }
  $('step-nav').addEventListener('click', event => {
    const button = event.target.closest('[data-step]');
    if (button) { current = Number(button.dataset.step); renderStep(); }
  });
  $('action-button').addEventListener('click', () => { completed.add(current); renderStep(); $('action-result').textContent = '操作完成！' + lessons[current].summary; });
  $('previous-step').addEventListener('click', () => { if (current > 0) { current--; renderStep(); } });
  $('next-step').addEventListener('click', () => { if (current < lessons.length - 1) { current++; renderStep(); } else { location.hash = 'industry'; } });
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-quiz]');
    if (!button) return;
    const index = Number(button.dataset.question);
    const isFinal = button.dataset.quiz === 'final';
    const q = isFinal ? window.CHIP_FINAL_QUIZ[index] : lessons[index].quiz;
    const answer = Number(button.dataset.answer);
    const container = button.closest(isFinal ? 'fieldset' : '.quiz-question');
    container.querySelectorAll('.quiz-option').forEach(option => { const selected = option === button; option.classList.toggle('selected', selected); option.setAttribute('aria-pressed', String(selected)); });
    const correct = answer === q.answer;
    const feedback = container.querySelector('.quiz-feedback');
    feedback.textContent = `${correct ? '答對了！' : '再想想。'} ${q.explanation}`;
    feedback.classList.toggle('incorrect', !correct);
    if (isFinal) {
      answers.set(index, correct);
      $('quiz-score').textContent = answers.size === window.CHIP_FINAL_QUIZ.length ? `已完成 ${answers.size} 題，目前答對 ${[...answers.values()].filter(Boolean).length} 題。可以重新選擇答案。` : `已回答 ${answers.size} / ${window.CHIP_FINAL_QUIZ.length} 題`;
    }
  });
  init();
})();
