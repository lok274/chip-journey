(() => {
  const categories = ['全部', '研發設計', '工程製造', '軟件與數據'];
  const careerCategories = {
    '晶片設計工程師': ['研發設計'],
    '電路驗證工程師': ['研發設計'],
    '軟件工程師': ['軟件與數據'],
    '電路模組設計工程師': ['研發設計'],
    '材料工程師': ['研發設計', '工程製造'],
    '設備工程師': ['工程製造'],
    '製程工程師': ['工程製造'],
    '良率工程師': ['工程製造', '軟件與數據'],
    '封裝工程師': ['工程製造'],
    '測試工程師': ['工程製造'],
    '電子工程師': ['研發設計'],
    '產品工程師': ['研發設計', '工程製造']
  };
  const relatedSteps = [[5], [5], [0, 1, 2, 3, 6], [1, 2, 3, 4, 5, 6], [7, 8, 9], [9]];
  const ids = ['industry-design', 'industry-tools', 'industry-materials', 'industry-fabrication', 'industry-packaging', 'industry-products'];
  const english = ['DESIGN', 'TOOLS', 'MATERIALS', 'FABRICATION', 'PACKAGING', 'PRODUCTS'];

  window.initIndustryUI = ({ onStep }) => {
    const filter = document.getElementById('career-filters');
    const grid = document.getElementById('industry-grid');
    let selected = '全部';

    filter.innerHTML = `<div class="career-filter-heading">探索相關職業</div><div class="career-filter-buttons" role="group" aria-label="職業分類篩選">${categories.map(category => `<button type="button" data-career-filter="${category}" aria-pressed="${category === selected}">${category}</button>`).join('')}</div><p class="career-filter-status" role="status" aria-live="polite"></p>`;
    grid.innerHTML = window.CHIP_INDUSTRY.map((item, index) => `<article class="industry-card" id="${ids[index]}" data-industry-index="${index}"><span class="industry-number">${String(index + 1).padStart(2, '0')} / ${english[index]}</span><h3>${item.title}</h3><p>${item.description}</p><div class="career">相關職業：<span class="career-list">${item.careers.join('、')}</span></div><div class="related-steps"><span class="coverage-label">涵蓋工序（01–10）</span><div class="coverage-grid" role="group" aria-label="${item.title} 涵蓋工序">${Array.from({ length: 10 }, (_, step) => `<button class="coverage-cell${relatedSteps[index].includes(step) ? ' is-covered' : ''}" type="button" data-related-step="${step}" aria-label="前往工序 ${String(step + 1).padStart(2, '0')}：${window.CHIP_LESSONS[step].title}" title="${window.CHIP_LESSONS[step].title}">${String(step + 1).padStart(2, '0')}</button>`).join('')}</div></div></article>`).join('');

    function applyFilter(category) {
      selected = category;
      filter.querySelectorAll('[data-career-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.careerFilter === selected)));
      let count = 0;
      grid.querySelectorAll('[data-industry-index]').forEach(card => {
        const item = window.CHIP_INDUSTRY[Number(card.dataset.industryIndex)];
        const careers = selected === '全部' ? item.careers : item.careers.filter(career => (careerCategories[career] || []).includes(selected));
        card.hidden = careers.length === 0;
        if (!card.hidden) count++;
        card.querySelector('.career-list').textContent = careers.join('、');
      });
      const visibleSteps = [...grid.querySelectorAll('[data-industry-index]:not([hidden]) .coverage-cell.is-covered')].map(button => Number(button.dataset.relatedStep));
      const range = visibleSteps.length ? `，涵蓋實驗室第 ${String(Math.min(...visibleSteps) + 1).padStart(2, '0')}–${String(Math.max(...visibleSteps) + 1).padStart(2, '0')} 步` : '';
      filter.querySelector('.career-filter-status').textContent = count ? `顯示 ${count} 個產業環節${selected === '全部' ? '' : `，職業分類：${selected}`}${range}。` : `沒有符合「${selected}」的職業，請選擇其他分類。`;
    }

    filter.addEventListener('click', event => {
      const button = event.target.closest('[data-career-filter]');
      if (button) applyFilter(button.dataset.careerFilter);
    });
    grid.addEventListener('click', event => {
      const button = event.target.closest('[data-related-step]');
      if (button) onStep(Number(button.dataset.relatedStep));
    });
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href="#industry-materials"]');
      if (link && document.getElementById('industry-materials').hidden) applyFilter('全部');
    });
    window.addEventListener('hashchange', () => {
      if (location.hash !== '#industry-materials') return;
      const target = document.getElementById('industry-materials');
      if (target.hidden) { applyFilter('全部'); target.scrollIntoView(); }
    });
    applyFilter('全部');
  };
})();
