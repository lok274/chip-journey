(() => {
  const data = window.INDUSTRY_DEVELOPMENT;
  const companyData = window.INDUSTRY_COMPANIES;
  const root = document.getElementById('development-content');
  if (!data || !root) return;
  const companies = companyData && companyData.id === data.id && Array.isArray(companyData.companies) ? companyData.companies : [];
  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const refs = value => esc(value).replace(/〔來源\s*(\d+(?:\s*[、,，]\s*\d+)*)〕/g, (match, numbers) => numbers.split(/[、,，]/).map(item => { const number = Number(item.trim()); return number > 0 && number <= data.sources.length ? `<a class="dev-source-ref" href="#dev-source-${number}">〔來源 ${number}〕</a>` : `〔來源 ${esc(item.trim())}〕`; }).join(''));
  const linkSource = index => Number.isInteger(index) && data.sources[index] ? `<a class="dev-source-ref" href="#dev-source-${index + 1}">查看資料來源 ${index + 1}</a>` : '';
  document.title = `${data.name}的發展｜Industry Studio`;
  document.getElementById('dev-industry-name').textContent = data.name;
  root.innerHTML = `
    <section class="dev-hero"><div><span class="dev-kicker">INDUSTRY DEVELOPMENT · 行業發展專題</span><h1>${esc(data.name)}<br>如何發展至今？</h1><p>從歷史、產業分工到香港與全球，探索改變這個行業的選擇，以及未來可能面對的挑戰。</p><nav class="dev-nav" aria-label="專題章節"><a href="#dev-history">發展歷程</a><a href="#dev-ecosystem">產業全貌</a>${companies.length ? '<a href="#dev-companies">代表公司</a>' : ''}<a href="#dev-world">香港與全球</a><a href="#dev-future">挑戰與選擇</a><a href="#dev-careers">職業與學習</a><a href="#dev-quiz">情境練習</a><a href="#dev-sources">資料來源</a></nav></div><aside class="dev-note"><strong>先從問題出發</strong><p>這是一份入門地圖。行業不一定按單一路線發展；未來情境是幫助思考的可能性，而非預測。</p></aside></section>
    <section class="dev-section" id="dev-history"><span class="dev-kicker">01 / THE TIMELINE</span><h2>走過哪些轉折？</h2><p class="dev-intro">選擇一個時間，看看當時發生甚麼事，以及它為何重要。</p><div class="dev-timeline" role="group" aria-label="選擇發展里程碑">${data.milestones.map((m,i)=>`<button type="button" data-milestone="${i}" aria-pressed="${i===0}">${esc(m.period)}</button>`).join('')}</div><div class="dev-panel dev-timeline-detail" aria-live="polite" id="dev-milestone-detail"></div></section>
    <section class="dev-section" id="dev-ecosystem"><span class="dev-kicker">02 / THE ECOSYSTEM</span><h2>誰參與，價值如何產生？</h2><p class="dev-intro">${refs(data.ecosystem.description)}</p><div class="dev-grid four">${data.ecosystem.participants.map(p=>`<article class="dev-card"><h3>${esc(p.name)}</h3><p>${refs(p.role)}</p></article>`).join('')}</div></section>
    ${companies.length ? `<section class="dev-section" id="dev-companies"><span class="dev-kicker">COMPANIES / 代表公司</span><h2>公司如何參與產業鏈？</h2><p class="dev-intro">以下是幫助理解不同分工的例子，並非排名或投資建議。近期消息以所列公告及查閱日期為準，內容不會自動更新。</p><div class="dev-grid company-grid">${companies.map(c=>`<article class="dev-card company-card"><h3>${esc(c.name)}</h3><div><strong>產業鏈角色</strong><p>${esc(c.role)}</p><strong>近期發展 · <time datetime="${esc(c.date)}">${esc(c.date)}</time></strong><p>${esc(c.recent)}</p></div>${/^https:\/\//.test(c.sourceUrl) ? `<a class="dev-source-ref" href="${esc(c.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(c.sourceTitle)} ↗</a>` : ''}<p class="company-accessed">查閱日期：<time datetime="${esc(c.accessed)}">${esc(c.accessed)}</time></p></article>`).join('')}</div></section>` : ''}
    <section class="dev-section" id="dev-world"><span class="dev-kicker">03 / GLOBAL & HONG KONG</span><h2>世界與香港</h2><div class="dev-grid"><article class="dev-card"><h3>全球視角</h3><p>${refs(data.geography.global)}</p></article><article class="dev-card"><h3>香港視角</h3><p>${refs(data.geography.hongkong)}</p></article></div></section>
    <section class="dev-section" id="dev-future"><span class="dev-kicker">04 / CHALLENGES & CHOICES</span><h2>下一步，如何選擇？</h2><p class="dev-intro">技術、成本、環境和人的需要可能互相影響。以下是例子，不是對未來的保證。</p><div class="dev-grid">${data.challenges.map(c=>`<article class="dev-card"><h3>${esc(c.title)}</h3><p>${refs(c.description)}</p></article>`).join('')}</div><div class="dev-grid" style="margin-top:14px">${data.scenarios.map((s,i)=>`<article class="dev-card"><h3>${esc(s.title)}</h3><p>選擇一個方向，看看可能的取捨。</p><div class="dev-choices" role="group" aria-label="${esc(s.title)}"><button type="button" class="dev-choice" data-scenario="${i}" data-choice="A" aria-pressed="false">${esc(s.choiceA)}</button><button type="button" class="dev-choice" data-scenario="${i}" data-choice="B" aria-pressed="false">${esc(s.choiceB)}</button></div><p class="dev-impact" id="dev-impact-${i}" role="status"></p></article>`).join('')}</div></section>
    <section class="dev-section" id="dev-careers"><span class="dev-kicker">05 / CAREERS & LEARNING</span><h2>從興趣走向職業</h2><p class="dev-intro">以下是探索方向；實際入職條件依職位、地區和機構而異。</p><div class="dev-grid">${data.careers.map(c=>`<article class="dev-card"><h3>${esc(c.role)}</h3><dl class="dev-career"><dt>相關學科</dt><dd>${refs(c.subjects)}</dd><dt>可培養的技能</dt><dd>${refs(c.skills)}</dd><dt>如何開始探索</dt><dd>${refs(c.pathway)}</dd></dl></article>`).join('')}</div></section>
    <section class="dev-section" id="dev-quiz"><span class="dev-kicker">06 / THINK IT THROUGH</span><h2>用新情境試一試</h2><p class="dev-intro">選擇答案後會看到解釋；完成所有題目可查看成績。</p><div class="dev-panel"><form id="dev-quiz-form">${data.quiz.map((q,i)=>`<fieldset class="dev-question"><legend>${i+1}. ${esc(q.question)}</legend>${q.options.map((o,j)=>`<label class="dev-option"><input type="radio" name="dev-question-${i}" value="${j}"><span>${esc(o)}</span></label>`).join('')}<p class="dev-feedback" id="dev-feedback-${i}" role="status"></p></fieldset>`).join('')}<button type="submit" class="dev-choice">查看成績</button><p class="dev-score" role="status" id="dev-score"></p></form></div></section>
    <section class="dev-section" id="dev-sources"><span class="dev-kicker">07 / SOURCES</span><h2>資料來源</h2><p class="dev-intro">資料反映各來源所述的時間與地區；政策和市場可能隨時間改變。</p><div class="dev-panel"><ol class="dev-source-list">${data.sources.map((s,i)=>`<li id="dev-source-${i+1}"><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a>（查閱日期：${esc(s.accessed)}）</li>`).join('')}</ol></div></section>`;
  function showMilestone(i) {
    const m = data.milestones[i];
    document.getElementById('dev-milestone-detail').innerHTML = `<span class="dev-date">${esc(m.period)}</span><h3>${esc(m.title)}</h3><p>${refs(m.description)}</p>${linkSource(m.source)}`;
    root.querySelectorAll('[data-milestone]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.milestone) === i)));
  }
  root.addEventListener('click', event => {
    const milestone = event.target.closest('[data-milestone]');
    if (milestone) showMilestone(Number(milestone.dataset.milestone));
    const button = event.target.closest('[data-scenario]');
    if (!button) return;
    const i = Number(button.dataset.scenario), scenario = data.scenarios[i];
    button.parentElement.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.getElementById(`dev-impact-${i}`).textContent = button.dataset.choice === 'A' ? scenario.impactA : scenario.impactB;
  });
  const form = document.getElementById('dev-quiz-form');
  form.addEventListener('change', event => {
    const input = event.target;
    if (!input.name.startsWith('dev-question-')) return;
    const i = Number(input.name.slice('dev-question-'.length)), question = data.quiz[i];
    document.getElementById(`dev-feedback-${i}`).textContent = `${Number(input.value) === question.answer ? '答對了！' : '再想想。'} ${question.explanation}`;
    document.getElementById('dev-score').textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = data.quiz.map((_,i) => form.querySelector(`input[name="dev-question-${i}"]:checked`));
    document.getElementById('dev-score').textContent = answers.some(answer => !answer) ? '請先回答所有題目。' : `你答對了 ${answers.filter((answer,i) => Number(answer.value) === data.quiz[i].answer).length} / ${data.quiz.length} 題。`;
  });
  showMilestone(0);
})();
