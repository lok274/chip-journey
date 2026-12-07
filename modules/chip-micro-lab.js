(() => {
  const root = document.getElementById('micro-lab');
  if (!root) return;

  const setups = {
    2: { mode:'alignment', title:'光刻對準', start:6, note:'把滑桿移到 0，讓橙色曝光線對準藍色目標線。線條只示意位置。' },
    3: { mode:'alignment', title:'蝕刻對位', start:-5, note:'把滑桿移到 0，看看遮罩與目標位置如何重合。' },
    5: { mode:'layers', title:'堆疊導線與絕緣層', start:3, note:'這是 1–10 層的教學剖面；真實層數因設計而異。' },
    6: { mode:'yield', title:'良率與污染情境', note:'假設 50 顆晶粒，污染擴散令另外 17 顆失效。數字只用來練習良率計算；一顆灰塵不必然造成這個結果。' },
    8: { mode:'package', title:'晶粒與封裝剖面', start:45, note:'拖動外殼比例，比較內部晶粒與保護外殼；比例不代表真實尺寸。' }
  };

  function draw() {
    const mode = root.dataset.mode;
    if (mode === 'yield') {
      const contaminated = root.querySelector('input[type=checkbox]').checked;
      const good = contaminated ? 29 : 46;
      root.querySelector('.micro-preview').innerHTML = `<div class="micro-wafer" role="img" aria-label="50 顆示意晶粒，${good} 顆合格">${Array.from({ length:50 }, (_, i) => `<span class="${i < good ? 'is-good' : 'is-bad'}" aria-hidden="true"></span>`).join('')}</div>`;
      root.querySelector('output').textContent = `${good} / 50 合格＝${good * 2}%`;
      return;
    }
    const value = Number(root.querySelector('input[type=range]').value);
    const preview = root.querySelector('.micro-preview');
    if (mode === 'alignment') {
      preview.innerHTML = `<svg viewBox="0 0 220 68" role="img" aria-label="目標線與曝光線相差 ${Math.abs(value)} 個示意格"><path d="M50 8v52M110 8v52M170 8v52" stroke="var(--stage-accent)" stroke-width="7"/><path d="M50 8v52M110 8v52M170 8v52" transform="translate(${value * 4} 0)" stroke="var(--studio-warning)" stroke-width="3" stroke-dasharray="8 6"/></svg>`;
      root.querySelector('output').textContent = `示意偏移 ${Math.abs(value)} 格`;
    } else if (mode === 'layers') {
      preview.innerHTML = `<div class="micro-stack" role="img" aria-label="${value} 層導線和絕緣層示意">${Array.from({ length:value }, (_, i) => `<span class="${i % 2 ? 'is-insulator' : 'is-wire'}" aria-hidden="true"></span>`).join('')}</div>`;
      root.querySelector('output').textContent = `${value} 層（示意）`;
    } else if (mode === 'package') {
      preview.innerHTML = `<div class="micro-section" role="img" aria-label="晶粒外有約 ${value}% 的封裝覆蓋示意"><span>晶粒</span><div class="micro-cover" style="width:${value}%">封裝外殼</div></div>`;
      root.querySelector('output').textContent = `外殼覆蓋 ${value}%（示意）`;
    }
  }

  root.addEventListener('input', draw);
  root.addEventListener('change', draw);
  window.ChipMicroLab = {
    render(index) {
      const setup = setups[index];
      root.hidden = !setup;
      if (!setup) { root.innerHTML = ''; return; }
      root.dataset.mode = setup.mode;
      root.innerHTML = `<strong>${setup.title}</strong><div class="micro-preview"></div>${setup.mode === 'yield'
        ? '<label class="micro-toggle"><input type="checkbox">模擬污染擴散</label>'
        : `<label>${setup.mode === 'alignment' ? '調整對位（0 為重合）' : '調整示意參數'}<input type="range" min="${setup.mode === 'alignment' ? -10 : setup.mode === 'layers' ? 1 : 0}" max="${setup.mode === 'alignment' ? 10 : setup.mode === 'layers' ? 10 : 100}" value="${setup.start}"></label>`}
        <output aria-live="polite"></output><p class="micro-note">${setup.note}</p>`;
      draw();
    }
  };
})();
