(() => {
  const development = window.INDUSTRY_DEVELOPMENT;
  const data = development && window.IndustryPerspectives?.[development.id];
  const root = document.getElementById('development-content');
  if (!data || !root) return;

  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const refs = data.sourceIndices.filter(index => development.sources[index]).map(index => `<a class="dev-source-ref" href="#dev-source-${index + 1}">來源 ${index + 1}</a>`).join('、');
  const withRefs = value => esc(value).replace(/〔來源\s*(\d+(?:\s*[、,，]\s*\d+)*)〕/g, (_, numbers) => numbers.split(/[、,，]/).map(value => Number(value.trim())).filter(number => development.sources[number - 1]).map(number => `<a class="dev-source-ref" href="#dev-source-${number}">〔來源 ${number}〕</a>`).join(''));
  const companies = window.INDUSTRY_COMPANIES?.id === development.id ? window.INDUSTRY_COMPANIES.companies : [];
  const companyRefs = (data.companySourceIndices || []).map(index => companies[index]).filter(company => company && /^https:\/\//.test(company.sourceUrl)).map(company => `<a class="dev-source-ref" href="${esc(company.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(company.name)}資料</a>`).join('、');
  const sections = `
    <section class="dev-section" id="perspective-business">
      <span class="dev-kicker">BUSINESS MODEL / 商業模式</span><h2>行業如何賺錢？</h2>
      <p class="dev-intro">從客戶、收入和成本看常見模式；實際做法因機構及市場而異，有些機構並非以賺錢為目的。</p>
      <div class="perspective-grid">${[['客戶是誰',data.business.customers],['收入從哪裏來',data.business.revenue],['主要成本',data.business.costs]].map(([title,text]) => `<article class="dev-card"><h3>${title}</h3><p>${esc(text)}</p></article>`).join('')}</div>
    </section>
    <section class="dev-section" id="perspective-map">
      <span class="dev-kicker">INDUSTRY CONNECTIONS / 運作地圖</span><h2>不同角色怎樣連在一起？</h2>
      <p class="dev-intro">以下是簡化的關係示意，實際合作不一定只有一條路線。</p>
      <ul class="perspective-map" role="list">${data.map.map(item => `<li class="dev-card"><h3>${esc(item.role)}</h3><p>${esc(item.detail)}</p></li>`).join('')}</ul>
      <div class="dev-panel perspective-context"><h3>把角色放回真實世界</h3>${companies.length ? `<p><strong>代表公司或機構：</strong>${companies.map(company => esc(company.name)).join('、')}。這些是不同角色的例子，並不代表彼此必然有直接合作。<a class="dev-source-ref" href="#dev-companies">查看角色及資料來源</a>${companyRefs ? `；${companyRefs}` : ''}</p>` : ''}<p><strong>地區：</strong>${withRefs(development.geography.global)} ${withRefs(development.geography.hongkong)} <a class="dev-source-ref" href="#dev-world">查看香港與全球</a></p></div>
    </section>
    <section class="dev-section" id="perspective-scenario">
      <span class="dev-kicker">DECISION LAB / 情境分析</span><h2>換個角度作決定</h2>
      <div class="dev-panel"><p>這是根據行業問題設計的模擬情境，並非對真實事件的描述；不同選擇都有取捨。</p><p class="perspective-prompt">${esc(data.scenario.prompt)}</p>
        <div class="dev-choices" role="group" aria-label="選擇情境方案">${data.scenario.options.map((option,i) => `<button class="dev-choice" type="button" data-perspective-choice="${i}" aria-pressed="false">${esc(option.label)}</button>`).join('')}</div>
        <div class="perspective-result" id="perspective-result" role="status" aria-live="polite">選擇一個方案，看看可能的好處、代價和不確定因素。</div>
        <p class="dev-intro">相關背景資料：${refs}；<a class="dev-source-ref" href="deep.html?v=deep-20261203#deep-case">查看深入教材的真實案例</a>。</p>
      </div>
    </section>`;
  root.querySelector('#dev-companies, #dev-world').insertAdjacentHTML('beforebegin', sections);
  root.querySelector('.dev-nav').insertAdjacentHTML('beforeend', '<a href="#perspective-business">如何賺錢</a><a href="#perspective-map">運作地圖</a><a href="#perspective-scenario">情境分析</a>');
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-perspective-choice]');
    if (!button) return;
    const option = data.scenario.options[Number(button.dataset.perspectiveChoice)];
    root.querySelectorAll('[data-perspective-choice]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.getElementById('perspective-result').innerHTML = `<p><strong>可能的好處：</strong>${esc(option.benefit)}</p><p><strong>需要付出的代價：</strong>${esc(option.cost)}</p><p><strong>仍不確定：</strong>${esc(option.uncertainty)}</p>`;
  });
})();
