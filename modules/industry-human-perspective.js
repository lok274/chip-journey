(() => {
  const development = window.INDUSTRY_DEVELOPMENT;
  const data = development && window.IndustryHumanPerspectives?.[development.id];
  const root = document.getElementById('development-content');
  if (!data || !root || root.querySelector('#human-perspective')) return;
  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  let personaIndex = 0;
  let stepIndex = 0;
  const personaButtons = data.stakeholders.map((item, index) => `<button type="button" class="dev-choice human-persona-choice" data-human-persona="${index}" aria-pressed="${index === 0}">${esc(item.title)}</button>`).join('');
  const stepButtons = data.journeyLabels.map((label, index) => `<li><button type="button" class="human-step-choice" data-human-step="${index}" aria-pressed="${index === 0}">${String(index + 1).padStart(2, '0')} · ${esc(label)}</button></li>`).join('');
  const metrics = data.metrics.map(item => `<li>${esc(item)}</li>`).join('');
  const subjects = data.subjectLinks.map(link => `<a class="dev-source-ref" href="${esc(link.href)}">${esc(link.subject)} ↗</a>`).join('、');
  const cases = data.caseStudies.map((item, index) => `<details class="human-case-card"><summary>${index + 1}. ${esc(data.stakeholders.find(person => person.id === item.stakeholder)?.title || item.stakeholder)} · ${esc(item.title)}</summary><div class="human-case-content"><p><strong>日期：</strong><time datetime="${esc(item.date)}">${esc(item.date)}</time>　<strong>地區：</strong>${esc(item.region)}　<strong>來源類型：</strong>${esc(item.sourceType)}</p><p>${esc(item.description)}</p><p><strong>從人的角度學甚麼：</strong>${esc(item.lesson)}</p><p><strong>限制：</strong>${esc(item.limitation)}</p><a class="dev-source-ref" href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.sourceTitle)} ↗</a></div></details>`).join('');
  const decisionChoices = data.decisionExercise.options.map((option, index) => `<button type="button" class="dev-choice human-decision-choice" data-human-decision="${index}" aria-pressed="false">${esc(option.label)}</button>`).join('');
  const decisionResults = data.decisionExercise.options.map((option, index) => `<div class="human-decision-result" data-human-result="${index}" hidden><p><strong>可能好處：</strong>${esc(option.benefit)}</p><p><strong>代價：</strong>${esc(option.cost)}</p><p><strong>仍不確定：</strong>${esc(option.uncertainty)}</p></div>`).join('');
  const section = `<section class="dev-section human-perspective-section" id="human-perspective" aria-labelledby="human-perspective-heading"><span class="dev-kicker">HUMAN LENS / 人的角度</span><h2 id="human-perspective-heading">${esc(data.title)}</h2><p class="dev-intro">${esc(data.intro)}</p><div class="human-persona-controls" role="group" aria-label="選擇觀察對象">${personaButtons}</div><ol class="human-journey-steps" aria-label="人物旅程步驟">${stepButtons}</ol><article class="dev-panel human-journey-panel" id="human-journey-panel" aria-live="polite" aria-atomic="true"></article><div class="human-support-grid"><article class="dev-card"><h3>可觀察指標</h3><ul class="human-metrics">${metrics}</ul></article><article class="dev-card"><h3>返回相關學科</h3><p class="human-subject-links">${subjects}</p></article></div><div class="human-cases"><h3>四類人物的真實案例</h3><p class="human-case-note">每宗案例只支持原始來源所述的時間、地區和對象，不能單獨代表整個行業。</p>${cases}</div><div class="dev-panel human-decision-exercise"><h3>從誰的角度先作決定？</h3><p>${esc(data.decisionExercise.prompt)}</p><div class="dev-choices" role="group" aria-label="${esc(data.decisionExercise.prompt)}">${decisionChoices}</div><div class="human-decision-results" aria-live="polite">${decisionResults}</div></div></section>`;
  const advanced = root.querySelector('#advanced-angles');
  if (advanced) advanced.insertAdjacentHTML('afterend', section);
  else root.querySelector('#dev-companies, #dev-world')?.insertAdjacentHTML('beforebegin', section);
  const panel = root.querySelector('#human-journey-panel');
  const renderJourney = () => {
    const persona = data.stakeholders[personaIndex];
    const step = persona.journey[stepIndex];
    root.querySelectorAll('[data-human-persona]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.humanPersona) === personaIndex)));
    root.querySelectorAll('[data-human-step]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.humanStep) === stepIndex)));
    panel.innerHTML = `<span class="dev-date">${esc(step.stage)}</span><h3>${esc(persona.title)}：${esc(step.stage)}</h3><p><strong>要問的問題：</strong>${esc(step.question)}</p><p><strong>這個人的經驗：</strong>${esc(step.experience)}</p><p><strong>建議觀察：</strong>${esc(step.indicator)}</p>`;
  };
  root.querySelectorAll('[data-human-persona]').forEach(button => button.addEventListener('click', () => { personaIndex = Number(button.dataset.humanPersona); renderJourney(); }));
  root.querySelectorAll('[data-human-step]').forEach(button => button.addEventListener('click', () => { stepIndex = Number(button.dataset.humanStep); renderJourney(); }));
  root.querySelectorAll('[data-human-decision]').forEach(button => button.addEventListener('click', () => {
    const choice = Number(button.dataset.humanDecision);
    root.querySelectorAll('[data-human-decision]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    root.querySelectorAll('[data-human-result]').forEach(result => { result.hidden = Number(result.dataset.humanResult) !== choice; });
  }));
  renderJourney();
  const nav = root.querySelector('.dev-nav');
  if (nav && !nav.querySelector('a[href="#human-perspective"]')) nav.insertAdjacentHTML('beforeend', '<a href="#human-perspective">人的角度</a>');
})();

