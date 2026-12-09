(() => {
  const development = window.INDUSTRY_DEVELOPMENT;
  const data = development && window.IndustryAdvancedAngles?.[development.id];
  const root = document.getElementById('development-content');
  if (!data || !root || root.querySelector('#advanced-angles')) return;
  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const order = ['customerJourney','valueChainPower','geographyInfrastructure','talentOrg','standardsIp','lifecycle','capitalCycle','dataEthics'];
  const cards = order.map((key, index) => {
    const item = data[key];
    if (!item) return '';
    const metrics = item.metrics.map(metric => `<li>${esc(metric)}</li>`).join('');
    const links = item.subjectLinks.map(link => `<a class="dev-source-ref" href="${esc(link.href)}">${esc(link.subject)} ↗</a>`).join('、');
    const example = item.caseStudy;
    const caseContent = example && /^https:\/\//.test(example.sourceUrl) ? `<article class="angle-case advanced-angle-case"><span class="angle-case-label">${example.contextOnly ? '真實背景事件 · 延伸思考' : '本角度案例'} · ${esc(example.date)}</span><h3>${esc(example.title)}</h3><p>${esc(example.description)}</p><p><strong>從案例學甚麼：</strong>${esc(example.lesson)}</p><a class="dev-source-ref" href="${esc(example.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(example.sourceTitle)} ↗</a></article>` : '<p>此角度的案例資料未能載入，請重新整理頁面。</p>';
    const ex = item.decisionExercise;
    const choices = ex.options.map((option, optionIndex) => `<button type="button" class="dev-choice advanced-angle-choice" data-choice="${index}-${optionIndex}" aria-pressed="false">${esc(option.label)}</button>`).join('');
    const results = ex.options.map((option, optionIndex) => `<div class="advanced-angle-result" data-result="${index}-${optionIndex}" hidden><p><strong>可能好處：</strong>${esc(option.benefit)}</p><p><strong>代價：</strong>${esc(option.cost)}</p><p><strong>仍不確定：</strong>${esc(option.uncertainty)}</p></div>`).join('');
    return `<details class="angle-card advanced-angle-card"${index === 0 ? ' open' : ''}><summary>${String(index + 1).padStart(2, '0')} · ${esc(item.title)}</summary><div class="angle-content"><p>${esc(item.description)}</p><p class="angle-question"><strong>行業專屬問題：</strong>${esc(item.question)}</p><h3 class="advanced-angle-subheading">可觀察指標</h3><ul class="advanced-angle-metrics">${metrics}</ul>${caseContent}<p class="advanced-angle-subjects"><strong>返回相關學科：</strong>${links}</p><div class="advanced-angle-exercise"><h3>假設情境與取捨</h3><p>${esc(ex.prompt)}</p><div class="dev-choices" role="group" aria-label="${esc(ex.prompt)}">${choices}</div><div class="advanced-angle-results" aria-live="polite">${results}</div></div></div></details>`;
  }).join('');
  const section = `<section class="dev-section advanced-angle-section" id="advanced-angles" aria-labelledby="advanced-angles-heading"><span class="dev-kicker">ADVANCED PERSPECTIVES / 進階觀察</span><h2 id="advanced-angles-heading">再深入八個角度</h2><p class="dev-intro">保留上面的七個基礎角度，再由使用者、權力、地理、能力、標準、生命週期、資金和治理八個問題深入分析。部分卡片沿用已核對的事件作背景，來源只支持事件本身，未必直接回答該角度的所有問題；請留意卡片標示與適用地區。</p><div class="angle-list advanced-angle-list">${cards}</div></section>`;
  const anchor = root.querySelector('#industry-angles, #dev-companies, #dev-world');
  if (anchor?.id === 'industry-angles') anchor.insertAdjacentHTML('afterend', section);
  else anchor?.insertAdjacentHTML('beforebegin', section);
  const nav = root.querySelector('.dev-nav');
  if (nav && !nav.querySelector('a[href="#advanced-angles"]')) nav.insertAdjacentHTML('beforeend', '<a href="#advanced-angles">進階觀察</a>');
  root.querySelectorAll('.advanced-angle-choice').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.advanced-angle-card');
      const choice = button.dataset.choice;
      card.querySelectorAll('.advanced-angle-choice').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      card.querySelectorAll('.advanced-angle-result').forEach(result => { result.hidden = result.dataset.result !== choice; });
    });
  });
})();
