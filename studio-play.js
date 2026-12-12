(() => {
  const sector = window.SECTOR_DATA;
  const chip = !sector;
  const steps = chip ? window.CHIP_LESSONS : sector.steps;
  const glossary = chip ? window.CHIP_GLOSSARY : sector.glossary;
  if (!steps?.length) return;
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
  const shortNames = chip ? ['切晶圓','長薄膜','做光刻','刻圖案','植離子','疊多層','量檢查','切晶粒','做封裝','測成品'] : steps.map(step => step.title.replace(/[：:].*$/, '').slice(0, 5));
  const sectorViews = new Map();

  function enhanceHero() {
    const hero = $('#top');
    const path = $('#learning-path');
    if (hero && path) hero.before(path);
    const description = $('.hero-copy > p');
    if (description) description.textContent = chip ? '拆開晶片，親手探索十道工序。' : `親手探索${sector.name}。`;
    const actions = [...document.querySelectorAll('.hero-actions a')];
    if (actions[0]) actions[0].innerHTML = `${chip ? '動手造晶片' : '開始互動探索'} <span aria-hidden="true">↓</span>`;
    if (actions[1]) actions[1].innerHTML = `${chip ? '看尺度縮放' : '看核心概念'} <span aria-hidden="true">↓</span>`;
    actions.slice(2).forEach(action => { action.hidden = true; });
    $('.hero-meta')?.setAttribute('hidden', '');
    const subject = path?.querySelector('.learning-path-subjects');
    const footer = document.querySelector('footer');
    if (subject && footer) {
      const mobileLink = subject.cloneNode(true);
      mobileLink.className = 'mobile-subject-link';
      footer.append(mobileLink);
    }

    const art = $('.hero-art');
    const old = art?.querySelector('.studio-overview-card');
    if (!old) return;
    const progress = old.querySelector('#studio-hero-progress');
    const bar = old.querySelector('#studio-hero-bar');
    const labels = chip
      ? [['封裝外殼','保護晶粒並連接外部電路'], ['連接結構','連接方式依封裝設計而異'], ['多層電路','金屬導線連接不同電子元件'], ['矽基底','電晶體等元件在基底上形成']]
      : steps.slice(0, 4).map(step => [step.title, step.subtitle]);
    const view = document.createElement('div');
    view.className = chip ? 'exploded-view' : 'exploded-view sector-overview';
    view.innerHTML = chip
      ? `<div class="exploded-head"><strong>拆解一顆晶片</strong><span>點圖層看解說</span></div><div class="exploded-canvas" role="group" aria-label="四層可拆解示意圖">${labels.map(([name], i) => `<button type="button" class="exploded-layer" data-layer="${i}" aria-label="${esc(name)}" aria-pressed="${i === 0}"><span aria-hidden="true">${['▰','◇','▦','▱'][i]}</span>${esc(name)}</button>`).join('')}</div><p class="exploded-focus" role="status">${esc(labels[0][1])}</p><label class="exploded-range-label" for="exploded-range">合體 <span>◀────▶</span> 分解</label><input id="exploded-range" type="range" min="0" max="100" value="100" aria-valuetext="拆解 100%"><div class="exploded-progress"><span>已完成工序</span></div>`
      : `<div class="exploded-head"><strong>${esc(sector.name)} · 入門步驟</strong><span>選一項看解說</span></div><div class="sector-overview-options" role="group" aria-label="${esc(sector.name)}入門步驟">${labels.map(([name], i) => `<button type="button" class="sector-overview-option" data-sector-topic="${i}" aria-pressed="${i === 0}"><span aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${esc(name)}</button>`).join('')}</div><p class="exploded-focus" role="status">${esc(labels[0][1])}</p><div class="exploded-progress"><span>已完成步驟</span></div>`;
    const slot = view.querySelector('.exploded-progress');
    slot.append(progress, bar);
    old.hidden = true;
    view.append(old);
    art.replaceChildren(view);
    if (chip) {
      const slider = view.querySelector('input[type=range]');
      function spread() {
        const amount = Number(slider.value);
        const canvas = view.querySelector('.exploded-canvas');
        const layerHeight = view.querySelector('.exploded-layer').getBoundingClientRect().height;
        const maxOffset = Math.max(0, (canvas.clientHeight - layerHeight) / 2 - 4);
        view.querySelectorAll('.exploded-layer').forEach((layer, i) => layer.style.setProperty('--offset', `${(i - 1.5) / 1.5 * maxOffset * amount / 100}px`));
        slider.setAttribute('aria-valuetext', `拆解 ${amount}%`);
      }
      slider.addEventListener('input', spread);
      spread();
    }
    view.addEventListener('click', event => {
      const layer = event.target.closest(chip ? '[data-layer]' : '[data-sector-topic]');
      if (!layer) return;
      const index = Number(chip ? layer.dataset.layer : layer.dataset.sectorTopic);
      view.querySelectorAll(chip ? '[data-layer]' : '[data-sector-topic]').forEach(button => button.setAttribute('aria-pressed', String(button === layer)));
      view.querySelector('.exploded-focus').textContent = `${labels[index][0]}：${labels[index][1]}`;
    });
  }

  function enhanceConcepts() {
    const intro = $('#start');
    const cards = intro?.querySelector('.concepts');
    if (!intro || !cards) return;
    cards.hidden = true;
    const panel = document.createElement('div');
    if (chip) {
      panel.className = 'zoom-explorer';
      const stages = [
        { name:'矽晶錠', scale:'人手可見', note:'矽晶錠是切出晶圓的材料。', points:['先把矽提純','切片前仍是晶體'], art:'<rect x="138" y="42" width="144" height="150" rx="26" fill="var(--stage-wafer)"/><ellipse cx="210" cy="42" rx="72" ry="22" fill="var(--stage-accent)" opacity=".65"/>' },
        { name:'矽晶圓', scale:'直徑約 300 mm（示例）', note:'一片晶圓可同時製作許多晶粒。', points:['晶圓是薄圓片','大小因產品而異'], art:'<circle cx="210" cy="118" r="87" fill="var(--stage-wafer)" stroke="var(--stage-accent)" stroke-width="7"/><path d="M130 118h160M210 32v172M150 57l120 122M150 179L270 57" stroke="var(--stage-bg)" stroke-width="5" opacity=".65"/>' },
        { name:'晶粒', scale:'寬約 10 mm（示意）', note:'晶圓切開後，一小塊叫晶粒。', points:['晶粒仍須封裝','實際尺寸有很多種'], art:'<rect x="118" y="31" width="184" height="174" rx="12" fill="var(--stage-accent)"/><path d="M147 58h126v120H147zM174 58v120M210 58v120M246 58v120M147 88h126M147 120h126M147 152h126" fill="none" stroke="var(--stage-bg)" stroke-width="6"/>' },
        { name:'電晶體結構', scale:'奈米級示意', note:'製程節點名稱不等於元件尺寸。', points:['圖形並非按比例','多層結構反覆製作'], art:'<rect x="102" y="160" width="216" height="30" rx="5" fill="var(--stage-wafer)"/><rect x="130" y="120" width="160" height="40" fill="var(--stage-accent)"/><rect x="165" y="67" width="90" height="53" fill="var(--studio-warning)"/><path d="M120 67h30m120 0h30" stroke="var(--stage-stroke)" stroke-width="12"/>' }
      ];
      panel.innerHTML = `<div class="zoom-canvas"><span class="zoom-scale"></span><div class="zoom-art" role="img"></div><div class="zoom-hotspots"></div><p class="zoom-caption" role="status"></p></div><label for="zoom-range">從材料走到微小結構</label><input id="zoom-range" type="range" min="0" max="3" step="1" value="0"><div class="zoom-ticks">${stages.map(item => `<span>${item.name}</span>`).join('')}</div><p class="zoom-accuracy">大小僅作教學示意；製程節點名稱不等於電晶體實際尺寸。<a href="https://www.intel.com/content/www/us/en/support/articles/000097598/processors.html" target="_blank" rel="noopener noreferrer">了解節點命名 <span aria-hidden="true">↗</span></a></p>`;
      const range = panel.querySelector('input');
      function showStage() {
        const stage = stages[Number(range.value)];
        panel.querySelector('.zoom-scale').textContent = stage.scale;
        panel.querySelector('.zoom-art').innerHTML = `<svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${stage.art}</svg>`;
        panel.querySelector('.zoom-art').setAttribute('aria-label', `${stage.name}：${stage.note}`);
        panel.querySelector('.zoom-hotspots').innerHTML = stage.points.map((point, i) => `<button type="button" data-hotspot="${i}" aria-label="查看${stage.name}提示 ${i + 1}">${i + 1}</button>`).join('');
        panel.querySelector('.zoom-caption').textContent = `${stage.name} · ${stage.note}`;
        range.setAttribute('aria-valuetext', stage.name);
      }
      range.addEventListener('input', showStage);
      panel.addEventListener('click', event => {
        const hot = event.target.closest('[data-hotspot]');
        if (hot) panel.querySelector('.zoom-caption').textContent = stages[Number(range.value)].points[Number(hot.dataset.hotspot)];
      });
      showStage();
    } else {
      panel.className = 'concept-explorer';
      const concepts = sector.concepts;
      panel.innerHTML = `<div class="concept-options" role="group" aria-label="三個核心概念">${concepts.map((item, i) => `<button type="button" data-concept="${i}" aria-pressed="${i === 0}"><span class="concept-orbit" aria-hidden="true">${['◉','▦','◇'][i]}</span><strong>${esc(item.name)}</strong><small>${esc(item.tag)}</small></button>`).join('')}</div><div class="concept-explanation" role="status"></div>`;
      function select(index) {
        panel.querySelectorAll('[data-concept]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.concept) === index)));
        panel.querySelector('.concept-explanation').textContent = `${concepts[index].name}：${concepts[index].description}`;
      }
      panel.addEventListener('click', event => { const button = event.target.closest('[data-concept]'); if (button) select(Number(button.dataset.concept)); });
      select(0);
    }
    cards.after(panel);
  }

  function enhanceLab() {
    const stage = $('.visual-stage');
    const micro = $('#micro-lab');
    if (!stage || !micro) return;
    $('.lab-heading > div > p').textContent = '選擇步驟，再點圖操作。睇完圖中變化，按「下一個步驟」繼續。';
    stage.insertBefore(micro, stage.querySelector('.visual-caption'));
    const quickNext = $('#quick-next');
    if (!chip && quickNext) stage.append(quickNext);
    const copy = $('.process-copy');
    const heading = copy?.querySelector('h4');
    const summary = $('#step-summary');
    if (heading && summary) {
      const disclosure = document.createElement('details');
      disclosure.className = 'lab-context';
      disclosure.innerHTML = '<summary>這一步發生甚麼事？</summary>';
      heading.replaceWith(disclosure);
      disclosure.append(summary);
    }
    const tabs = $('.lab-tabs');
    const detail = $('.process-detail');
    if (tabs && detail) {
      const names = ['💡 看原理','🏭 誰在做','❓ 1 題快問'];
      [...detail.querySelectorAll('.lab-panel')].forEach((panel, i) => {
        panel.hidden = false;
        const disclosure = document.createElement('details');
        disclosure.className = 'lab-disclosure';
        disclosure.innerHTML = `<summary>${names[i]}</summary>`;
        panel.before(disclosure);
        disclosure.append(panel);
      });
      tabs.hidden = true;
    }
    const action = $('#action-button');
    action?.addEventListener('click', event => {
      if (action.dataset.studioDone === 'true') {
        event.stopImmediatePropagation();
        quickNext?.click();
        queueMicrotask(refreshLab);
      }
    }, true);
    function shortNav() {
      document.querySelectorAll('#step-nav [data-step]').forEach(button => {
        const index = Number(button.dataset.step);
        const label = button.querySelector('.step-name');
        if (label) label.textContent = shortNames[index] || steps[index].title.slice(0, 5);
      });
    }
    let sectorOperation;
    let diagramFrame = 0;
    const caption = $('#visual-caption');
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    function stopDiagram(reset = false) {
      if (!diagramFrame) return;
      window.cancelAnimationFrame(diagramFrame);
      diagramFrame = 0;
      if (reset && micro.dataset.mode === 'explore') {
        paintSectorView(steps[Number(micro.dataset.step)], 'before');
      }
    }
    function refreshLab() {
      shortNav();
      const current = Number($('#step-nav [aria-current="step"]')?.dataset.step || 0);
      const done = $('#step-nav [aria-current="step"]')?.getAttribute('aria-label')?.includes('已完成') || false;
      action.dataset.studioDone = String(done);
      action.disabled = false;
      action.hidden = !chip;
      action.textContent = done ? (current === steps.length - 1 ? '探索產業地圖 →' : `下一關：${String(current + 2).padStart(2, '0')} ${shortNames[current + 1]} →`) : '自動示範';
      quickNext.hidden = chip || !done;
      $('#action-result').textContent = '';
      if (chip) caption.textContent = done ? '完成這一關' : '點圖或使用控制項，觀察變化';
      const visual = $('#process-visual');
      if (visual) visual.hidden = !micro.hidden;
      if (!chip) renderSectorExplore(current, done);
    }
    function renderSectorExplore(index, done) {
      micro.hidden = false;
      $('#process-visual').hidden = true;
      if (micro.dataset.step !== String(index)) stopDiagram();
      if (window.SectorInteractions?.render(micro, sector.id, index, done, () => { if (action.dataset.studioDone !== 'true') action.click(); })) {
        delete micro.dataset.view;
        caption.textContent = '特色情境 · 點圖操作';
        return;
      }
      delete micro.dataset.simKey;
      if (micro.dataset.step === String(index)) return;
      const step = steps[index];
      micro.dataset.mode = 'explore';
      micro.dataset.step = String(index);
      micro.innerHTML = '<button type="button" class="sector-view-art" data-sector-operate aria-describedby="sector-view-label"><span class="sector-view-drawing" aria-hidden="true"></span><span class="sector-view-prompt"></span></button><p class="sector-view-label" id="sector-view-label" role="status"></p><div class="sector-view-controls" role="group" aria-label="選擇圖解狀態"><button type="button" data-sector-view="before">看起點</button><button type="button" data-sector-view="after">看結果</button></div>';
      sectorOperation = window.SectorMaterialMotion?.scene(sector.id, index)
        || window.SectorPhysicalMotion?.scene(step, sector.id, index)
        || window.SectorVisuals.operation(step, sector.id, index);
      micro.querySelector('.sector-view-drawing').innerHTML = sectorOperation.scene;
      paintSectorView(step, sectorViews.get(index) || (done ? 'after' : 'before'));
    }
    function paintSectorView(step, view) {
      const after = view === 'after';
      micro.dataset.view = view;
      sectorOperation.draw(micro.querySelector('.sector-view-drawing svg'), Number(after));
      micro.querySelector('.sector-view-prompt').textContent = after ? '點圖重播' : `點圖 · ${step.action}`;
      micro.querySelector('.sector-view-label').innerHTML = `<b>${after ? '結果' : '起點'}</b> ${esc(step.visual[view])}`;
      micro.querySelectorAll('[data-sector-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.sectorView === view)));
      caption.textContent = after ? '結果示意' : '起點示意';
    }
    micro.addEventListener('click', event => {
      const button = event.target.closest('[data-sector-operate], [data-sector-view]');
      if (!button) return;
      const index = Number(micro.dataset.step);
      const step = steps[index];
      const wasPlaying = !!diagramFrame;
      const svg = micro.querySelector('.sector-view-drawing svg');
      stopDiagram();
      const finish = () => {
        diagramFrame = 0;
        paintSectorView(step, 'after');
        sectorViews.set(index, 'after');
        if (action.dataset.studioDone !== 'true') action.click();
      };
      if (button.dataset.sectorView === 'after') { finish(); return; }
      sectorViews.set(index, 'before');
      paintSectorView(step, 'before');
      if (button.dataset.sectorView === 'before' || wasPlaying) return;
      if (reduceMotion?.matches || !window.requestAnimationFrame) { finish(); return; }
      micro.dataset.view = 'playing';
      micro.querySelector('.sector-view-prompt').textContent = '點圖停止';
      micro.querySelector('.sector-view-label').textContent = step.action + '…';
      caption.textContent = '操作進行中';
      const draw = sectorOperation.draw;
      const started = window.performance.now();
      const duration = sectorOperation.duration || 1460;
      function tick(now) {
        const current = Number($('#step-nav [aria-current="step"]')?.dataset.step);
        if (current !== index || !svg.isConnected || !diagramFrame) { stopDiagram(); return; }
        const progress = Math.min(1, Math.max(0, (now - started) / duration));
        if (progress === 1 || reduceMotion?.matches) { finish(); return; }
        draw(svg, progress);
        diagramFrame = window.requestAnimationFrame(tick);
      }
      diagramFrame = window.requestAnimationFrame(tick);
    });
    document.addEventListener('reading-viewchange', event => {
      if (event.detail.id !== 'lab') stopDiagram(true);
      if (chip) refreshLab();
    });
    const nav = $('#step-nav');
    quickNext?.addEventListener('click', () => {
      queueMicrotask(() => {
        refreshLab();
        if (location.hash === '#industry') return;
        micro.querySelector('[data-sector-operate], [data-sim-graphic], [data-chip-graphic]')?.focus();
      });
    });
    new MutationObserver(() => queueMicrotask(refreshLab)).observe(nav, { childList:true });
    ['#action-button','#previous-step','#next-step'].forEach(selector => $(selector)?.addEventListener('click', () => queueMicrotask(refreshLab)));
    $('#industry-grid')?.addEventListener('click', event => { if (event.target.closest('[data-related-step]')) queueMicrotask(refreshLab); });
    $('.journey-line')?.addEventListener('click', () => queueMicrotask(refreshLab));
    refreshLab();
  }

  function enhanceIndustry() {
    const grid = $('#industry-grid');
    if (!grid) return;
    const flow = document.createElement('div');
    flow.id = 'industry-flow';
    flow.className = 'industry-flow';
    flow.setAttribute('role', 'group');
    flow.setAttribute('aria-label', '互動產業鏈');
    grid.before(flow);
    let active = 0;
    function sync() {
      const cards = [...grid.querySelectorAll('.industry-card')];
      const visible = cards.map((card, i) => ({card, i})).filter(entry => !entry.card.hidden);
      if (!visible.some(entry => entry.i === active)) active = visible[0]?.i ?? 0;
      flow.innerHTML = visible.map(({card, i}) => `<button type="button" class="flow-node" data-node="${i}" aria-pressed="${i === active}" aria-controls="industry-grid"><span class="flow-node-icon" aria-hidden="true">${['◇','▣','⬡','◈','▤','▦'][i % 6]}</span><strong>${esc(card.querySelector('h3')?.textContent || '')}</strong><span class="flow-mini-coverage" aria-hidden="true">${[...card.querySelectorAll('.coverage-cell')].map(cell => `<i class="${cell.classList.contains('is-covered') ? 'is-covered' : ''}"></i>`).join('')}</span></button>`).join('');
      cards.forEach((card, i) => card.classList.toggle('is-active', i === active));
    }
    flow.addEventListener('click', event => {
      const node = event.target.closest('[data-node]');
      if (!node) return;
      active = Number(node.dataset.node);
      sync();
      flow.querySelector(`[data-node="${active}"]`)?.focus();
    });
    new MutationObserver(sync).observe(grid, { childList:true });
    $('#career-filters')?.addEventListener('click', () => queueMicrotask(sync));
    sync();
  }

  function enhanceGlossary() {
    const list = $('#glossary-list');
    if (!list) return;
    function decorate() {
      [...list.querySelectorAll('details')].forEach((card, i) => {
        if (card.dataset.visualized) return;
        card.dataset.visualized = 'true';
        const summary = card.querySelector('summary');
        const term = summary.firstChild?.textContent || '';
        const icon = document.createElement('span');
        icon.className = 'flashcard-symbol';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = ['◎','▦','◈','◇','✧','▱'][i % 6];
        summary.prepend(icon);
        const index = steps.findIndex(step => `${step.title} ${step.summary} ${step.detail.join(' ')}`.includes(term));
        if (index >= 0) {
          const link = document.createElement('a');
          link.href = '#lab';
          link.dataset.glossaryStep = String(index);
          link.textContent = `出現在第 ${index + 1} 步 →`;
          card.append(link);
        }
      });
    }
    list.addEventListener('click', event => {
      const link = event.target.closest('[data-glossary-step]');
      if (!link) return;
      event.preventDefault();
      $('#step-nav').querySelector(`[data-step="${link.dataset.glossaryStep}"]`)?.click();
      location.hash = 'lab';
    });
    new MutationObserver(decorate).observe(list, {childList:true});
    decorate();
  }

  function enhanceQuiz() {
    const quiz = $('#quiz');
    const target = $('#final-quiz');
    if (!quiz || !target || steps.length < 4) return;
    const challenge = document.createElement('div');
    challenge.className = 'visual-challenges';
    const desired = chip ? 2 : 1;
    const correctPicture = 1;
    const choices = chip
      ? ['<circle cx="70" cy="55" r="35" fill="var(--stage-wafer)"/>','<rect x="34" y="20" width="72" height="70" rx="8" fill="var(--stage-photoresist)"/><path d="M50 37h40m-40 15h40m-40 15h40" stroke="var(--stage-bg)" stroke-width="5"/>','<path d="M30 80h80V62H85V40H58v22H30z" fill="var(--stage-accent)"/>']
      : [0,1,2].map(i => window.SectorVisuals.picture(steps[i], true));
    challenge.innerHTML = `<h4>看圖挑戰 <small>不計分</small></h4><p>哪張圖代表「${esc(steps[desired].title)}」？</p><div class="picture-options" role="group" aria-label="選擇製程圖">${choices.map((art, i) => `<button type="button" data-picture="${i}" aria-pressed="false" aria-label="選擇圖 ${String.fromCharCode(65 + i)}"><svg viewBox="0 0 140 110" aria-hidden="true">${chip ? art : ''}</svg>${chip ? '' : `<span class="picture-sector-art">${art}</span>`}<span>圖 ${String.fromCharCode(65 + i)}</span></button>`).join('')}</div><p class="picture-feedback" role="status"></p>`;
    if (chip || sector.flowMode !== 'topics') {
      const ids = chip ? [0,2,7,8] : [0,1,2,3];
      const shuffled = [ids[2],ids[0],ids[3],ids[1]];
      challenge.insertAdjacentHTML('beforeend', `<div class="order-challenge"><h4>排出流程 <small>不計分</small></h4><p>拖動卡片，或按上移／下移調整順序。</p><ol class="order-list">${shuffled.map(id => `<li data-order-item="${id}"><button type="button" class="order-handle" aria-label="拖動${esc(shortNames[id])}調整順序">☰</button><span>${esc(shortNames[id])}</span><button type="button" data-move="up" aria-label="將${esc(shortNames[id])}上移">↑</button><button type="button" data-move="down" aria-label="將${esc(shortNames[id])}下移">↓</button></li>`).join('')}</ol><button type="button" class="order-check">檢查順序</button><p class="order-feedback" role="status"></p></div>`);
    }
    target.before(challenge);
    challenge.addEventListener('click', event => {
      const picture = event.target.closest('[data-picture]');
      if (picture) {
        const correct = Number(picture.dataset.picture) === correctPicture;
        challenge.querySelectorAll('[data-picture]').forEach(item => item.setAttribute('aria-pressed', String(item === picture)));
        challenge.querySelector('.picture-feedback').textContent = correct ? '答對！你辨認了這一步。' : `再看看圖與「${steps[desired].title}」的關係。`;
      }
      const move = event.target.closest('[data-move]');
      if (move) {
        const item = move.closest('[data-order-item]');
        if (move.dataset.move === 'up' && item.previousElementSibling) item.previousElementSibling.before(item);
        if (move.dataset.move === 'down' && item.nextElementSibling) item.nextElementSibling.after(item);
        move.focus();
        challenge.querySelector('.order-feedback').textContent = `${item.querySelector('span').textContent}現在排第 ${[...item.parentElement.children].indexOf(item) + 1}。`;
      }
      if (event.target.closest('.order-check')) {
        const current = [...challenge.querySelectorAll('[data-order-item]')].map(item => Number(item.dataset.orderItem));
        const expected = chip ? [0,2,7,8] : [0,1,2,3];
        challenge.querySelector('.order-feedback').textContent = current.every((value, i) => value === expected[i]) ? '順序正確！' : '仍有步驟未排對，可以再調整。';
      }
    });
    let dragged = null;
    let dropTarget = null;
    function clearDrag() {
      dragged?.classList.remove('is-dragging');
      dropTarget?.classList.remove('is-drop-target');
      dragged = null;
      dropTarget = null;
    }
    challenge.addEventListener('pointerdown', event => {
      const handle = event.target.closest('.order-handle');
      if (!handle || (event.pointerType === 'mouse' && event.button !== 0)) return;
      dragged = handle.closest('[data-order-item]');
      dragged.classList.add('is-dragging');
      handle.setPointerCapture?.(event.pointerId);
    });
    challenge.addEventListener('pointermove', event => {
      if (!dragged) return;
      const target = document.elementFromPoint?.(event.clientX, event.clientY)?.closest?.('[data-order-item]');
      if (dropTarget !== target) dropTarget?.classList.remove('is-drop-target');
      dropTarget = target && target !== dragged ? target : null;
      dropTarget?.classList.add('is-drop-target');
    });
    challenge.addEventListener('pointerup', event => {
      if (!dragged) return;
      const targetItem = dropTarget || document.elementFromPoint?.(event.clientX, event.clientY)?.closest?.('[data-order-item]');
      if (targetItem && targetItem !== dragged) {
        if (event.clientY > targetItem.getBoundingClientRect().top + targetItem.getBoundingClientRect().height / 2) targetItem.after(dragged);
        else targetItem.before(dragged);
      }
      clearDrag();
      challenge.querySelector('.order-feedback').textContent = '順序已調整，可按「檢查順序」。';
    });
    challenge.addEventListener('pointercancel', clearDrag);
    challenge.addEventListener('keydown', event => { if (event.key === 'Escape') clearDrag(); });
  }

  enhanceHero();
  enhanceConcepts();
  enhanceLab();
  enhanceIndustry();
  enhanceGlossary();
  enhanceQuiz();
  document.documentElement.classList.add('studio-visualized');
})();
