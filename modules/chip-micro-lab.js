(() => {
  const root = document.getElementById('micro-lab');
  if (!root) return;
  const setups = [
    { mode:'cut', title:'切出晶圓', graphic:'推動線鋸', prompt:'拖動線鋸，切出薄片。', note:'切片及研磨在此合成一個教學步驟。', start:0, target:95, phases:['晶錠待切','線鋸切片','薄片出現'] },
    { mode:'film', title:'沉積薄膜', graphic:'增加薄膜厚度', prompt:'調整薄膜厚度。', note:'厚度過薄或過厚都可能不符合設計要求；區間僅示意。', start:0, target:55, phases:['表面待沉積','薄膜漸厚','進入目標區間'] },
    { mode:'alignment', title:'塗光阻與光刻', prompt:'塗光阻、對準光罩、曝光，再顯影。', note:'以正性光阻為例；實際流程可能包括烘烤。顯影只移除部分光阻，下方材料留待下一步蝕刻。圖形並非實際比例。', phases:['塗光阻','對準光罩','UV 曝光','顯影'] },
    { mode:'etch', title:'蝕刻出圖案', graphic:'移除暴露薄膜', prompt:'拖動滑桿，看材料被移除。', note:'圖示只表示選擇性移除材料，並非真實蝕刻速度。', start:0, target:100, phases:['光阻圖案保護','移除暴露薄膜','留下材料圖案'] },
    { mode:'implant', title:'離子植入', graphic:'掃過植入區域', prompt:'掃過指定區域。', note:'離子種類與分布要按設計控制；顏色只作區分。', start:0, target:100, phases:['指定植入區','離子束掃過','局部性質改變'] },
    { mode:'layers', title:'堆疊多層結構', graphic:'加入導線與絕緣層', prompt:'增加導線與絕緣層。', note:'這是 1–10 層的教學剖面，不代表真實晶片層數。', start:3, target:8, phases:['已有底層','逐層加入材料','多層連線'] },
    { mode:'scan', title:'量測與檢查', graphic:'移動量測探針', prompt:'拖動探針掃描晶圓。', note:'實際檢測有多種方法；此圖不代表完整測試。', start:0, target:100, phases:['準備量測','逐區掃描','記錄已檢區域'] },
    { mode:'dice', title:'晶圓測試與切割', graphic:'沿切割道分開晶粒', prompt:'先看探針測試，再沿切割道分開晶粒。', note:'晶圓上的晶粒先經測試，再按切割道分開；圖中數量與間距僅作示意。', start:0, target:100, phases:['晶圓探針測試','沿切割道分開','獨立晶粒'] },
    { mode:'package', title:'封裝晶粒', graphic:'蓋上保護外殼', prompt:'讓保護外殼覆蓋晶粒。', note:'封裝也要建立電連接，外殼比例不是真實尺寸。', start:0, target:100, phases:['晶粒與連接','外殼漸覆蓋','封裝保護'] },
    { mode:'yield', title:'成品測試與良率', graphic:'測試成品晶片', prompt:'測試 50 顆已封裝晶片（示意）。', note:'假設前段污染令 17 顆額外失效，封裝後測試發現：46/50（92%）變 29/50（58%）。這是算術練習；一顆灰塵不會固定造成這個跌幅。', start:0, target:100, phases:['待測成品','逐顆測試','示意良率'] }
  ];
  let contaminated = false;
  let playbackToken = 0;
  let playbackTimers = [];
  let animationFrame = 0;
  function stopPlayback() {
    playbackToken++;
    playbackTimers.forEach(clearTimeout);
    playbackTimers = [];
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    root.dataset.playing = 'false';
    root.querySelector('output')?.setAttribute('aria-live', 'polite');
  }
  document.addEventListener('reading-viewchange', event => {
    if (event.detail.id === 'lab' || root.dataset.playing !== 'true') return;
    stopPlayback();
    if (root.dataset.mode === 'alignment') {
      lithographyStage(root.dataset.stage, false);
      return;
    }
    root.querySelector('input[type=range]').disabled = false;
    root.querySelectorAll('[data-micro-action]').forEach(button => button.disabled = false);
    draw();
  });
  function showPhases(doneCount) {
    root.querySelectorAll('.micro-phase').forEach((phase, index) => {
      phase.classList.toggle('is-done', index < doneCount);
      if (index === doneCount) phase.setAttribute('aria-current', 'step');
      else phase.removeAttribute('aria-current');
    });
  }
  function completeStep() {
    if (root.dataset.completed === 'true') return;
    root.dataset.completed = 'true';
    updateGraphicLabel('重新操作');
    showPhases(root.querySelectorAll('.micro-phase').length);
    root.dispatchEvent(new CustomEvent('chip-micro-complete', { bubbles:true, detail:{index:Number(root.dataset.microStep), mode:root.dataset.mode} }));
  }
  function reachedTarget(mode, value) {
    return mode === 'film' ? value >= 40 && value <= 70 : mode === 'layers' ? value >= 7 : value >= 90;
  }
  function updateGraphicLabel(action) {
    const graphic = root.querySelector('[data-chip-graphic]');
    const playing = root.dataset.playing === 'true';
    if (playing) graphic.setAttribute('aria-disabled', 'true');
    else graphic.removeAttribute('aria-disabled');
    graphic.querySelector('.micro-preview-action').textContent = playing ? '正在播放示範' : `點圖 · ${action}`;
  }
  function lithographyPicture() {
    return `<svg class="litho-diagram" viewBox="0 0 360 190" role="img" aria-label="光罩、正性光阻、薄膜與晶圓的剖面示意"><rect x="55" y="123" width="250" height="36" rx="4" fill="var(--stage-wafer)"/><rect x="55" y="112" width="250" height="11" fill="var(--stage-accent)"/><rect class="litho-resist-full" x="55" y="94" width="250" height="18" fill="var(--stage-photoresist)"/><path class="litho-resist-pattern" d="M55 94h25v18H55zm55 0h55v18h-55zm85 0h55v18h-55zm85 0h25v18h-25z" fill="var(--stage-photoresist)"/><g class="litho-exposed" fill="var(--stage-uv)"><rect x="80" y="94" width="30" height="18"/><rect x="165" y="94" width="30" height="18"/><rect x="250" y="94" width="30" height="18"/></g><g class="litho-rays" stroke="var(--stage-uv)" stroke-width="8" stroke-linecap="round"><path d="M95 55v36M180 55v36M265 55v36"/></g><g class="litho-mask"><rect x="55" y="36" width="250" height="19" rx="3" fill="var(--stage-stroke)"/><path d="M80 36h30v19H80zm85 0h30v19h-30zm85 0h30v19h-30z" fill="var(--stage-bg)"/></g></svg>`;
  }
  function lithographyStage(stage, notify = true) {
    root.dataset.stage = stage;
    if (stage === 'developed') root.dataset.playing = 'false';
    const slider = root.querySelector('input[type=range]');
    slider.disabled = stage === 'exposed' || stage === 'developed' || root.dataset.playing === 'true';
    const output = root.querySelector('output');
    if (stage === 'developed') output.setAttribute('aria-live', 'polite');
    output.textContent = {
      uncoated:'先塗光阻，再對準光罩。',
      coated:`已塗光阻 · 對位偏移 ${Math.abs(Number(slider.value))} 格`,
      exposed:'已曝光 · 受光位置的正性光阻性質改變。',
      developed:'已顯影 · 受光位置的光阻移除，露出下方薄膜。'
    }[stage];
    root.querySelectorAll('[data-micro-action]').forEach(button => {
      button.disabled = root.dataset.playing === 'true' || (stage === 'developed' && !['develop','reset','replay'].includes(button.dataset.microAction));
    });
    const offset = Number(slider.value);
    updateGraphicLabel({uncoated:'塗上光阻', coated:offset ? '對準光罩' : 'UV 曝光', exposed:'顯影', developed:'重新操作'}[stage]);
    showPhases(stage === 'uncoated' ? 0 : stage === 'coated' ? (offset === 0 ? 2 : 1) : stage === 'exposed' ? 3 : 4);
    if (stage === 'developed' && notify) completeStep();
  }
  function picture(mode, value) {
    if (mode === 'cut') return `<svg viewBox="0 0 360 190" role="img" aria-label="線鋸切晶錠示意"><rect x="95" y="42" width="164" height="114" rx="24" fill="var(--stage-wafer)"/><ellipse cx="177" cy="42" rx="82" ry="22" fill="var(--stage-accent)" opacity=".65"/><path d="M${65 + value * 2.25} 20v150" stroke="var(--studio-warning)" stroke-width="5" stroke-dasharray="8 5"/>${value > 75 ? '<ellipse cx="278" cy="151" rx="48" ry="15" fill="var(--stage-accent)" opacity=".75"/>' : ''}</svg>`;
    if (mode === 'film') return `<svg viewBox="0 0 360 190" role="img" aria-label="薄膜厚度示意"><rect x="46" y="115" width="268" height="42" rx="4" fill="var(--stage-wafer)"/><rect x="46" y="${115 - value * .65}" width="268" height="${Math.max(1, value * .65)}" fill="${value >= 40 && value <= 70 ? 'var(--studio-success)' : 'var(--stage-accent)'}"/><path d="M46 89h268" stroke="var(--studio-success)" stroke-width="2" stroke-dasharray="6 5"/><text x="180" y="179" text-anchor="middle" fill="var(--stage-stroke)" font-size="13">${value < 40 ? '過薄' : value <= 70 ? '示意最佳區間' : '過厚'}</text></svg>`;
    if (mode === 'etch') return `<svg viewBox="0 0 360 190" role="img" aria-label="光阻遮罩保護部分位置，蝕刻逐漸移除其餘薄膜，進度 ${value}%"><rect x="48" y="75" width="264" height="90" fill="var(--stage-wafer)"/><path d="M48 75h68v42h40V75h48v42h40V75h68v90H48z" fill="var(--stage-accent)" style="clip-path:inset(0 ${100 - value}% 0 0)"/><path d="M48 70h68v12H48zm108 0h48v12h-48zm88 0h68v12h-68z" fill="var(--stage-photoresist)" opacity="${Math.min(1, (100 - value) / 10)}"/><path d="M${48 + value * 2.64} 48v120" stroke="var(--studio-warning)" stroke-width="3"/></svg>`;
    if (mode === 'implant') return `<svg viewBox="0 0 360 190" role="img" aria-label="離子束掃過指定區域"><rect x="45" y="110" width="270" height="54" fill="var(--stage-wafer)"/><rect x="63" y="115" width="${value * 2.34}" height="42" fill="var(--stage-accent)"/><path d="M${63 + value * 2.34} 28v79" stroke="var(--studio-warning)" stroke-width="7" stroke-linecap="round"/><path d="M115 55v48m-7-8 7 8 7-8M245 55v48m-7-8 7 8 7-8" stroke="var(--stage-uv)" stroke-width="3" fill="none"/></svg>`;
    if (mode === 'layers') return `<span class="micro-stack" role="img" aria-label="${value} 層示意">${Array.from({length:value}, (_, i) => `<span class="${i % 2 ? 'is-insulator' : 'is-wire'}" aria-hidden="true"></span>`).join('')}</span>`;
    if (mode === 'scan') return `<svg viewBox="0 0 360 190" role="img" aria-label="量測晶圓上的示意結構，掃描進度 ${value}%"><rect x="50" y="116" width="260" height="40" rx="4" fill="var(--stage-wafer)"/><path d="M50 116h50V88h44v28h42V74h48v42h76" fill="none" stroke="var(--stage-accent)" stroke-width="12"/><path d="M${58 + value * 2.4} 47v112" stroke="var(--studio-warning)" stroke-width="3" stroke-dasharray="6 5"/><circle cx="${78 + value * 2.1}" cy="75" r="23" fill="none" stroke="var(--stage-uv)" stroke-width="5"/></svg>`;
    if (mode === 'dice') {
      const split = Math.max(0, (value - 35) / 65);
      const dies = Array.from({length:16}, (_, i) => {
        const col = i % 4, row = Math.floor(i / 4);
        return `<rect x="${95 + col * 43 + (col - 1.5) * split * 7}" y="${60 + row * 26 + (row - 1.5) * split * 5}" width="36" height="20" rx="2" fill="var(--stage-accent)"/>`;
      }).join('');
      const tool = value < 35
        ? `<path d="M${73 + value * 5.7} 20v44" stroke="var(--stage-copper)" stroke-width="5" stroke-linecap="round"/>`
        : `<path d="M${78 + split * 204} 45v117" stroke="var(--studio-warning)" stroke-width="4" stroke-dasharray="7 5"/>`;
      return `<svg viewBox="0 0 360 190" role="img" aria-label="先以探針測試晶圓，再沿切割道分開晶粒，示意進度 ${value}%"><circle cx="180" cy="99" r="88" fill="var(--stage-wafer)" opacity=".38"/>${dies}${tool}</svg>`;
    }
    if (mode === 'package') return `<svg viewBox="0 0 360 190" role="img" aria-label="晶粒、電連接及保護外殼示意，外殼就位 ${value}%"><rect x="62" y="128" width="236" height="18" rx="3" fill="var(--stage-stroke)"/><path d="M76 146v15m35-15v15m138-15v15m35-15v15" stroke="var(--stage-copper)" stroke-width="8"/><path d="M145 99Q117 96 108 128m107-29q28-3 37 29" fill="none" stroke="var(--stage-copper)" stroke-width="4"/><rect x="145" y="94" width="70" height="34" rx="3" fill="var(--stage-accent)"/><path d="M94 128V75q0-11 12-11h148q12 0 12 11v53" transform="translate(0 -${(100 - value) * .55})" fill="none" stroke="var(--stage-wafer)" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const good = contaminated ? 29 : 46;
    return `<span class="micro-wafer is-packaged" role="img" aria-label="假設測試 50 顆已封裝晶片，${good} 顆合格">${Array.from({length:50}, (_, i) => `<span class="${i < value / 2 ? (i < good ? 'is-good' : 'is-bad') : ''}" aria-hidden="true"></span>`).join('')}</span>`;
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
    root.querySelector('.micro-preview-art').innerHTML = picture(mode, value);
    const descriptions = {
      cut:`已切入 ${value}%（示意）`, film:`厚度 ${value}% · ${value < 40 ? '過薄' : value <= 70 ? '示意最佳區間' : '過厚'}`,
      etch:`已顯露 ${value}% 的圖案`,
      implant:`已掃過 ${value}%`, layers:`${value} 層（教學示意）`, scan:`已掃描 ${value}%`, dice:value < 35 ? `晶圓探針測試示意 ${Math.round(value / 35 * 100)}%` : `已分開 ${Math.round((value - 35) / 65 * 100)}% 的晶粒（示意）`, package:`外殼覆蓋 ${value}%（示意）`,
      yield:`已測試 ${value}% · 假設良率 ${contaminated ? '29 / 50＝58%' : '46 / 50＝92%'}`
    };
    root.querySelector('output').textContent = descriptions[mode];
    slider.setAttribute('aria-valuetext', descriptions[mode]);
    const setup = setups[Number(root.dataset.microStep)];
    let graphicAction = setup.graphic;
    if (reachedTarget(mode, value)) graphicAction = root.dataset.completed === 'true' ? '重新操作' : '確認這一步';
    else if (mode === 'film' && value > 70) graphicAction = '調薄至目標區間';
    else if (mode === 'dice' && value === setup.start) graphicAction = '用探針測試晶粒';
    updateGraphicLabel(graphicAction);
    const fraction = (value - setup.start) / (setup.target - setup.start);
    const phase = mode === 'dice' ? (value < 35 ? 0 : value < 80 ? 1 : 2) : fraction <= 0 ? 0 : fraction < .5 ? 1 : 2;
    showPhases(root.dataset.completed === 'true' && reachedTarget(mode, value) ? 3 : phase);
  }
  function changeSlider(slider) {
    draw();
    if (root.dataset.mode !== 'alignment' && root.dataset.playing !== 'true' && reachedTarget(root.dataset.mode, Number(slider.value))) completeStep();
  }
  function resetGraphic() {
    stopPlayback();
    const slider = root.querySelector('input[type=range]');
    const { mode, start } = setups[Number(root.dataset.microStep)];
    slider.value = mode === 'alignment' ? '6' : String(start);
    slider.disabled = false;
    root.querySelectorAll('[data-micro-action]').forEach(button => button.disabled = false);
    if (mode === 'alignment') lithographyStage('uncoated');
    draw();
  }
  function advanceGraphic() {
    if (root.dataset.playing === 'true') return;
    const { mode, start, target } = setups[Number(root.dataset.microStep)];
    const slider = root.querySelector('input[type=range]');
    const value = Number(slider.value);
    if (mode === 'alignment') {
      switch (root.dataset.stage) {
        case 'uncoated': lithographyStage('coated'); break;
        case 'coated':
          if (value === 0) lithographyStage('exposed');
          else { slider.value = '0'; draw(); }
          break;
        case 'exposed': lithographyStage('developed'); break;
        case 'developed': resetGraphic(); break;
      }
      return;
    }
    if (reachedTarget(mode, value)) {
      if (root.dataset.completed === 'true') resetGraphic();
      else completeStep();
      return;
    }
    const stops = mode === 'dice' ? [25, 62, target] : [Math.floor(start + (target - start) * .45), target];
    slider.value = String(stops.find(stop => stop > value) ?? target);
    changeSlider(slider);
  }
  root.addEventListener('input', event => {
    if (event.target.matches('input[type=range]')) changeSlider(event.target);
  });
  root.addEventListener('change', event => { if (event.target.matches('input[type=checkbox]')) contaminated = event.target.checked; draw(); });
  root.addEventListener('click', event => {
    if (event.target.closest('[data-chip-graphic]')) { advanceGraphic(); return; }
    const action = event.target.closest('[data-micro-action]')?.dataset.microAction;
    if (!action) return;
    if (action === 'reset') { resetGraphic(); return; }
    if (action === 'replay') { window.ChipMicroLab.play(); return; }
    if (root.dataset.mode !== 'alignment') return;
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
      if (done && root.dataset.microStep === String(index) && root.dataset.completed === 'true' && root.dataset.playing !== 'true') return;
      stopPlayback();
      root.hidden = false;
      root.dataset.microStep = String(index);
      root.dataset.mode = setup.mode;
      root.dataset.completed = String(done);
      root.dataset.stage = setup.mode === 'alignment' ? (done ? 'developed' : 'uncoated') : '';
      const value = done ? (setup.mode === 'alignment' ? 0 : setup.target) : (setup.mode === 'alignment' ? 6 : setup.start);
      const phases = `<ol class="micro-phases" aria-label="本工序的示意階段">${setup.phases.map(label => `<li class="micro-phase">${label}</li>`).join('')}</ol>`;
      const actions = setup.mode === 'alignment'
        ? '<div class="micro-actions"><button type="button" data-micro-action="coat">塗光阻</button><button type="button" data-micro-action="expose">UV 曝光</button><button type="button" data-micro-action="develop">顯影</button><button type="button" data-micro-action="reset">重新操作</button><button type="button" data-micro-action="replay">重播示範</button></div><div class="litho-legend"><span>光罩</span><span>正性光阻</span><span>薄膜</span><span>晶圓</span><span>UV 光</span></div>'
        : '<div class="micro-actions"><button type="button" data-micro-action="reset">重新操作</button><button type="button" data-micro-action="replay">重播示範</button></div>';
      root.innerHTML = `<strong>${setup.title}</strong><button class="micro-preview" type="button" data-chip-graphic aria-describedby="chip-micro-status"><span class="micro-preview-art" aria-hidden="true"></span><span class="micro-preview-action"></span></button>${phases}<label>${setup.prompt}<input type="range" min="${setup.mode === 'alignment' ? -10 : setup.mode === 'layers' ? 1 : 0}" max="${setup.mode === 'alignment' ? 10 : setup.mode === 'layers' ? 10 : 100}" value="${value}"></label>${actions}${setup.mode === 'yield' ? `<label class="micro-toggle"><input type="checkbox" ${contaminated ? 'checked' : ''}>假設污染擴散</label>` : ''}<output id="chip-micro-status" aria-live="polite"></output><p class="micro-note">${setup.note}${setup.mode === 'alignment' ? ' <a href="https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made" target="_blank" rel="noopener noreferrer">ASML 製程說明 ↗</a>' : ''}</p>`;
      if (setup.mode === 'alignment') {
        root.querySelector('.micro-preview-art').innerHTML = lithographyPicture();
        lithographyStage(root.dataset.stage, false);
      }
      draw();
    },
    play() {
      const index = Number(root.dataset.microStep);
      const setup = setups[index];
      if (!setup || root.dataset.playing === 'true') return;
      if (setup.mode === 'alignment') { window.ChipMicroLab.playLithography(); return; }
      stopPlayback();
      const token = playbackToken;
      const slider = root.querySelector('input[type=range]');
      root.dataset.playing = 'true';
      root.querySelector('output').setAttribute('aria-live', 'off');
      slider.value = String(setup.start);
      draw();
      slider.disabled = true;
      root.querySelectorAll('[data-micro-action]').forEach(button => button.disabled = true);
      const finish = () => {
        if (token !== playbackToken) return;
        root.dataset.playing = 'false';
        root.querySelector('output').setAttribute('aria-live', 'polite');
        slider.disabled = false;
        root.querySelectorAll('[data-micro-action]').forEach(button => button.disabled = false);
        slider.value = String(setup.target);
        draw();
        completeStep();
      };
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
      const started = window.performance.now();
      const frame = now => {
        if (token !== playbackToken || root.dataset.microStep !== String(index)) return;
        const fraction = Math.min(1, (now - started) / 3200);
        const value = Math.round(setup.start + (setup.target - setup.start) * fraction);
        if (Number(slider.value) !== value) { slider.value = String(value); draw(); }
        if (fraction < 1) animationFrame = window.requestAnimationFrame(frame);
        else { animationFrame = 0; finish(); }
      };
      animationFrame = window.requestAnimationFrame(frame);
    },
    playLithography() {
      if (root.dataset.mode !== 'alignment' || root.dataset.playing === 'true') return;
      stopPlayback();
      const token = playbackToken;
      root.dataset.playing = 'true';
      root.querySelector('output').setAttribute('aria-live', 'off');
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
