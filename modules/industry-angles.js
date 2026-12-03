(() => {
  const development = window.INDUSTRY_DEVELOPMENT;
  const data = development && window.IndustryAngles?.[development.id];
  const root = document.getElementById('development-content');
  if (!data || !root) return;

  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const angles = [
    ['market', '市場與需求'], ['competition', '競爭與分工'], ['technology', '技術與創新'],
    ['policy', '政策與規管'], ['risk', '風險與週期'], ['impact', '社會與環境影響'], ['metrics', '投資與財務指標']
  ];
  const cards = angles.map(([key, title], i) => {
    const item = data[key];
    const sources = item.sourceIndices.filter(index => development.sources[index]).map(index => `<a class="dev-source-ref" href="#dev-source-${index + 1}">來源 ${index + 1}</a>`);
    for (const source of item.extraSources || []) if (/^https:\/\//.test(source.url)) sources.push(`<a class="dev-source-ref" href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)} ↗</a>`);
    return `<details class="angle-card"${i === 0 ? ' open' : ''}><summary>${String(i + 1).padStart(2, '0')} · ${title}</summary><div class="angle-content"><p>${esc(item.description)}</p><p class="angle-question"><strong>想一想：</strong>${esc(item.question)}</p>${key === 'metrics' ? '<p class="angle-sources">這些指標只供學習，並非投資建議。</p>' : ''}${sources.length ? `<p class="angle-sources">相關背景：${sources.join('、')}</p>` : ''}</div></details>`;
  }).join('');
  const section = `<section class="dev-section" id="industry-angles" aria-labelledby="angles-heading"><span class="dev-kicker">SEVEN PERSPECTIVES / 行業觀察</span><h2 id="angles-heading">從七個角度看這個行業</h2><p class="dev-intro">選擇一個角度，了解影響行業的因素，再試着回答問題。不同機構、地區及時期的情況可以不同；財務指標需要結合其他資料理解。</p><div class="angle-list">${cards}</div></section>`;
  root.querySelector('#dev-companies, #dev-world').insertAdjacentHTML('beforebegin', section);
  root.querySelector('.dev-nav').insertAdjacentHTML('afterbegin', '<a href="#industry-angles">七個觀察角度</a>');
})();
