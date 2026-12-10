(() => {
  const root = document.getElementById('micro-lab');
  if (!root) return;
  const setups = [
    { mode:'cut', title:'切出晶圓', prompt:'拖動線鋸，切出薄片。', note:'切片及研磨在此合成一個教學步驟。' },
    { mode:'film', title:'沉積薄膜', prompt:'調整薄膜厚度。', note:'厚度過薄或過厚都可能不符合設計要求；區間僅示意。' },
    { mode:'alignment', title:'塗光阻與光刻', prompt:'塗光阻、對準光罩、曝光，再顯影。', note:'以正性光阻為例；實際流程可能包括烘烤。顯影只移除部分光阻，下方材料留待下一步蝕刻。圖形並非實際比例。' },
    { mode:'etch', title:'蝕刻出圖案', prompt:'拖動滑桿，看材料被移除。', note:'圖示只表示選擇性移除材料，並非真實蝕刻速度。' },
    { mode:'implant', title:'離子植入', prompt:'掃過指定區域。', note:'離子種類與分布要按設計控制；顏色只作區分。' },
    { mode:'layers', title:'堆疊多層結構', prompt:'增加導線與絕緣層。', note:'這是 1–10 層的教學剖面，不代表真實晶片層數。' },
    { mode:'scan', title:'量測與檢查', prompt:'拖動探針掃描晶圓。', note:'實際檢測有多種方法；此圖不代表完整測試。' },
    { mode:'dice', title:'晶圓切割', prompt:'沿格線分開晶粒。', note:'晶圓上的晶粒先經測試，再按切割道分開。' },
    { mode:'package', title:'封裝晶粒', prompt:'讓保護外殼覆蓋晶粒。', note:'封裝也要建立電連接，外殼比例不是真實尺寸。' },
    { mode:'yield', title:'成品測試與良率', prompt:'掃描 50 顆示意晶粒。', note:'假設污染擴散令 17 顆額外失效：46/50（92%）變 29/50（58%）。這是算術練習；一顆灰塵不會固定造成這個跌幅。' }
  ];
  let contaminated = false;
  let playbackToken = 0;
  let playbackTimers = [];
  function stopPlayback() {
    playbackToken++;
    playbackTimers.forEach(clearTimeout);
    playbackTimers = [];
    root.dataset.playing = 'false';
  }
  function lithographyPicture() {
    return `<svg class="litho-diagram" viewBox="0 0 360 190" role="img" aria-label="光罩、正性光阻、薄膜與晶圓的剖面示意"><rect x="55" y="123" width="250" height="36" rx="4" fill="var(--stage-wafer)"/><rect x="55" y="112" width="250" height="11" fill="var(--stage-accent)"/><rect class="litho-resist-full" x="55" y="94" width="250" height="18" fill="var(--stage-photoresist)"/><path class="litho-resist-pattern" d="M55 94h25v18H55zm55 0h55v18h-55zm85 0h55v18h-55zm85 0h25v18h-25z" fill="var(--stage-photoresist)"/><g class="litho-exposed" fill="var(--stage-uv)"><rect x="80" y="94" width="30" height="18"/><rect x="165" y="94" width="30" height="18"/><rect x="250" y="94" width="30" height="18"/></g><g class="litho-rays" stroke="var(--stage-uv)" stroke-width="8" stroke-linecap="round"><path d="M95 55v36M180 55v36M265 55v36"/></g><g class="litho-mask"><rect x="55" y="36" width="250" height="19" rx="3" fill="var(--stage-stroke)"/><path d="M80 36h30v19H80zm85 0h30v19h-30zm85 0h30v19h-30z" fill="var(--stage-bg)"/></g></svg>`;
  }
  function lithographyStage(stage, notify = true) {
    root.dataset.stage = stage;
    if (stage === 'developed') root.dataset.playing = 'false';
    const slider = root.querySelector('input[type=range]');
    slider.disabled = stage === 'exposed' || stage === 'developed' || root.dataset.playing === 'true';
    root.querySelector('output').textContent = {
      uncoated:'先塗光阻，再對準光罩。',
      coated:`已塗光阻 · 對位偏移 ${Math.abs(Number(slider.value))} 格`,
      exposed:'已曝光 · 受光位置的正性光阻性質改變。',
      developed:'已顯影 · 受光位置的光阻移除，露出下方薄膜。'
    }[stage];
    root.querySelectorAll('[data-micro-action]').forEach(button => {
      button.disabled = root.dataset.playing === 'true' || (stage === 'developed' && !['develop','reset','replay'].includes(button.dataset.microAction));
    });
    if (stage === 'developed' && notify) {
      root.dispatchEvent(new CustomEvent('chip-micro-complete', { bubbles:true, detail:{mode:'alignment'} }));
    }
  }
  function picture(mode, value) {
    if (mode === 'cut') return `<svg viewBox="0 0 360 190" role="img" aria-label="線鋸切晶錠示意"><rect x="95" y="42" width="164" height="114" rx="24" fill="var(--stage-wafer)"/><ellipse cx="177" cy="42" rx="82" ry="22" fill="var(--stage-accent)" opacity=".65"/><path d="M${65 + value * 2.25} 20v150" stroke="var(--studio-warning)" stroke-width="5" stroke-dasharray="8 5"/>${value > 75 ? '<ellipse cx="278" cy="151" rx="48" ry="15" fill="var(--stage-accent)" opacity=".75"/>' : ''}</svg>`;
    if (mode === 'film') return `<svg viewBox="0 0 360 190" role="img" aria-label="薄膜厚度示意"><rect x="46" y="115" width="268" height="42" rx="4" fill="var(--stage-wafer)"/><rect x="46" y="${115 - value * .65}" width="268" height="${Math.max(1, value * .65)}" fill="${value >= 40 && value <= 70 ? 'var(--studio-success)' : 'var(--stage-accent)'}"/><path d="M46 89h268" stroke="var(--studio-success)" stroke-width="2" stroke-dasharray="6 5"/><text x="180" y="179" text-anchor="middle" fill="var(--stage-stroke)" font-size="13">${value < 40 ? '過薄' : value <= 70 ? '示意最佳區間' : '過厚'}</text></svg>`;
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
    if (mode === 'alignment') {
      root.style.setProperty('--mask-shift', `${value * 3}px`);
      root.querySelector('input[type=range]').setAttribute('aria-valuetext', `對位偏移 ${Math.abs(value)} 格`);
      if (root.dataset.stage === 'coated') lithographyStage('coated');
      return;
    }
    root.querySelector('.micro-preview').innerHTML = picture(mode, value);
    const descriptions = {
      cut:`已切入 ${value}%（示意）`, film:`厚度 ${value}% · ${value < 40 ? '過薄' : value <= 70 ? '示意最佳區間' : '過厚'}`,
      etch:`已顯露 ${value}% 的圖案`,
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
    if (root.dataset.mode !== 'alignment' || !action) return;
    if (action === 'reset') { stopPlayback(); root.querySelector('input[type=range]').value = '6'; draw(); lithographyStage('uncoated'); return; }
    if (action === 'replay') { window.ChipMicroLab.playLithography(); return; }
    if (action === 'coat' && root.dataset.stage === 'uncoated') lithographyStage('coated');
    if (action === 'expose') {
      if (root.dataset.stage !== 'coated' || Number(root.querySelector('input[type=range]').value) !== 0) root.querySelector('output').textContent = '請先塗光阻，再把對位偏移調至 0。';
      else lithographyStage('exposed');
    }
    if (action === 'develop') {
      if (root.dataset.stage === 'developed') return;
      if (root.dataset.stage !== 'exposed') root.querySelector('output').textContent = '請先完成對準及曝光，再顯影。';
      else lithographyStage('developed');
    }
  });
  window.ChipMicroLab = {
    render(index, done = false) {
      const setup = setups[index];
      if (!setup) return;
      if (setup.mode === 'alignment' && done && root.dataset.mode === 'alignment' && root.dataset.stage === 'developed') return;
      stopPlayback();
      root.hidden = false;
      root.dataset.mode = setup.mode;
      root.dataset.stage = setup.mode === 'alignment' ? (done ? 'developed' : 'uncoated') : '';
      const value = done ? (setup.mode === 'alignment' ? 0 : setup.mode === 'film' ? 55 : setup.mode === 'layers' ? 8 : 100) : (setup.mode === 'alignment' ? 6 : setup.mode === 'layers' ? 3 : 0);
      root.innerHTML = `<strong>${setup.title}</strong><div class="micro-preview"></div><label>${setup.prompt}<input type="range" min="${setup.mode === 'alignment' ? -10 : setup.mode === 'layers' ? 1 : 0}" max="${setup.mode === 'alignment' ? 10 : setup.mode === 'layers' ? 10 : 100}" value="${value}"></label>${setup.mode === 'alignment' ? '<div class="micro-actions"><button type="button" data-micro-action="coat">塗光阻</button><button type="button" data-micro-action="expose">UV 曝光</button><button type="button" data-micro-action="develop">顯影</button><button type="button" data-micro-action="reset">重新操作</button><button type="button" data-micro-action="replay">重播示範</button></div><div class="litho-legend"><span>光罩</span><span>正性光阻</span><span>薄膜</span><span>晶圓</span><span>UV 光</span></div>' : ''}${setup.mode === 'yield' ? `<label class="micro-toggle"><input type="checkbox" ${contaminated ? 'checked' : ''}>假設污染擴散</label>` : ''}<output aria-live="polite"></output><p class="micro-note">${setup.note}${setup.mode === 'alignment' ? ' <a href="https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made" target="_blank" rel="noopener noreferrer">ASML 製程說明 ↗</a>' : ''}</p>`;
      if (setup.mode === 'alignment') {
        root.querySelector('.micro-preview').innerHTML = lithographyPicture();
        lithographyStage(root.dataset.stage, false);
      }
      draw();
    },
    playLithography() {
      if (root.dataset.mode !== 'alignment' || root.dataset.playing === 'true') return;
      stopPlayback();
      const token = playbackToken;
      root.dataset.playing = 'true';
      const slider = root.querySelector('input[type=range]');
      slider.value = '6';
      root.dataset.stage = 'uncoated';
      draw();
      lithographyStage('uncoated');
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const frames = [
        () => lithographyStage('coated'),
        () => { slider.value = '0'; draw(); },
        () => lithographyStage('exposed'),
        () => lithographyStage('developed')
      ];
      if (reduced) frames.forEach(frame => frame());
      else frames.forEach((frame, i) => playbackTimers.push(setTimeout(() => {
        if (token === playbackToken && root.dataset.mode === 'alignment') frame();
      }, 400 + i * 1000)));
    },
    getYield() { return contaminated ? 58 : 92; }
  };
})();
