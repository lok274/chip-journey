(() => {
  const root = document.getElementById('micro-lab');
  if (!root) return;
  const setups = [
    { mode:'cut', title:'切出晶圓', graphic:'推動線鋸', prompt:'線鋸和薄片位置', note:'切片及研磨在此合成一個教學步驟。', start:0, target:95, phases:['晶錠待切','線鋸切片','薄片出現'] },
    { mode:'film', title:'沉積薄膜', graphic:'增加薄膜厚度', prompt:'薄膜厚度', note:'厚度過薄或過厚都可能不符合設計要求；區間僅示意。', start:0, target:55, phases:['表面待沉積','薄膜漸厚','進入目標區間'] },
    { mode:'alignment', title:'塗光阻與光刻', prompt:'光罩對位偏移', note:'示意以旋轉方式把正性光阻鋪開。實際流程可能包括烘烤。顯影移除受光的光阻，下方薄膜留待下一步蝕刻。', phases:['塗光阻','對準光罩','UV 曝光','顯影'] },
    { mode:'etch', title:'蝕刻出圖案', graphic:'移除暴露薄膜', prompt:'移除薄膜的程度', note:'圖示只表示選擇性移除材料，並非真實蝕刻速度。', start:0, target:100, phases:['光阻圖案保護','移除暴露薄膜','留下材料圖案'] },
    { mode:'implant', title:'離子植入', graphic:'掃過植入區域', prompt:'離子束位置', note:'離子種類與分布要按設計控制；顏色只作區分。', start:0, target:100, phases:['指定植入區','離子束掃過','局部性質改變'] },
    { mode:'layers', title:'堆疊多層結構', graphic:'加入導線與絕緣層', prompt:'目前材料層數', note:'這是 1–10 層的教學剖面，不代表真實晶片層數。', start:3, target:8, phases:['已有底層','逐層加入材料','多層連線'] },
    { mode:'scan', title:'量測與檢查', graphic:'移動量測探針', prompt:'量測探針位置', note:'實際檢測有多種方法；此圖不代表完整測試。', start:0, target:100, phases:['準備量測','逐區掃描','記錄已檢區域'] },
    { mode:'dice', title:'晶圓測試與切割', graphic:'沿切割道分開晶粒', prompt:'探針測試及切割進度', note:'晶圓上的晶粒先經測試，再按切割道分開；圖中數量與間距僅作示意。', start:0, target:100, phases:['晶圓探針測試','沿切割道分開','獨立晶粒'] },
    { mode:'package', title:'封裝晶粒', graphic:'蓋上保護外殼', prompt:'保護外殼位置', note:'封裝也要建立電連接，外殼比例不是真實尺寸。', start:0, target:100, phases:['晶粒與連接','外殼漸覆蓋','封裝保護'] },
    { mode:'yield', title:'成品測試與良率', graphic:'測試成品晶片', prompt:'探針測試進度', note:'假設前段污染令 17 顆額外失效，封裝後測試發現：46/50（92%）變 29/50（58%）。這是算術練習；一顆灰塵不會固定造成這個跌幅。', start:0, target:100, phases:['待測成品','逐顆測試','示意良率'] }
  ];
  let contaminated = false;
  let playbackToken = 0;
  let animationFrame = 0;
  let gesture;
  let suppressGraphicClick = false;
  function stopPlayback() {
    playbackToken++;
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    root.dataset.playing = 'false';
    delete root.dataset.motion;
    const slider = root.querySelector('input[type=range]');
    if (!slider) return;
    root.querySelector('output').setAttribute('aria-live', 'polite');
    slider.disabled = false;
    root.querySelectorAll('[data-micro-action]').forEach(button => {
      button.disabled = false;
      button.removeAttribute('aria-disabled');
    });
    clearLithographyMotion();
  }
  function suspend() {
    cancelGesture();
    if (root.dataset.playing !== 'true') return;
    stopPlayback();
    if (root.dataset.mode === 'alignment') lithographyStage(root.dataset.stage, false);
    draw();
  }
  document.addEventListener('reading-viewchange', event => { if (event.detail.id !== 'lab') suspend(); });
  root.addEventListener('labmodechange', event => { if (!event.detail.visible) suspend(); });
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
    return mode === 'film' ? value >= 40 && value <= 70 : value >= setups[Number(root.dataset.microStep)].target;
  }
  function updateGraphicLabel(action) {
    const graphic = root.querySelector('[data-chip-graphic]');
    const playing = root.dataset.playing === 'true';
    if (playing) graphic.setAttribute('aria-disabled', 'true');
    else graphic.removeAttribute('aria-disabled');
    const art = graphic.querySelector('.micro-preview-art');
    const slider = root.querySelector('input[type=range]');
    const operation = playing || slider.disabled ? null : gestureSpec(root.dataset.mode, Number(slider.value));
    if (operation) art.dataset.chipDrag = operation.axis;
    else delete art.dataset.chipDrag;
    graphic.querySelector('.micro-preview-action').textContent = playing ? '正在操作' :
      operation ? operation.label : `點圖 · ${action}`;
  }
  function lithographyPicture() {
    return `<svg class="litho-diagram" viewBox="0 0 360 190" role="img" aria-label="光罩、正性光阻、薄膜與晶圓的剖面示意">
      <rect x="55" y="123" width="250" height="36" rx="4" fill="var(--stage-wafer)"/>
      <rect x="55" y="112" width="250" height="11" fill="var(--stage-accent)"/>
      <rect class="litho-resist-full" style="transition:none" x="55" y="94" width="250" height="18" fill="var(--stage-photoresist)"/>
      <path class="litho-resist-pattern" style="transition:none" d="M55 94h25v18H55zm55 0h55v18h-55zm85 0h55v18h-55zm85 0h25v18h-25z" fill="var(--stage-photoresist)"/>
      <g class="litho-exposed" style="transition:none" fill="var(--stage-uv)"><rect x="80" y="94" width="30" height="18"/><rect x="165" y="94" width="30" height="18"/><rect x="250" y="94" width="30" height="18"/></g>
      <path data-litho-guide d="M95 62v24M180 62v24M265 62v24" stroke="var(--stage-stroke)" stroke-width="2" stroke-dasharray="3 3" opacity="0"/>
      <g class="litho-rays" style="animation:none" stroke="var(--stage-uv)" stroke-width="5" stroke-linecap="round"><path d="M95 55v36M180 55v36M265 55v36"/></g>
      <g data-chip-part="coating-head" opacity="0" transform="translate(125 0)"><path d="M48 70h14l-3 13h-8z" fill="var(--stage-stroke)"/><path d="M55 84q-8 10 0 10t0-10" fill="var(--stage-photoresist)"/></g>
      <g data-chip-part="resist-fragments" opacity="0" fill="var(--stage-photoresist)"><circle cx="88" cy="99" r="3"/><circle cx="102" cy="91" r="2"/><circle cx="176" cy="98" r="3"/><circle cx="187" cy="92" r="2"/><circle cx="260" cy="100" r="3"/><circle cx="274" cy="94" r="2"/></g>
      <g class="litho-mask"><rect x="55" y="36" width="250" height="19" rx="3" fill="var(--stage-stroke)"/><path d="M80 36h30v19H80zm85 0h30v19h-30zm85 0h30v19h-30z" fill="var(--stage-bg)"/></g>
    </svg>`;
  }
  function lithographyStage(stage, notify = true) {
    root.dataset.stage = stage;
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
    root.querySelector('[data-litho-guide]').setAttribute('opacity', stage === 'coated' ? '.55' : '0');
    updateGraphicLabel({uncoated:'塗上光阻', coated:offset ? '對準光罩' : 'UV 曝光', exposed:'顯影', developed:'重新操作'}[stage]);
    showPhases(stage === 'uncoated' ? 0 : stage === 'coated' ? (offset === 0 ? 2 : 1) : stage === 'exposed' ? 3 : 4);
    if (stage === 'developed' && notify) completeStep();
  }
  function clearLithographyMotion() {
    const svg = root.querySelector('.litho-diagram');
    if (!svg) return;
    const coating = svg.querySelector('.litho-resist-full');
    coating.setAttribute('x', '55');
    coating.setAttribute('y', '94');
    coating.setAttribute('width', '250');
    coating.setAttribute('height', '18');
    svg.querySelectorAll('.litho-resist-full, .litho-resist-pattern, .litho-rays, .litho-exposed').forEach(part => part.style.removeProperty('opacity'));
    svg.querySelector('.litho-mask').style.removeProperty('transition');
    svg.querySelectorAll('[data-chip-part]').forEach(part => part.setAttribute('opacity', '0'));
    svg.querySelectorAll('.litho-exposed rect').forEach(part => {
      part.setAttribute('y', '94');
      part.setAttribute('height', '18');
    });
  }
  function animateMotion(name, duration, drawFrame, settle) {
    stopPlayback();
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !window.requestAnimationFrame) {
      settle();
      return;
    }
    root.dataset.playing = 'true';
    root.dataset.motion = name;
    root.querySelector('input[type=range]').disabled = true;
    root.querySelector('output').setAttribute('aria-live', 'off');
    root.querySelectorAll('[data-micro-action]:not([data-micro-action="reset"])').forEach(button => button.setAttribute('aria-disabled', 'true'));
    updateGraphicLabel('');
    const token = playbackToken;
    const start = window.performance.now();
    const frame = now => {
      if (token !== playbackToken) return;
      const portion = Math.min(1, (now - start) / duration);
      drawFrame(portion);
      if (portion < 1) animationFrame = window.requestAnimationFrame(frame);
      else {
        stopPlayback();
        settle();
      }
    };
    drawFrame(0);
    animationFrame = window.requestAnimationFrame(frame);
  }
  function actLithography(action, continued = () => {}) {
    const svg = root.querySelector('.litho-diagram');
    const slider = root.querySelector('input[type=range]');
    const full = svg.querySelector('.litho-resist-full');
    const pattern = svg.querySelector('.litho-resist-pattern');
    const exposed = svg.querySelector('.litho-exposed');
    const rays = svg.querySelector('.litho-rays');
    const nozzle = svg.querySelector('[data-chip-part="coating-head"]');
    const fragments = svg.querySelector('[data-chip-part="resist-fragments"]');
    const offset = Number(slider.value);
    const next = {coat:'coated', align:'coated', expose:'exposed', develop:'developed'}[action];
    animateMotion(action, 650, t => {
      if (action === 'coat') {
        const thickness = 18 + 11 * (1 - t);
        full.style.opacity = '1';
        full.setAttribute('x', 180 - 125 * t);
        full.setAttribute('y', 112 - thickness);
        full.setAttribute('width', 250 * t);
        full.setAttribute('height', thickness);
        nozzle.setAttribute('opacity', String(Math.max(0, 1 - t * 2)));
      } else if (action === 'align') {
        const remaining = offset * (1 - t);
        slider.value = String(Math.round(remaining));
        svg.querySelector('.litho-mask').style.transition = 'none';
        root.style.setProperty('--mask-shift', `${remaining * 3}px`);
      } else if (action === 'expose') {
        const beamLength = Math.min(36, 72 * t);
        rays.querySelector('path').setAttribute('d', `M95 55v${beamLength}M180 55v${beamLength}M265 55v${beamLength}`);
        rays.style.opacity = String(Math.min(1, t * 10, (1 - t) * 4));
        exposed.style.opacity = String(Math.max(0, (t - .45) / .55));
      } else {
        full.style.opacity = '0';
        pattern.style.opacity = '1';
        exposed.querySelectorAll('rect').forEach(part => {
          part.setAttribute('y', 94 + 18 * t);
          part.setAttribute('height', 18 * (1 - t));
        });
        fragments.setAttribute('opacity', String(Math.sin(Math.PI * t)));
        fragments.setAttribute('transform', `translate(0 ${-18 * t})`);
      }
    }, () => {
      if (action === 'align') slider.value = '0';
      lithographyStage(next);
      draw();
      continued();
    });
  }
  function picture(mode, value) {
    if (mode === 'cut') {
      const wireY = 44 + Math.min(1, value / 67) * 110;
      const separation = Math.max(0, (value - 67) / 28) * 53;
      return `<svg viewBox="0 0 360 190" role="img" aria-label="線鋸切晶錠，切出薄圓片示意">
        <path d="M100 48h128v102H100c-16 0-31-22-31-51s15-51 31-51z" fill="var(--stage-wafer)"/>
        <ellipse cx="228" cy="99" rx="31" ry="51" fill="var(--stage-wafer)" stroke="var(--stage-accent)" stroke-width="3"/>
        <ellipse data-chip-part="wafer" cx="${230 + separation}" cy="99" rx="27" ry="51" fill="var(--stage-accent)" stroke="var(--stage-stroke)" stroke-width="2" opacity="${Math.min(.95, value / 65)}"/>
        <path data-chip-part="wire" d="M198 ${wireY - 15}l56 30m-60-32 4 2m56 30 4 2" stroke="var(--studio-warning)" stroke-width="4" stroke-linecap="round" opacity="${value > 67 ? .45 : 1}"/>
      </svg>`;
    }
    if (mode === 'film') {
      const thickness = value * .65;
      const particles = Array.from({length:9}, (_, i) => {
        const distance = ((value * 2 + i * 11) % 90) / 90;
        return `<circle cx="${66 + i * 28}" cy="${38 + (77 - thickness) * distance}" r="3" opacity="${.3 + .7 * distance}"/>`;
      }).join('');
      return `<svg viewBox="0 0 360 190" role="img" aria-label="物料沉積並增加薄膜厚度示意">
        <path d="M53 31h254" stroke="var(--stage-stroke)" stroke-width="7" stroke-linecap="round"/>
        <rect x="46" y="69.5" width="268" height="19.5" fill="var(--studio-success)" opacity=".18"/>
        <g data-chip-part="deposition" fill="var(--stage-photoresist)">${particles}</g>
        <rect x="46" y="115" width="268" height="42" rx="4" fill="var(--stage-wafer)"/>
        <rect data-chip-part="film" x="46" y="${115 - thickness}" width="268" height="${thickness}" fill="${value >= 40 && value <= 70 ? 'var(--studio-success)' : 'var(--stage-accent)'}"/>
        <path d="M46 69.5h268M46 89h268" stroke="var(--studio-success)" stroke-width="2" stroke-dasharray="6 5"/><text x="180" y="179" text-anchor="middle" fill="var(--stage-stroke)" font-size="13">${value < 40 ? '過薄' : value <= 70 ? '示意最佳區間' : '過厚'}</text>
      </svg>`;
    }
    if (mode === 'etch') {
      const depth = value * .42;
      return `<svg viewBox="0 0 360 190" role="img" aria-label="暴露位置的薄膜向下移除，受遮罩保護的位置保留">
        <rect x="48" y="130" width="264" height="35" fill="var(--stage-wafer)"/>
        <path d="M48 88h68v42H48zm108 0h48v42h-48zm88 0h68v42h-68z" fill="var(--stage-accent)"/>
        <path d="M48 77h68v11H48zm108 0h48v11h-48zm88 0h68v11h-68z" fill="var(--stage-photoresist)"/>
        <g data-chip-part="etch-removal" fill="var(--stage-accent)"><rect x="116" y="${88 + depth}" width="40" height="${42 - depth}"/><rect x="204" y="${88 + depth}" width="40" height="${42 - depth}"/></g>
        <path d="M136 51v${26 + depth}m-5-7 5 7 5-7M224 51v${26 + depth}m-5-7 5 7 5-7" fill="none" stroke="var(--studio-warning)" stroke-width="3" opacity="${1 - value / 100}"/>
      </svg>`;
    }
    if (mode === 'implant') {
      const beamX = 63 + value * 2.34;
      const particles = Array.from({length:5}, (_, i) => `<circle cx="${beamX}" cy="${45 + (value * 3 + i * 16) % 83}" r="3"/>`).join('');
      const dots = Array.from({length:Math.floor(value / 4)}, (_, i) => `<circle cx="${65 + i * 9}" cy="${122 + i % 3 * 8}" r="2.5"/>`).join('');
      return `<svg viewBox="0 0 360 190" role="img" aria-label="離子束掃過指定區域並在表面留下改變">
        <rect x="45" y="110" width="270" height="54" fill="var(--stage-wafer)"/>
        <rect x="63" y="113" width="${value * 2.34}" height="34" fill="var(--stage-accent)"/>
        <g fill="var(--stage-bg)">${dots}</g>
        <g data-chip-part="ion-source" fill="var(--studio-warning)"><rect x="${beamX - 10}" y="31" width="20" height="12" rx="4"/>${particles}</g>
      </svg>`;
    }
    if (mode === 'layers') {
      const fixed = Math.floor(value);
      const arriving = value - fixed;
      const layers = Array.from({length:Math.ceil(value)}, (_, i) => {
        const ink = i % 2 ? 'var(--stage-photoresist)' : 'var(--stage-accent)';
        const resting = 146 - i * 11;
        const y = i === fixed ? 23 + (resting - 23) * arriving : resting;
        return `<rect data-layer-part="${i}" x="59" y="${y}" width="242" height="10" rx="2" fill="${ink}"/>`;
      }).join('');
      const next = value < 8 && !arriving ? `<rect data-chip-part="loose-layer" x="59" y="23" width="242" height="10" rx="2" fill="${fixed % 2 ? 'var(--stage-photoresist)' : 'var(--stage-accent)'}"/><rect x="59" y="${146 - fixed * 11}" width="242" height="10" rx="2" fill="none" stroke="var(--stage-stroke)" stroke-dasharray="4 4"/>` : '';
      return `<svg viewBox="0 0 360 190" role="img" aria-label="導線及絕緣材料一層一層落到晶圓"><rect x="53" y="157" width="254" height="18" rx="3" fill="var(--stage-wafer)"/>${layers}${next}</svg>`;
    }
    if (mode === 'scan') {
      const probeX = 60 + value * 2.4;
      return `<svg viewBox="0 0 360 190" role="img" aria-label="量測探針掃過晶圓上的結構，留下已掃描範圍">
        <rect x="50" y="116" width="260" height="40" rx="4" fill="var(--stage-wafer)"/>
        <path d="M50 116h50V88h44v28h42V74h48v42h76" fill="none" stroke="var(--stage-accent)" stroke-width="12"/>
        <rect x="55" y="128" width="${Math.max(0, probeX - 60)}" height="17" rx="3" fill="var(--stage-uv)" opacity=".55"/>
        <g data-chip-part="scan-head" transform="translate(${probeX} 0)"><rect x="-15" y="31" width="30" height="22" rx="5" fill="var(--stage-stroke)"/><path d="M0 54v73" stroke="var(--studio-warning)" stroke-width="3" stroke-dasharray="4 4"/></g>
      </svg>`;
    }
    if (mode === 'dice') {
      const split = Math.max(0, (value - 35) / 65);
      const dies = Array.from({length:16}, (_, i) => {
        const col = i % 4, row = Math.floor(i / 4);
        return `<rect data-die="${i}" x="${95 + col * 43 + (col - 1.5) * split * 17}" y="${58 + row * 25 + (row - 1.5) * split * 10}" width="36" height="20" rx="2" fill="var(--stage-accent)"/>`;
      }).join('');
      const tool = value < 35
        ? `<path d="M${73 + value * 5.7} 20v44" stroke="var(--stage-copper)" stroke-width="5" stroke-linecap="round"/>`
        : `<path d="M${78 + split * 204} 45v117" stroke="var(--studio-warning)" stroke-width="4" stroke-dasharray="7 5"/>`;
      return `<svg viewBox="0 0 360 190" role="img" aria-label="先以探針測試晶圓，再沿切割道分開晶粒，示意進度 ${value}%"><circle cx="180" cy="99" r="88" fill="var(--stage-wafer)" opacity=".38"/>${dies}${tool}</svg>`;
    }
    if (mode === 'package') return `<svg viewBox="0 0 360 190" role="img" aria-label="保護外殼往下移動並蓋住晶粒及電連接"><rect x="62" y="128" width="236" height="18" rx="3" fill="var(--stage-stroke)"/><path d="M76 146v15m35-15v15m138-15v15m35-15v15" stroke="var(--stage-copper)" stroke-width="8"/><path d="M145 99Q117 96 108 128m107-29q28-3 37 29" fill="none" stroke="var(--stage-copper)" stroke-width="4"/><rect x="145" y="94" width="70" height="34" rx="3" fill="var(--stage-accent)"/><path data-chip-part="package-lid" d="M94 118V75q0-11 12-11h148q12 0 12 11v43" transform="translate(0 -${(100 - value) * .46})" fill="none" stroke="var(--stage-wafer)" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const good = contaminated ? 29 : 46;
    const tested = Math.floor(value / 2);
    const chipTray = Array.from({length:50}, (_, i) => {
      const row = Math.floor(i / 10), column = i % 10;
      const order = row * 10 + (row % 2 ? 9 - column : column);
      const x = 61 + column * 24, y = 47 + row * 24;
      const fill = order >= tested ? 'var(--stage-wafer)' : order < good ? 'var(--studio-success)' : 'var(--studio-error)';
      const symbol = order < good ? 'm4 9 3 3 7-7' : 'm5 5 8 8m0-8-8 8';
      return `<g transform="translate(${x} ${y})"><rect width="18" height="18" rx="3" fill="${fill}" stroke="var(--stage-stroke)"/>${order < tested ? `<path d="M0 0${symbol}" stroke="var(--studio-surface)" stroke-width="2" fill="none" stroke-linecap="round"/>` : ''}</g>`;
    }).join('');
    const row = Math.floor(value / 20), column = value / 2 % 10;
    const across = Math.min(9, column);
    const probeX = 70 + (row % 2 ? 9 - across : across) * 24;
    const probeY = 57 + Math.min(4, row + Math.max(0, column - 9)) * 24;
    const probe = value < 100 ? `<path data-chip-part="test-probe" d="M${probeX} ${probeY - 15}v11" stroke="var(--studio-warning)" stroke-width="5" stroke-linecap="round"/>` : '';
    return `<svg viewBox="0 0 360 190" role="img" aria-label="探針沿着一排排封裝晶片移動並記錄測試結果"><rect x="48" y="34" width="264" height="141" rx="10" fill="var(--studio-soft)" stroke="var(--stage-border)" stroke-width="2"/>${chipTray}${probe}</svg>`;
  }
  function draw(intermediateValue) {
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
    root.querySelector('.micro-preview-art').innerHTML = picture(mode, intermediateValue ?? value);
    const descriptions = {
      cut:`已切入 ${value}%（示意）`, film:`厚度 ${value}% · ${value < 40 ? '過薄' : value <= 70 ? '示意最佳區間' : '過厚'}`,
      etch:`已顯露 ${value}% 的圖案`,
      implant:`已掃過 ${value}%`, layers:`${value} 層（教學示意）`, scan:`已掃描 ${value}%`, dice:value < 35 ? `晶圓探針測試示意 ${Math.round(value / 35 * 100)}%` : `已分開 ${Math.round((value - 35) / 65 * 100)}% 的晶粒（示意）`, package:`外殼覆蓋 ${value}%（示意）`,
      yield:value < 100 ? `已測試 ${Math.floor(value / 2)} / 50 顆` : `已測試 50 顆 · 假設良率 ${contaminated ? '29 / 50＝58%' : '46 / 50＝92%'}`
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
  function gestureSpec(mode, value) {
    if (mode === 'alignment') return root.dataset.stage === 'coated'
      ? {axis:'horizontal', gain:1 / 3, min:-10, max:10, label:'左右拖動光罩，對準下方標記'} : null;
    if (mode === 'film') return {axis:'vertical', gain:1, min:0, max:100, label:'上下拖動，將薄膜調到目標厚度'};
    const setup = setups[Number(root.dataset.microStep)];
    if (value >= setup.target) return null;
    const vertical = (gain, max, label) => ({axis:'vertical', gain, min:value, max, label});
    const horizontal = (gain, max, label) => ({axis:'horizontal', gain, min:value, max, label});
    switch (mode) {
      case 'cut':
        return value < 67 ? vertical(67 / 110, 67, '向下拖線鋸，切入晶錠')
          : horizontal(28 / 53, 95, '向右拖切開的薄片');
      case 'etch': return vertical(100 / 80, 100, '向下拖，移除暴露的薄膜');
      case 'implant': return horizontal(100 / 234, 100, '向右拖離子束，掃過晶圓');
      case 'layers': return { ...vertical(1 / (123 - value * 11), value + 1, '拖下最上方的材料，放入虛線位置'), snap:true };
      case 'scan': return horizontal(100 / 240, 100, '向右拖量測探針，掃過圖案');
      case 'dice':
        return value < 35 ? horizontal(35 / 199.5, 35, '向右拖探針，先測試晶粒')
          : horizontal(65 / 204, 100, '向右拖切割工具，分開晶粒');
      case 'package': return vertical(100 / 46, 100, '向下拖保護外殼，蓋住晶粒');
      case 'yield': {
        const row = Math.floor(value / 20);
        const reversed = row % 2 === 1;
        return horizontal((reversed ? -1 : 1) * 20 / 216, (row + 1) * 20, `${reversed ? '向左' : '向右'}拖探針，掃過這一排晶片`);
      }
      default: return null;
    }
  }
  function endGesture() {
    const active = gesture;
    if (!active) return null;
    gesture = null;
    delete active.art.dataset.chipDragging;
    active.art.querySelector('.litho-mask')?.style.removeProperty('transition');
    if (active.art.hasPointerCapture?.(active.pointer)) active.art.releasePointerCapture(active.pointer);
    root.querySelector('output').setAttribute('aria-live', 'polite');
    return active;
  }
  function cancelGesture() {
    const active = endGesture();
    if (!active?.moved) return;
    root.querySelector('input[type=range]').value = String(active.start);
    draw();
  }
  function moveGesture(event) {
    if (!gesture || event.pointerId !== gesture.pointer) return;
    const {spec, originX, originY, bounds, start} = gesture;
    const dx = (event.clientX - originX) * 360 / bounds.width;
    const dy = (event.clientY - originY) * 190 / bounds.height;
    if (!gesture.moved && Math.hypot(dx, dy) < 5) return;
    gesture.moved = true;
    gesture.art.dataset.chipDragging = 'true';
    gesture.art.querySelector('.litho-mask')?.style.setProperty('transition', 'none');
    root.querySelector('output').setAttribute('aria-live', 'off');
    const delta = spec.axis === 'horizontal' ? dx : dy;
    const value = Math.max(spec.min, Math.min(spec.max, start + delta * spec.gain));
    gesture.value = value;
    const slider = root.querySelector('input[type=range]');
    // Keep a loose layer in the user's hand until it reaches its slot.
    slider.value = String(spec.snap ? start : Math.round(value));
    draw(spec.snap ? value : undefined);
  }
  root.addEventListener('pointerdown', event => {
    if (!gesture && event.target.closest('[data-chip-graphic]')) suppressGraphicClick = false;
    const art = event.target.closest('.micro-preview-art[data-chip-drag]');
    if (!art || !event.isPrimary || event.button !== 0 || gesture) return;
    const slider = root.querySelector('input[type=range]');
    if (slider.disabled || root.dataset.playing === 'true') return;
    const start = Number(slider.value);
    const spec = gestureSpec(root.dataset.mode, start);
    if (!spec) return;
    const bounds = art.querySelector('svg').getBoundingClientRect();
    if (!bounds.width || !bounds.height || event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) return;
    gesture = {art, start, bounds, spec, value:start, pointer:event.pointerId, originX:event.clientX, originY:event.clientY};
    art.setPointerCapture?.(event.pointerId);
  });
  root.addEventListener('pointermove', moveGesture);
  root.addEventListener('pointerup', event => {
    if (event.pointerId !== gesture?.pointer) return;
    moveGesture(event);
    const active = endGesture();
    if (!active.moved) return;
    suppressGraphicClick = true;
    const value = active.spec.snap && active.value < active.spec.max - .08 ? active.start : Math.round(active.value);
    const slider = root.querySelector('input[type=range]');
    slider.value = String(value);
    changeSlider(slider);
  });
  for (const eventName of ['pointercancel', 'lostpointercapture']) {
    root.addEventListener(eventName, event => {
      if (event.pointerId === gesture?.pointer) cancelGesture();
    });
  }
  function animateSlider(target, duration) {
    const mode = root.dataset.mode;
    const slider = root.querySelector('input[type=range]');
    const start = Number(slider.value);
    animateMotion(mode, duration, fraction => {
      const position = start + (target - start) * fraction;
      const rounded = Math.round(position);
      if (mode === 'layers' || Number(slider.value) !== rounded) {
        slider.value = String(rounded);
        draw(mode === 'layers' ? position : undefined);
      }
    }, () => {
      slider.value = String(target);
      changeSlider(slider);
    });
  }
  function resetGraphic() {
    cancelGesture();
    stopPlayback();
    const slider = root.querySelector('input[type=range]');
    const { mode, start } = setups[Number(root.dataset.microStep)];
    slider.value = mode === 'alignment' ? '6' : String(start);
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
        case 'uncoated': actLithography('coat'); break;
        case 'coated':
          actLithography(value === 0 ? 'expose' : 'align');
          break;
        case 'exposed': actLithography('develop'); break;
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
    animateSlider(stops.find(stop => stop > value) ?? target, 750);
  }
  root.addEventListener('input', event => {
    if (!event.target.matches('input[type=range]')) return;
    const value = event.target.value;
    cancelGesture();
    event.target.value = value;
    changeSlider(event.target);
  });
  root.addEventListener('change', event => { if (event.target.matches('input[type=checkbox]')) contaminated = event.target.checked; draw(); });
  root.addEventListener('click', event => {
    if (event.target.closest('[data-chip-graphic]')) {
      if (suppressGraphicClick && event.detail > 0) {
        suppressGraphicClick = false;
        event.preventDefault();
        return;
      }
      advanceGraphic();
      return;
    }
    const action = event.target.closest('[data-micro-action]')?.dataset.microAction;
    if (!action) return;
    if (action === 'reset') { resetGraphic(); return; }
    if (root.dataset.playing === 'true') return;
    if (action === 'replay') { window.ChipMicroLab.play(); return; }
    if (root.dataset.mode !== 'alignment') return;
    if (action === 'coat' && root.dataset.stage === 'uncoated') actLithography('coat');
    if (action === 'expose') {
      if (root.dataset.stage !== 'coated' || Number(root.querySelector('input[type=range]').value) !== 0) root.querySelector('output').textContent = '請先塗光阻，再把對位偏移調至 0。';
      else actLithography('expose');
    }
    if (action === 'develop') {
      if (root.dataset.stage === 'developed') return;
      if (root.dataset.stage !== 'exposed') root.querySelector('output').textContent = '請先完成對準及曝光，再顯影。';
      else actLithography('develop');
    }
  });
  window.ChipMicroLab = {
    render(index, done = false) {
      const setup = setups[index];
      if (!setup) return;
      if (done && root.dataset.microStep === String(index) && root.dataset.completed === 'true' && root.dataset.playing !== 'true') return;
      cancelGesture();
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
      const setup = setups[Number(root.dataset.microStep)];
      if (!setup || root.dataset.playing === 'true') return;
      if (setup.mode === 'alignment') { window.ChipMicroLab.playLithography(); return; }
      resetGraphic();
      animateSlider(setup.target, 3200);
    },
    playLithography() {
      if (root.dataset.mode !== 'alignment' || root.dataset.playing === 'true') return;
      resetGraphic();
      const actions = ['coat', 'align', 'expose', 'develop'];
      function advance(index) {
        if (index < actions.length) actLithography(actions[index], () => advance(index + 1));
      }
      advance(0);
    },
    getYield() { return contaminated ? 58 : 92; }
  };
})();
