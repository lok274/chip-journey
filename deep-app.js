(() => {
  const data = window.INDUSTRY_DEEP_DIVE;
  const root = document.getElementById('deep-content');
  if (!root || !data || data.id !== document.body.dataset.industry) return;

  const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const refs = indices => indices.map(index => `<a class="dev-source-ref" href="#deep-source-${index + 1}">〔來源 ${index + 1}〕</a>`).join(' ');
  const sections = data.sections.map((section, i) => `
    <section class="dev-section deep-section" id="deep-section-${i + 1}">
      <span class="dev-kicker">${String(i + 1).padStart(2, '0')} / 深入學習</span>
      <h2>${esc(section.title)}</h2>
      <div class="dev-panel"><p class="deep-objective"><strong>學習目標：</strong>${esc(section.objective)}</p>
        ${section.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}
        <p class="deep-refs">${refs(section.sourceIndices)}</p>
      </div>
    </section>`).join('');
  const diagram = data.diagram;
  const diagramTag = diagram.kind === 'flow' ? 'ol' : 'ul';
  const diagramLabel = diagram.kind === 'flow' ? '流程示意' : diagram.kind === 'comparison' ? '比較示意' : '參與角色示意';
  const caseStudy = data.realCase;

  root.innerHTML = `
    <section class="dev-hero deep-hero">
      <div><span class="dev-kicker">DEEP DIVE · 深入學習</span><h1>${esc(data.title)}<br>深入了解</h1>
        <p>${esc(data.intro)}</p>
        <nav class="dev-nav" aria-label="深入教材章節">${data.sections.map((section, i) => `<a href="#deep-section-${i + 1}">${esc(section.title)}</a>`).join('')}<a href="#deep-case">案例</a><a href="#deep-scenario">情境</a><a href="#deep-quiz">練習</a><a href="#deep-sources">來源</a></nav>
      </div><aside class="dev-note"><strong>怎樣使用這份教材？</strong><p>先閱讀四個主題，查看真實案例，再試試模擬情境和五道練習。答案只留在本頁，重新整理後會清除。</p></aside>
    </section>
    ${sections}
    <section class="dev-section" id="deep-diagram"><span class="dev-kicker">THE BIG PICTURE / 圖解</span><h2>${esc(diagram.title)}</h2>
      <figure class="dev-panel deep-diagram"><span class="deep-diagram-label">${diagramLabel}</span>
        <${diagramTag} class="deep-nodes deep-nodes-${esc(diagram.kind)}" role="list">${diagram.nodes.map(node => `<li>${esc(node)}</li>`).join('')}</${diagramTag}>
        <figcaption>${esc(diagram.caption)}</figcaption></figure>
    </section>
    <section class="dev-section" id="deep-case"><span class="dev-kicker">REAL CASE / 真實案例</span><h2>${esc(caseStudy.title)}</h2><div class="dev-panel"><p class="deep-case-date">${esc(caseStudy.date)}</p><p>${esc(caseStudy.description)}</p><p>${refs([caseStudy.sourceIndex])}</p></div></section>
    <section class="dev-section" id="deep-scenario"><span class="dev-kicker">TRY A CHOICE / 模擬情境</span><h2>${esc(data.scenario.title)}</h2><div class="dev-panel"><p>以下是為學習設計的模擬情境；選擇不同做法，看看可能的取捨。</p><p>${esc(data.scenario.prompt)}</p><div class="dev-choices" role="group" aria-label="${esc(data.scenario.title)}">${data.scenario.options.map((option, i) => `<button type="button" class="dev-choice" data-deep-choice="${i}" aria-pressed="false">${esc(option.label)}</button>`).join('')}</div><p class="dev-impact" id="deep-impact" role="status"></p></div></section>
    <section class="dev-section" id="deep-quiz"><span class="dev-kicker">KNOWLEDGE CHECK / 情境練習</span><h2>用所學想一想</h2><p class="dev-intro">選擇答案後會看到解釋，完成所有題目後可查看成績。</p><div class="dev-panel"><form id="deep-quiz-form">${data.quiz.map((q, i) => `<fieldset class="dev-question"><legend>${i + 1}. ${esc(q.question)}</legend>${q.options.map((option, j) => `<div class="deep-option"><input type="radio" id="deep-q${i}-${j}" name="deep-q${i}" value="${j}" aria-describedby="deep-feedback-${i}"><label for="deep-q${i}-${j}">${esc(option)}</label></div>`).join('')}<p class="dev-feedback" id="deep-feedback-${i}" role="status"></p></fieldset>`).join('')}<button type="submit" class="dev-choice">查看成績</button><p class="dev-score" id="deep-score" role="status"></p></form></div></section>
    <section class="dev-section" id="deep-sources"><span class="dev-kicker">SOURCES / 資料來源</span><h2>繼續查閱</h2><p class="dev-intro">資料反映所列時間及地區；政策、數據與公司動態可能改變。</p><div class="dev-panel"><ol class="dev-source-list">${data.sources.map((source, i) => `<li id="deep-source-${i + 1}"><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)}</a>（查閱日期：${esc(source.accessed)}）</li>`).join('')}</ol></div></section>`;

  root.addEventListener('click', event => {
    const choice = event.target.closest('[data-deep-choice]');
    if (!choice) return;
    root.querySelectorAll('[data-deep-choice]').forEach(button => button.setAttribute('aria-pressed', String(button === choice)));
    document.getElementById('deep-impact').textContent = data.scenario.options[Number(choice.dataset.deepChoice)].impact;
  });
  const form = document.getElementById('deep-quiz-form');
  form.addEventListener('change', event => {
    const input = event.target;
    if (!/^deep-q\d+$/.test(input.name)) return;
    const i = Number(input.name.slice(6));
    const question = data.quiz[i];
    document.getElementById(`deep-feedback-${i}`).textContent = `${Number(input.value) === question.answer ? '答對了！' : '再想想。'} ${question.explanation}`;
    document.getElementById('deep-score').textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = data.quiz.map((_, i) => form.querySelector(`input[name="deep-q${i}"]:checked`));
    const missing = answers.findIndex(answer => !answer);
    const score = document.getElementById('deep-score');
    if (missing !== -1) {
      score.textContent = `請先回答第 ${missing + 1} 題。`;
      form.querySelector(`input[name="deep-q${missing}"]`).focus();
      return;
    }
    score.textContent = `你答對了 ${answers.filter((answer, i) => Number(answer.value) === data.quiz[i].answer).length} / ${data.quiz.length} 題。`;
    window.IndustryProgress?.markComplete(data.id, 'advanced');
  });
})();
