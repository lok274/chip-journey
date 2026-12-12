(() => {
  const key = 'chip-journey-subject-experiments-v1';
  const levels = ['basic','intermediate','advanced','university','professional'];
  const lessonIds = new Set();
  for (const [industryId, data] of Object.entries(window.IndustrySubjects || {})) {
    for (const [subjectIndex] of (data.subjects || []).entries()) {
      for (const level of levels) lessonIds.add(`${industryId}:${level}:${subjectIndex}`);
    }
  }
  let stamps = Object.create(null);
  let persistent = true;

  function read(raw) {
    const result = Object.create(null);
    try {
      const saved = JSON.parse(raw);
      if (![1,2].includes(saved?.version) || !saved.stamps || typeof saved.stamps !== 'object') return result;
      for (const id of lessonIds) if (saved.stamps[id] === true) result[id] = true;
      for (const [industryId, record] of Object.entries(window.SubjectExperiments || {})) {
        if (saved.stamps[industryId] === true) result[`${industryId}:basic:${record.subjectIndex}`] = true;
      }
    } catch { /* Missing or damaged local data starts a fresh collection. */ }
    return result;
  }
  try { stamps = read(localStorage.getItem(key)); }
  catch { persistent = false; }
  const emit = () => document.dispatchEvent(new CustomEvent('subject-experiment-progress-change'));
  const progress = {
    has: id => stamps[id] === true,
    count: () => Object.keys(stamps).length,
    total: () => lessonIds.size,
    isPersistent: () => persistent,
    mark(id) {
      if (!lessonIds.has(id) || stamps[id]) return;
      stamps[id] = true;
      if (persistent) {
        try { localStorage.setItem(key, JSON.stringify({version:2, stamps})); }
        catch { persistent = false; }
      }
      emit();
    },
    clear() {
      stamps = Object.create(null);
      let removed = true;
      try { localStorage.removeItem(key); }
      catch { persistent = false; removed = false; }
      emit();
      return removed;
    }
  };
  window.addEventListener('storage', event => {
    if (!persistent || (event.key !== key && event.key !== null)) return;
    stamps = event.key === null ? Object.create(null) : read(event.newValue);
    emit();
  });

  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const svg = (tag, attrs = {}) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
    return node;
  };

  function enhance(figure, {industryId, record, visual, stampId}) {
    if (!figure || !record || !visual || !stampId) return figure;
    figure.classList.add('subject-experiment');
    figure.querySelector('.subject-concept-heading').textContent = '圖上實驗 · 先估，再試';
    const original = figure.querySelector('.subject-concept-diagram');
    const stage = el('div', null, `subject-experiment-stage subject-experiment-${record.mode}`);
    stage.dataset.industry = industryId;
    const setup = el('p', record.setup, 'subject-experiment-setup');
    const graphic = el('div', null, 'subject-experiment-graphic');
    const lines = svg('svg', {class:'subject-experiment-lines', 'aria-hidden':'true', focusable:'false'});
    const nodes = el('div', null, `subject-experiment-nodes subject-experiment-nodes-${visual.kind}`);
    const nodeElements = visual.labels.map((label, index) => {
      const item = el('span', label, 'subject-experiment-node');
      item.dataset.node = index;
      nodes.append(item);
      return item;
    });
    const tokenLayer = el('div', null, 'subject-experiment-token-layer');
    const scene = el('div', null, 'subject-experiment-scene');
    scene.hidden = true;
    const metric = el('p', null, 'subject-experiment-metric');
    metric.hidden = true;
    const metricText = el('span');
    const meter = el('span', null, 'subject-experiment-meter');
    meter.setAttribute('aria-hidden', 'true');
    const meterFill = el('span');
    meter.append(meterFill);
    metric.append(metricText, meter);
    graphic.append(lines, nodes, tokenLayer, scene, metric);
    const status = el('p', '先選一個預測，再親手試兩種條件。', 'subject-experiment-status');
    status.setAttribute('role', 'status');
    const prediction = el('form', null, 'subject-experiment-prediction');
    const predictGroup = el('fieldset');
    predictGroup.append(el('legend', record.prediction.question));
    record.prediction.options.forEach((option, index) => {
      const label = el('label');
      const input = el('input');
      input.type = 'radio';
      input.name = `subject-predict-${industryId}`;
      input.value = String(index);
      input.required = true;
      label.append(input, document.createTextNode(option));
      predictGroup.append(label);
    });
    const predictButton = el('button', '記低預測，開始實驗');
    predictButton.type = 'submit';
    prediction.append(predictGroup, predictButton);

    const controls = el('div', null, 'subject-experiment-controls');
    controls.hidden = true;
    controls.append(el('p', '請試至少兩種條件，觀察圖中有咩改變。'));
    const actionButtons = [];
    const groups = record.controlGroups;
    let selections = groups?.map(() => -1);
    if (groups?.length) {
      groups.forEach((group, groupIndex) => {
        const fieldset = el('fieldset');
        fieldset.append(el('legend', group.label));
        group.options.forEach((option, optionIndex) => {
          const label = el('label');
          const radio = el('input');
          radio.type = 'radio';
          radio.name = `subject-control-${industryId}-${groupIndex}`;
          radio.value = String(optionIndex);
          radio.addEventListener('change', () => {
            selections[groupIndex] = optionIndex;
            if (selections.every(index => index >= 0)) {
              const actionIndex = selections.reduce((total, value, i) => total * groups[i].options.length + value, 0);
              run(actionIndex);
            }
          });
          label.append(radio, document.createTextNode(option));
          fieldset.append(label);
        });
        controls.append(fieldset);
      });
    } else {
      const row = el('div', null, 'subject-experiment-action-row');
      record.actions.forEach((action, index) => {
        const button = el('button', action.label, 'subject-experiment-action');
        button.type = 'button';
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', () => run(index));
        actionButtons.push(button);
        row.append(button);
      });
      controls.append(row);
    }

    const reason = el('form', null, 'subject-experiment-reason');
    reason.hidden = true;
    const reasonGroup = el('fieldset');
    reasonGroup.append(el('legend', record.reason.question));
    record.reason.options.forEach((option, index) => {
      const label = el('label');
      const input = el('input');
      input.type = 'radio';
      input.name = `subject-reason-${industryId}`;
      input.value = String(index);
      input.required = true;
      label.append(input, document.createTextNode(option));
      reasonGroup.append(label);
    });
    const reasonButton = el('button', '解釋原因，領取印章');
    reasonButton.type = 'submit';
    reason.append(reasonGroup, reasonButton);
    const completion = el('p', null, 'subject-experiment-completion');
    completion.hidden = !progress.has(stampId);
    if (!completion.hidden) completion.textContent = '✓ 呢節學科探索印章已收集';
    const replay = el('button', '重新探索', 'subject-experiment-replay');
    replay.type = 'button';
    replay.hidden = true;
    const caveat = el('p', record.caveat, 'subject-experiment-caveat');
    const source = el('a', '查看概念來源', 'subject-experiment-source');
    source.href = record.sourceUrl;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    stage.append(setup, graphic, prediction, controls, status, reason, completion, replay, caveat, source);
    original.replaceWith(stage);

    let predictionIndex = -1;
    let visited = new Set();
    let motion = [];
    let runId = 0;
    let activeIndex = -1;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const stop = () => { runId++; motion.forEach(item => item.cancel()); motion = []; tokenLayer.replaceChildren(); };

    function pathsFor(action) { return action.routes || [action.route || []]; }
    function draw(action) {
      lines.replaceChildren();
      const bounds = graphic.getBoundingClientRect();
      if (!bounds.width) return [];
      lines.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
      const points = nodeElements.map(node => {
        const box = node.getBoundingClientRect();
        return {x:(box.left + box.right) / 2 - bounds.left, y:box.top - bounds.top - 20};
      });
      pathsFor(action).forEach((path, pathIndex) => {
        for (let i = 1; i < path.length; i++) {
          const a = points[path[i-1]], b = points[path[i]];
          if (!a || !b) continue;
          const line = svg('line', {x1:a.x, y1:a.y, x2:b.x, y2:b.y, class:`subject-experiment-line lane-${pathIndex}`});
          lines.append(line);
        }
      });
      return points;
    }
    function animate(action, points, currentRun) {
      tokenLayer.replaceChildren();
      pathsFor(action).forEach((path, lane) => {
        if (!path.length || !points.length) return;
        const token = el('span', pathsFor(action).length > 1 ? (lane === 0 ? '離子' : '電子') : record.token, `subject-experiment-token lane-${lane}`);
        tokenLayer.append(token);
        const frames = path.map(index => ({transform:`translate(${points[index].x}px, ${points[index].y}px) translate(-50%, -50%)`}));
        if (!frames.length) return;
        token.style.transform = frames.at(-1).transform;
        if (!reduced?.matches && token.animate && frames.length > 1) {
          const animation = token.animate(frames, {duration:Math.max(500, path.length * 280), easing:'ease-in-out'});
          motion.push(animation);
          animation.finished.catch(() => {}).then(() => { if (runId === currentRun) token.style.transform = frames.at(-1).transform; });
        }
      });
    }
    function refreshLayout() {
      if (activeIndex < 0 || !graphic.getBoundingClientRect().width) return;
      motion.forEach(item => item.cancel());
      motion = [];
      const action = record.actions[activeIndex];
      const points = draw(action);
      pathsFor(action).forEach((path, lane) => {
        const last = points[path.at(-1)];
        if (!last) return;
        let token = tokenLayer.children[lane];
        if (!token) {
          token = el('span', pathsFor(action).length > 1 ? (lane === 0 ? '離子' : '電子') : record.token, `subject-experiment-token lane-${lane}`);
          tokenLayer.append(token);
        }
        token.style.transform = `translate(${last.x}px, ${last.y}px) translate(-50%, -50%)`;
      });
    }
    window.addEventListener('resize', refreshLayout);
    function renderScene(action, index) {
      scene.replaceChildren();
      scene.hidden = false;
      scene.className = 'subject-experiment-scene';
      if (industryId === 'networks') {
        scene.classList.add('scene-networks');
        const primary = el('span', '主路 ×', 'network-lane');
        const alternate = el('span', index === 0 ? '替代路 →' : '替代路 ×', 'network-lane');
        alternate.dataset.open = index === 0 ? 'true' : 'false';
        scene.append(primary, alternate);
      } else if (industryId === 'sensors' && Number.isFinite(action.metricValue)) {
        scene.classList.add('scene-sensors');
        for (const [label, value] of [['實際環境', 25], ['感測器顯示', action.metricValue]]) {
          const row = el('div', null, 'sensor-row');
          row.append(el('span', label));
          const scale = el('span', null, 'sensor-scale');
          const mark = el('span', null, 'sensor-mark');
          mark.style.left = `${Math.max(0, Math.min(100, (value - 20) * 10))}%`;
          mark.setAttribute('aria-hidden', 'true');
          scale.append(mark);
          row.append(scale, el('b', `${value} °C`));
          scene.append(row);
        }
      } else if (industryId === 'aerospace' && Number.isFinite(action.liftRatio)) {
        scene.classList.add('scene-forces');
        const lift = el('span', '↑ 升力', 'force-lift');
        const weight = el('span', '↓ 重力', 'force-weight');
        lift.style.setProperty('--force-length', `${Math.round(action.liftRatio * 108)}px`);
        scene.append(lift, weight);
      } else if (industryId === 'media') {
        scene.classList.add('scene-media');
        const frame = el('span', null, 'media-frame');
        const sample = el('span', '標誌', 'media-logo');
        sample.dataset.format = index === 0 ? 'png' : 'jpeg';
        frame.append(sample);
        scene.append(frame, el('span', index === 0 ? '棋盤格仍可透出' : '白色底色遮住棋盤格'));
      } else if (industryId === 'advertising') {
        scene.classList.add('scene-advertising');
        const poster = el('span', null, 'ad-poster');
        poster.dataset.contrast = index === 0 ? 'clear' : 'weak';
        poster.setAttribute('aria-hidden', 'true');
        poster.append(el('b', '探索新知'), el('span', '看一看 →'));
        scene.append(poster, el('span', index === 0 ? '標題與提示有清楚層次' : '標題與提示難以分辨'));
      } else if (industryId === 'retail') {
        scene.classList.add('scene-retail');
        const shelf = el('span', null, 'retail-shelf');
        shelf.append(el('b', '降價'), el('span', index === 0 ? '宣傳未核對' : '同時加入宣傳'));
        shelf.dataset.promotion = index === 0 ? 'off' : 'on';
        scene.append(shelf, el('span', index === 0 ? '目前只見到價格與銷量，其他條件未核對' : '兩項條件同時改變，難以單獨歸因'));
      } else if (industryId === 'fashion') {
        scene.classList.add('scene-fashion');
        const cloth = el('span', null, 'fabric-swatch');
        cloth.dataset.blend = index === 0 ? 'cotton' : 'mixed';
        cloth.setAttribute('aria-hidden', 'true');
        scene.append(cloth, el('span', index === 0 ? '示意：同一種纖維織成布' : '示意：兩種纖維混紡後織成布'));
      } else if (industryId === 'medical-devices' && Number.isFinite(action.thermometerFraction)) {
        scene.classList.add('scene-thermometer');
        const thermometer = el('span', null, 'thermometer');
        thermometer.style.setProperty('--thermometer-fill', `${action.thermometerFraction * 100}%`);
        thermometer.setAttribute('aria-hidden', 'true');
        scene.append(thermometer, el('span', '刻度高度相同，只有單位與數字改變'));
      } else if (industryId === 'accounting' && action.balance) {
        scene.classList.add('scene-balance');
        const total = Math.max(...record.actions.map(item => item.balance?.assets || 0));
        const rows = [
          ['資產', [action.balance.assets]],
          ['負債＋權益', [action.balance.liabilities, action.balance.equity]]
        ];
        for (const [label, amounts] of rows) {
          const row = el('div', null, 'balance-row');
          row.append(el('span', label));
          const bar = el('span', null, 'balance-bar');
          amounts.forEach((amount, part) => {
            const segment = el('span', `${amount}`, `balance-part balance-part-${part}`);
            segment.style.width = `${amount / total * 100}%`;
            bar.append(segment);
          });
          row.append(bar);
          scene.append(row);
        }
      } else {
        scene.hidden = true;
      }
    }
    function run(index) {
      const action = record.actions[index];
      if (!action) return;
      stop();
      const currentRun = runId;
      activeIndex = index;
      visited.add(index);
      actionButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      stage.dataset.action = String(index);
      stage.dataset.flowStrength = action.flowStrength || 'normal';
      nodeElements.forEach((node, i) => {
        node.textContent = action.nodeLabels?.[i] || visual.labels[i];
        node.style.transform = action.nodeOffsets?.[i] ? `translateY(${action.nodeOffsets[i]}px)` : '';
        node.classList.toggle('is-active', pathsFor(action).some(path => path.includes(i)));
        node.classList.toggle('is-blocked', action.blocked?.includes(i) || false);
      });
      metric.hidden = !action.valueLabel;
      metricText.textContent = action.valueLabel || '';
      const maximum = Math.max(...record.actions.map(item => item.metricValue || 0));
      meter.hidden = industryId === 'sensors' || !Number.isFinite(action.metricValue) || maximum <= 0;
      if (!meter.hidden) meterFill.style.width = `${action.metricValue / maximum * 100}%`;
      renderScene(action, index);
      requestAnimationFrame(() => {
        if (runId !== currentRun) return;
        animate(action, draw(action), currentRun);
      });
      status.textContent = action.result;
      if (visited.size >= 2) reason.hidden = false;
      if (visited.size >= 2 && !completion.hidden) replay.hidden = false;
    }

    prediction.addEventListener('submit', event => {
      event.preventDefault();
      const checked = prediction.querySelector('input:checked');
      if (!checked) return;
      predictionIndex = Number(checked.value);
      prediction.hidden = true;
      controls.hidden = false;
      status.textContent = '預測已記低。請喺圖中試兩種條件，再比較結果。';
      controls.querySelector('input,button')?.focus();
    });
    reason.addEventListener('submit', event => {
      event.preventDefault();
      const checked = reason.querySelector('input:checked');
      if (!checked) return;
      if (Number(checked.value) !== record.reason.correct) {
        status.textContent = record.reason.hint;
        return;
      }
      progress.mark(stampId);
      completion.hidden = false;
      completion.textContent = `✓ 已收集本節學科探索印章。${progress.isPersistent() ? '' : '呢次只會喺目前瀏覽期間保留。'}`;
      status.textContent = `${predictionIndex === record.prediction.correct ? '你嘅預測符合結果。' : `你原先嘅預測與結果不同；${record.prediction.hint}`} ${record.reason.explanation}`;
      reason.hidden = true;
      replay.hidden = false;
      completion.tabIndex = -1;
      completion.focus();
    });
    replay.addEventListener('click', () => {
      stop();
      visited = new Set();
      activeIndex = -1;
      predictionIndex = -1;
      prediction.reset();
      reason.reset();
      if (groups?.length) {
        controls.querySelectorAll('input').forEach(input => { input.checked = false; });
        selections = groups.map(() => -1);
      }
      nodeElements.forEach((node, i) => { node.textContent = visual.labels[i]; node.style.transform = ''; node.classList.remove('is-active','is-blocked'); });
      lines.replaceChildren();
      scene.replaceChildren();
      scene.hidden = true;
      delete stage.dataset.action;
      delete stage.dataset.flowStrength;
      metric.hidden = true;
      prediction.hidden = false;
      controls.hidden = true;
      reason.hidden = true;
      replay.hidden = true;
      status.textContent = '先選一個預測，再親手試兩種條件。';
      prediction.querySelector('input')?.focus();
    });
    document.addEventListener('subject-experiment-progress-change', () => {
      completion.hidden = !progress.has(stampId);
      if (!completion.hidden) completion.textContent = '✓ 呢節學科探索印章已收集';
    });
    document.addEventListener('reading-viewchange', event => {
      if (event.detail.element.contains(figure)) requestAnimationFrame(refreshLayout);
      else stop();
    });
    window.addEventListener('pagehide', stop);
    return figure;
  }

  window.SubjectExperimentUI = {enhance, progress};
})();
