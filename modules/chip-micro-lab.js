(() => {
  const root = document.getElementById('micro-lab');
  if (!root) return;
  const setups = [
    { mode:'cut', title:'切出晶圓', prompt:'拖動線鋸，切出薄片。', note:'切片及研磨在此合成一個教學步驟。' },
    { mode:'film', title:'沉積薄膜', prompt:'調整薄膜厚度。', note:'厚度過薄或過厚都可能不符合設計要求；區間僅示意。' },
    { mode:'alignment', title:'塗光阻與光刻', prompt:'塗光阻、對準，再曝光。', note:'光刻會重複進行，這裏只畫一次示意。' },
    { mode:'etch', title:'蝕刻出圖案', prompt:'拖動滑桿，看材料被移除。', note:'圖示只表示選擇性移除材料，並非真實蝕刻速度。' },
    { mode:'implant', title:'離子植入', prompt:'掃過指定區域。', note:'離子種類與分布要按設計控制；顏色只作區分。' },
    { mode:'layers', title:'堆疊多層結構', prompt:'增加導線與絕緣層。', note:'這是 1–10 層的教學剖面，不代表真實晶片層數。' },
    { mode:'scan', title:'量測與檢查', prompt:'拖動探針掃描晶圓。', note:'實際檢測有多種方法；此圖不代表完整測試。' },
    { mode:'dice', title:'晶圓切割', prompt:'沿格線分開晶粒。', note:'晶圓上的晶粒先經測試，再按切割道分開。' },
    { mode:'package', title:'封裝晶粒', prompt:'讓保護外殼覆蓋晶粒。', note:'封裝也要建立電連接，外殼比例不是真實尺寸。' },
    { mode:'yield', title:'成品測試與良率', prompt:'掃描 50 顆示意晶粒。', note:'假設污染擴散令 17 顆額外失效：46/50（92%）變 29/50（58%）。這是算術練習；一顆灰塵不會固定造成這個跌幅。' }
  ];
  let contaminated = false;
  function picture(mode, value) {
    if (mode === 'cut') return `<svg viewBox="0 0 360 190" role="img" aria-label="線鋸切晶錠示意"><rect x="95" y="42" width="164" height="114" rx="24" fill="var(--stage-wafer)"/><ellipse cx="177" cy="42" rx="82" ry="22" fill="var(--stage-accent)" opacity=".65"/><path d="M${65 + value * 2.25} 20v150" stroke="var(--studio-warning)" stroke-width="5" stroke-dasharray="8 5"/>${value > 75 ? '<ellipse cx="278" cy="151" rx="48" ry="15" fill="var(--stage-accent)" opacity=".75"/>' : ''}</svg>`;
    if (mode === 'film') return `<svg viewBox="0 0 360 190" role="img" aria-label="薄膜厚度示意"><rect x="46" y="115" width="268" height="42" rx="4" fill="var(--stage-wafer)"/><rect x="46" y="${115 - value * .65}" width="268" height="${Math.max(1, value * .65)}" fill="${value >= 40 && value <= 70 ? 'var(--studio-success)' : 'var(--stage-accent)'}"/><path d="M46 89h268" stroke="var(--studio-success)" stroke-width="2" stroke-dasharray="6 5"/><text x="180" y="179" text-anchor="middle" fill="var(--stage-stroke)" font-size="13">${value < 40 ? '過薄' : value <= 70 ? '示意最佳區間' : '過厚'}</text></svg>`;
    if (mode === 'alignment') return `<svg viewBox="0 0 360 190" role="img" aria-label="光罩對準示意"><rect x="55" y="113" width="250" height="37" fill="var(--stage-wafer)"/><rect x="55" y="94" width="250" height="19" fill="${root.dataset.coated === 'true' ? 'var(--stage-photoresist)' : 'var(--studio-soft)'}"/><path d="M95 40v70M180 40v70M265 40v70" stroke="var(--stage-accent)" stroke-width="7"/><path d="M95 40v70M180 40v70M265 40v70" transform="translate(${value * 3} 0)" stroke="var(--studio-warning)" stroke-width="3" stroke-dasharray="8 6"/>${root.dataset.exposed === 'true' ? '<path d="M90 40v75M175 40v75M260 40v75" stroke="var(--stage-uv)" stroke-width="2"/>' : ''}</svg>`;
    if (mode === 'etch') return `<svg viewBox="0 0 360 190" role="img" aria-label="蝕刻前後對照"><rect x="48" y="75" width="264" height="90" fill="var(--stage-wafer)"/><path d="M48 75h68v42h40V75h48v42h40V75h68v90H48z" fill="var(--stage-accent)" style="clip-path:inset(0 ${100 - value}% 0 0)"/><path d="M${48 + value * 2.64} 48v120" stroke="var(--studio-warning)" stroke-width="3"/></svg>`;
    if (mode === 'implant') return `<svg viewBox="0 0 360 190" role="img" aria-label="離子束掃過指定區域"><rect x="45" y="110" width="270" height="54" fill="var(--stage-wafer)"/><rect x="63" y="115" width="${value * 2.34}" height="42" fill="var(--stage-accent)"/><path d="M${63 + value * 2.34} 28v79" stroke="var(--studio-warning)" stroke-width="7" stroke-linecap="round"/><path d="M115 55v48m-7-8 7 8 7-8M245 55v48m-7-8 7 8 7-8" stroke="var(--stage-uv)" stroke-width="3" fill="none"/></svg>`;
    if (mode === 'layers') return `<div class="micro-stack" role="img" aria-label="${value} 層示意">${Array.from({length:value}, (_, i) => `<span class="${i % 2 ? 'is-insulator' : 'is-wire'}" aria-hidden="true"></span>`).join('')}</div>`;
    if (mode === 'scan') return `<div class="micro-wafer" role="img" aria-label="掃描 ${value}% 的晶圓">${Array.from({length:50}, (_, i) => `<span class="${i < value / 2 ? 'is-good' : ''}" aria-hidden="true"></span>`).join('')}</div>`;
    if (mode === 'dice') return `<div class="micro-wafer is-dicing" role="img" aria-label="切割進度 ${value}%">${Array.from({length:50}, (_, i) => `<span style="transform:translate(${i % 2 ? value * .08 : -value * .08}px,${i % 3 ? value * .05 : -value * .05}px)" aria-hidden="true"></span>`).join('')}</div>`;
    if (mode === 'package') return `<div class="micro-section" role="img" aria-label="封裝覆蓋 ${value}%"><span>晶粒與連接</span><div class="micro-cover" style="width:${value}%">封裝外殼</div></div>`;
    const good = contaminated ? 29 : 46;
    return `<div class="micro-wafer" role="img" aria-label="假設 50 顆晶粒，${good} 顆合格">${Array.from({length:50}, (_, i) => `<span class="${i < value / 2 ? (i < good ? 'is-good' : 'is-bad') : ''}" aria-hidden="true"></span>`).join('')}</div>`;
  }
  function draw() {
    const mode = root.dataset.mode;
    const slider = root.querySelector('input[type=range]');
    if (!slider) return;
    const value = Number(slider.value);
    root.querySelector('.micro-preview').innerHTML = picture(mode, value);
    const descriptions = {
      cut:`已切入 ${value}%（示意）`, film:`厚度 ${value}% · ${value < 40 ? '過薄' : value <= 70 ? '示意最佳區間' : '過厚'}`,
      alignment:`對位偏移 ${Math.abs(value)} 格${root.dataset.exposed === 'true' ? ' · 已曝光' : ''}`, etch:`已顯露 ${value}% 的圖案`,
      implant:`已掃過 ${value}%`, layers:`${value} 層（教學示意）`, scan:`已掃描 ${value}%`, dice:`已分開 ${value}%`, package:`外殼覆蓋 ${value}%（示意）`,
      yield:`已掃描 ${value}% · 假設良率 ${contaminated ? '29 / 50＝58%' : '46 / 50＝92%'}`
    };
    root.querySelector('output').textContent = descriptions[mode];
    slider.setAttribute('aria-valuetext', descriptions[mode]);
  }
  root.addEventListener('input', draw);
  root.addEventListener('change', event => { if (event.target.matches('input[type=checkbox]')) contaminated = event.target.checked; draw(); });
  root.addEventListener('click', event => {
    const action = event.target.closest('[data-micro-action]')?.dataset.microAction;
    if (action === 'coat') { root.dataset.coated = 'true'; draw(); }
    if (action === 'expose') {
      if (root.dataset.coated === 'true' && Number(root.querySelector('input[type=range]').value) === 0) {
        root.dataset.exposed = 'true';
        draw();
      } else root.querySelector('output').textContent = '請先塗光阻，再把偏移調至 0。';
    }
  });
  window.ChipMicroLab = {
    render(index, done = false) {
      const setup = setups[index];
      if (!setup) return;
      root.hidden = false;
      root.dataset.mode = setup.mode;
      root.dataset.coated = done ? 'true' : 'false';
      root.dataset.exposed = done ? 'true' : 'false';
      const value = done ? (setup.mode === 'alignment' ? 0 : setup.mode === 'film' ? 55 : setup.mode === 'layers' ? 8 : 100) : (setup.mode === 'alignment' ? 6 : setup.mode === 'layers' ? 3 : 0);
      root.innerHTML = `<strong>${setup.title}</strong><div class="micro-preview"></div><label>${setup.prompt}<input type="range" min="${setup.mode === 'alignment' ? -10 : setup.mode === 'layers' ? 1 : 0}" max="${setup.mode === 'alignment' ? 10 : setup.mode === 'layers' ? 10 : 100}" value="${value}"></label>${setup.mode === 'alignment' ? '<div class="micro-actions"><button type="button" data-micro-action="coat">塗光阻</button><button type="button" data-micro-action="expose">UV 曝光</button></div>' : ''}${setup.mode === 'yield' ? `<label class="micro-toggle"><input type="checkbox" ${contaminated ? 'checked' : ''}>假設污染擴散</label>` : ''}<output aria-live="polite"></output><p class="micro-note">${setup.note}</p>`;
      draw();
    },
    getYield() { return contaminated ? 58 : 92; }
  };
})();
