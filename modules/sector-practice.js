(() => {
  const motion = (label, x, y, endX, endY, endFraction = 1) => ({ label, from:[x,y], to:[endX,endY], endFraction });
  const physical = {
    solar: {
      0:[motion('將原料送入處理區', 92, 89, 178, 111, .57), motion('把處理後嘅矽移到收集位', 192, 120, 304, 135)],
      1:[motion('推動線鋸切入矽晶錠', 171, 47, 171, 133, .48), motion('將切出嘅薄片拉開', 216, 117, 306, 117)],
      2:[motion('移動工具形成電池片表面接點', 110, 65, 282, 65)],
      5:[motion('把電力引向用電端', 106, 117, 329, 117)]
    },
    ev: {
      0:[motion('將材料移入混合區', 80, 78, 193, 122, .55), motion('移動攪拌工具混合漿料', 194, 72, 250, 118)],
      1:[motion('推動塗佈工具沿金屬箔移動', 92, 101, 301, 101)],
      2:[motion('將材料層疊合', 102, 64, 191, 118, .64), motion('把疊好嘅材料推入外殼', 206, 109, 316, 109)],
      3:[motion('把充放電測試工具接到電芯', 94, 94, 280, 94)],
      4:[motion('把電芯移入電池包框內', 100, 62, 211, 121, .65), motion('把管理系統接入電池包', 296, 55, 260, 125)],
      5:[motion('沿路傳送能量去車輪', 85, 108, 320, 108)],
      7:[motion('把退役電池移到檢查區', 83, 106, 203, 106, .55), motion('將物料移到回收區', 206, 106, 321, 106)]
    },
    renewable: {
      0:[motion('把入射光移向太陽能板', 67, 66, 196, 113)],
      1:[motion('拖動葉片推進轉動', 185, 63, 258, 114)],
      2:[motion('引水流經水輪', 75, 108, 282, 108)],
      3:[motion('沿管道移動熱流帶動渦輪', 99, 125, 284, 96)],
      4:[motion('將電力沿輸電路線送往用戶', 80, 89, 330, 101)]
    },
    construction: { 4:[motion('移動檢查工具掃過設備', 89, 88, 309, 88)] },
    logistics: {
      1:[motion('合上包裝', 159, 56, 159, 120, .55), motion('把標籤貼喺包裹上', 280, 73, 202, 124)],
      2:[motion('把貨件搬入儲存架', 83, 134, 295, 102)],
      5:[motion('沿路運送貨件到收件位置', 77, 128, 326, 126)]
    },
    water: {
      2:[motion('沿食水管網引水到用戶', 96, 124, 301, 126)],
      3:[motion('沿獨立管網引海水到沖廁設備', 96, 124, 301, 126)]
    },
    robotics: { 3:[
      motion('將夾具落到物件上方', 225, 86, 225, 128, .34),
      motion('移動已夾住嘅物件到平台上方', 225, 128, 315, 68, .79),
      motion('把物件放到平台上', 315, 68, 315, 123)
    ] },
    fashion: {
      1:[motion('拉動纖維集合成紗線', 77, 92, 314, 93)],
      2:[motion('把緯線穿過經線', 73, 106, 304, 106)]
    },
    'agriculture-food': {
      1:[motion('沿種植區移動供水位置', 65, 84, 202, 84)],
      2:[motion('把收割嘅作物移到收集籃', 132, 121, 309, 135)],
      3:[motion('沿備貨區把作物送入包裝箱', 133, 149, 310, 133)]
    },
    electronics: {2:[motion('移動工具沿板面形成線路', 84, 69, 317, 69)]},
    environment: {2:[motion('把待處理水引過過濾區', 83, 118, 310, 119)]},
    'food-service': {4:[motion('把備好嘅物品送到交付位置', 131, 149, 306, 130)]}
  };

  const workpieces = {
    collect:'材料或資料', sort:'待分類項目', join:'組成部分', split:'分拆後嘅項目', build:'準備好嘅部分'
  };
  const sorting = {
    environment:{4:[['紙盒','菜葉','金屬罐'], ['紙材','有機物','金屬']]},
    'food-service':{2:[['生肉','蔬果','已煮熟食物'], ['生肉容器','蔬果容器','熟食容器']]},
    waste:{1:[['紙盒','菜葉','金屬罐'], ['紙材','有機物','金屬']]}
  };
  const splitModes = new Set(['sort','split']);
  const saved = new Map();
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const pointInView = (point, from, to) => {
    const [x,y] = point;
    const dx = to[0] - from[0], dy = to[1] - from[1];
    return clamp(((x - from[0]) * dx + (y - from[1]) * dy) / (dx * dx + dy * dy), 0, 1);
  };

  function plan(model, sectorId, index) {
    const categories = sorting[sectorId]?.[index];
    if (categories && !model.mode) {
      const [labels, bins] = categories;
      return {
        multiple:true, separated:true, reusableTargets:true, partSelector:'[data-motion-object^="part-"]',
        labels:bins,
        targets:[[92,156],[196,156],[301,156]],
        items:Array.from({length:6}, (_, i) => ({
          label:labels[i % 3], from:[89+(i%3)*106,i < 3 ? 47 : 93], goal:i%3,
          to:[83+(i%3)*105+(i < 3 ? 0 : 17),158]
        }))
      };
    }
    if (model.parts) {
      const positions = model.parts === 4 ? [[55,72],[125,72],[55,143],[125,143]] : [[89,57],[89,111],[89,164]];
      const separated = splitModes.has(model.mode);
      return {
        multiple:true, separated,
        items:positions.map(([x,y], i) => ({
          label: (model.mode === 'split' && sectorId === 'networks' ? '封包' : workpieces[model.mode]) + ' ' + (i+1),
          from:[x,y],
          to:separated ? [x + 222,y] : [311,106],
          goal:separated ? i : 0
        }))
      };
    }
    const motions = physical[sectorId]?.[index];
    if (motions) return {items:motions};
    if (model.mode === 'scan') return {items:[motion('移動檢查工具，掃過要核對嘅範圍', 55, 83, 136, 123)], scan:true};
    if (model.mode === 'change') return {items:[
      motion('將待處理項目送入處理區', 110, 91, 200, 91, .5),
      motion('將處理後嘅項目移到結果區', 200, 91, 301, 91)
    ]};
    return {items:[motion('把圖中嘅項目沿路送到目的地', 106, 109, 308, 109)]};
  }

  function mount(root, {model, step, sectorId, index, done, complete}) {
    const spec = plan(model, sectorId, index);
    const {items, multiple, separated} = spec;
    const key = sectorId + ':' + index;
    const history = saved.get(key) || {placed:new Set(), phase:done ? items.length : 0};
    if (done && multiple && !saved.has(key)) items.forEach((_, i) => history.placed.add(i));
    saved.set(key, history);
    const stage = document.createElement('div');
    stage.className = 'practice-stage';
    stage.innerHTML = model.scene;
    const svg = stage.querySelector('svg');
    const [, , width, height] = svg.getAttribute('viewBox').split(/\s+/).map(Number);
    const buttons = document.createElement('div');
    buttons.className = 'practice-points';
    stage.append(buttons);
    const hint = document.createElement('p');
    hint.className = 'practice-hint';
    hint.textContent = multiple ? '拖動圖中嘅項目去目標位置。亦可以先點一件，再點目標。'
      : '沿圖中嘅指示拖動工具或物件。亦可以先點操作點，再點目標。';
    const status = document.createElement('p');
    status.className = 'sector-view-label practice-status';
    status.setAttribute('role', 'status');
    root.innerHTML = '<div class="sector-view-controls"><button type="button" data-practice-reset>重做</button><button type="button" data-practice-demo>播放示範</button></div>';
    root.prepend(hint, stage, status);
    const reset = root.querySelector('[data-practice-reset]');
    const demo = root.querySelector('[data-practice-demo]');
    const controller = new AbortController();
    const signal = controller.signal;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const parts = [...svg.querySelectorAll(spec.partSelector || '[data-part]')];
    let selected = -1;
    let active;
    let frame = 0;
    let preview = false;
    let suppressClick = 0;

    function control(kind, number) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset[kind] = number;
      button.className = kind === 'practiceItem' ? 'practice-item' : 'practice-drop';
      button.innerHTML = '<span aria-hidden="true"></span>';
      buttons.append(button);
      return button;
    }
    const origins = (multiple ? items : items.slice(0,1)).map((_, i) => control('practiceItem', i));
    const targets = (spec.targets || (separated ? items : items.slice(0,1))).map((_, i) => control('practiceDrop', i));
    if (spec.labels) {
      stage.classList.add('practice-category-board');
      svg.querySelector('[data-scene]').insertAdjacentHTML('beforeend', spec.targets.map(([x], i) =>
        `<text x="${x}" y="205" text-anchor="middle" fill="var(--stage-stroke)" font-size="17">${spec.labels[i]}</text>`).join(''));
    }
    const finished = () => (multiple ? history.placed.size : history.phase) === items.length;
    const current = () => items[Math.min(items.length - 1, history.phase)];
    const info = () => finished() ? step.visual.after : multiple
      ? (spec.labels ? '逐件分到合適嘅容器。' : separated ? '將每件嘢放入同號碼嘅位置。' : '逐件移入目標區，再睇合成結果。')
      : current().label + '。';
    const drawAt = fraction => model.draw(svg, fraction);
    function position(element, [x,y]) {
      element.style.setProperty('--practice-x', x / width * 100 + '%');
      element.style.setProperty('--practice-y', y / height * 100 + '%');
    }
    function motionFraction() {
      if (finished()) return 1;
      const ratio = active?.ratio || 0;
      if (spec.scan) return ratio * .6;
      const start = history.phase ? items[history.phase-1].endFraction : 0;
      return start + (current().endFraction - start) * ratio;
    }
    function render(message) {
      const ready = finished();
      root.dataset.view = ready ? 'after' : 'before';
      root.dataset.practiceCount = String(multiple ? history.placed.size : history.phase);
      root.dataset.practiceTotal = String(items.length);
      stage.classList.toggle('is-complete', ready);
      buttons.hidden = ready;
      if (multiple) {
        drawAt(ready ? 1 : history.placed.size / items.length * .55);
        items.forEach((item, i) => {
          const placed = history.placed.has(i);
          const destination = separated ? item.to : [279 + i*22, 129 + (i%2)*13];
          const point = active?.moved && active.index === i ? active.point : placed ? destination : item.from;
          parts[i].setAttribute('visibility', ready && !spec.partSelector ? 'hidden' : 'visible');
          parts[i].setAttribute('transform', `translate(${point.join(' ')})`);
          origins[i].hidden = placed;
          origins[i].setAttribute('aria-label', item.label);
          origins[i].setAttribute('aria-pressed', String(i === selected));
          origins[i].dataset.practiceGoal = String(item.goal);
          origins[i].firstElementChild.textContent = spec.labels ? item.label : separated ? String(i+1) : '⋮';
          position(origins[i], item.from);
        });
        targets.forEach((target, i) => {
          target.hidden = separated && !spec.reusableTargets && history.placed.has(i);
          target.firstElementChild.textContent = separated && !spec.labels ? String(i+1) : '◎';
          target.setAttribute('aria-label', spec.labels?.[i] || (separated ? '位置 ' + (i+1) : '放入目標位置'));
          position(target, spec.targets?.[i] || items[i].to);
        });
      } else {
        drawAt(motionFraction());
        origins[0].setAttribute('aria-label', current().label);
        origins[0].setAttribute('aria-pressed', String(selected === 0));
        origins[0].dataset.practiceGoal = '0';
        origins[0].firstElementChild.textContent = '⋮';
        targets[0].firstElementChild.textContent = '◎';
        targets[0].setAttribute('aria-label', '完成呢個操作嘅目標位置');
        position(origins[0], current().from);
        position(targets[0], current().to);
      }
      if (!active || typeof message === 'string') status.textContent = message ?? info();
    }
    function drop(index, target) {
      const focusInside = buttons.contains(document.activeElement);
      selected = -1;
      if (target < 0 || (separated && items[index].goal !== target)) {
        render('未到正確位置，試吓再移到圖中標示嘅目標。');
        return;
      }
      if (multiple) history.placed.add(index);
      else history.phase++;
      render();
      if (finished()) complete();
      if (focusInside) (origins.find(button => !button.hidden && !finished()) || reset).focus({preventScroll:true});
    }
    function toStage(event) {
      const box = stage.getBoundingClientRect();
      return [clamp((event.clientX-box.left)/box.width*width,0,width), clamp((event.clientY-box.top)/box.height*height,0,height)];
    }
    function targetAt(event) {
      return targets.findIndex(target => {
        if (target.hidden) return false;
        const rect = target.getBoundingClientRect();
        return event.clientX >= rect.left - 5 && event.clientX <= rect.right + 5 &&
          event.clientY >= rect.top - 5 && event.clientY <= rect.bottom + 5;
      });
    }
    buttons.addEventListener('pointerdown', event => {
      const origin = event.target.closest('[data-practice-item]');
      if (!origin || active || event.button !== 0 || finished() || preview) return;
      const index = Number(origin.dataset.practiceItem);
      active = { id:event.pointerId, index, origin, point:toStage(event), x:event.clientX, y:event.clientY };
      origin.setPointerCapture?.(event.pointerId);
    }, {signal});
    buttons.addEventListener('pointermove', event => {
      if (active?.id !== event.pointerId) return;
      active.moved ||= Math.hypot(event.clientX-active.x,event.clientY-active.y) > 6;
      if (!active.moved) return;
      active.point = toStage(event);
      active.ratio = pointInView(active.point, current().from, current().to);
      stage.classList.add('is-dragging');
      render();
    }, {signal});
    function release(event) {
      if (active?.id !== event.pointerId) return;
      const {index, moved} = active;
      active = undefined;
      stage.classList.remove('is-dragging');
      if (event.type !== 'pointerup') { render(); return; }
      if (!moved) return;
      suppressClick = performance.now() + 250;
      drop(index, targetAt(event));
    }
    for (const type of ['pointerup','pointercancel','lostpointercapture']) buttons.addEventListener(type, release, {signal});

    buttons.addEventListener('click', event => {
      const origin = event.target.closest('[data-practice-item]');
      const target = event.target.closest('[data-practice-drop]');
      if (event.detail && performance.now() < suppressClick) return;
      if (origin) {
        selected = Number(origin.dataset.practiceItem);
        render('已選取。點一下圖中嘅目標位置。');
        if (!event.detail) targets.find(button => !button.hidden)?.focus({preventScroll:true});
      }
      if (target) {
        if (selected < 0) render('先揀圖中要移動嘅物件或者工具。');
        else drop(selected, Number(target.dataset.practiceDrop));
      }
    }, {signal});
    buttons.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || selected < 0) return;
      const origin = origins[selected];
      selected = -1;
      render();
      origin?.focus();
    }, {signal});

    function suspend() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      preview = false;
      const drag = active;
      active = undefined;
      if (drag?.origin.hasPointerCapture?.(drag.id)) drag.origin.releasePointerCapture(drag.id);
      stage.classList.remove('is-dragging');
      demo.textContent = '播放示範';
      render();
    }
    demo.addEventListener('click', () => {
      if (preview) { suspend(); return; }
      preview = true;
      selected = -1;
      buttons.hidden = true;
      demo.textContent = '停止示範';
      root.dataset.view = 'playing';
      status.textContent = step.action + '…';
      const finish = () => {
        frame = 0;
        drawAt(1);
        root.dataset.view = 'preview';
        status.textContent = step.visual.after;
        demo.textContent = '返回練習';
      };
      if (reduce?.matches || !window.requestAnimationFrame) { finish(); return; }
      drawAt(0);
      const start = performance.now();
      function tick(now) {
        const fraction = clamp((now-start)/(model.duration || 1460),0,1);
        if (fraction === 1 || reduce?.matches) { finish(); return; }
        drawAt(fraction);
        frame = window.requestAnimationFrame(tick);
      }
      frame = window.requestAnimationFrame(tick);
    }, {signal});
    reset.addEventListener('click', () => {
      history.placed.clear();
      history.phase = 0;
      selected = -1;
      suspend();
      origins[0].focus({preventScroll:true});
    }, {signal});
    document.addEventListener('reading-viewchange', event => { if (event.detail.id !== 'lab') suspend(); }, {signal});
    root.addEventListener('labmodechange', event => { if (!event.detail.visible) suspend(); }, {signal});
    render();
    return () => { suspend(); controller.abort(); };
  }
  window.SectorPractice = Object.freeze({mount});
})();
