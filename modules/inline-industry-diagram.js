(() => {
  const svg = (tag, attributes = {}) => {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    return element;
  };

  function graphEdges(kind, count) {
    if (kind === 'branch') return [[0, 1], [1, 2], [1, 3]];
    const edges = Array.from({length:count - 1}, (_, index) => [index, index + 1]);
    if (kind === 'cycle') edges.push([count - 1, 0]);
    return edges;
  }

  function graphRoute(kind, count, index) {
    if (kind === 'branch') return index > 1 ? [0, 1, index] : Array.from({length:2 - index}, (_, i) => i + index);
    const size = kind === 'cycle' ? count + 1 : count - index;
    return Array.from({length:size}, (_, i) => (index + i) % count);
  }

  function create({model, illustration, openLab, solar = false}) {
    if (!model) return null;
    const {kind, title, nodes} = model;
    const figure = document.createElement('figure');
    figure.className = 'reading-preview inline-diagram';
    figure.dataset.kind = kind;
    if (solar) figure.dataset.solar = 'true';
    const name = document.createElement('figcaption');
    name.textContent = title;
    const graph = document.createElement('div');
    graph.className = 'inline-diagram-graph';
    const art = svg('svg', {class:'inline-diagram-lines', 'aria-hidden':'true', focusable:'false'});
    const marker = svg('marker', {id:'inline-diagram-arrow', viewBox:'0 0 12 12', refX:9, refY:6,
      markerWidth:6, markerHeight:6, orient:'auto', markerUnits:'userSpaceOnUse'});
    marker.append(svg('path', {d:'M1 1l9 5-9 5z', fill:'context-stroke'}));
    const defs = svg('defs');
    defs.append(marker);
    art.append(defs);
    const edges = graphEdges(kind, nodes.length).map(([from, to]) => {
      const path = svg('path', {class:'inline-diagram-wire', 'marker-end':'url(#inline-diagram-arrow)'});
      art.append(path);
      return {from, to, path};
    });
    const particle = svg('circle', {class:'inline-diagram-particle', r:4.5, visibility:'hidden'});
    const layer = svg('svg', {class:'inline-diagram-particles', 'aria-hidden':'true', focusable:'false'});
    layer.append(particle);
    const list = document.createElement(kind === 'branch' ? 'ul' : 'ol');
    list.className = 'inline-diagram-steps';
    list.style.setProperty('--diagram-node-count', nodes.length);
    list.setAttribute('role', 'list');
    const controls = nodes.map(([step, label, , hint], index) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'reading-preview-step inline-diagram-node';
      button.setAttribute('aria-pressed', 'false');
      button.dataset.diagramNode = index;
      button.innerHTML = illustration(step, index);
      const caption = document.createElement('strong');
      caption.textContent = label;
      button.append(caption);
      if (hint) {
        const text = document.createElement('small');
        text.textContent = hint;
        button.append(text);
      }
      button.addEventListener('click', () => play(index));
      item.append(button);
      list.append(item);
      return button;
    });
    graph.append(art, list, layer);

    const status = document.createElement('p');
    status.className = 'inline-diagram-status';
    status.setAttribute('role', 'status');
    status.textContent = solar ? '點太陽能板開始。光點示意電力傳送。'
      : kind === 'branch' ? '點圖跟進流程，或選一個分支比較結果。' : '點一幅圖，觀看接下來的變化。';
    const actions = document.createElement('div');
    actions.className = 'inline-diagram-actions';
    const replay = document.createElement('button');
    replay.type = 'button';
    replay.textContent = '播放示範';
    const experiment = document.createElement('a');
    experiment.href = '#lab';
    experiment.textContent = '查看實驗詳解';
    experiment.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openLab(nodes[active ?? 0][0]);
    });
    actions.append(replay, experiment);
    let sunlight;
    if (solar) {
      const label = document.createElement('label');
      sunlight = document.createElement('input');
      sunlight.type = 'checkbox';
      sunlight.checked = true;
      label.append(sunlight, '有日照');
      actions.prepend(label);
      sunlight.addEventListener('change', () => play(0));
    }
    figure.append(name, graph, status, actions);

    let active;
    let lastChoice = 0;
    let token = 0;
    let frame = 0;
    let playing = false;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isShadedPath = () => sunlight && !sunlight.checked;

    function layout() {
      const bounds = graph.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const viewBox = '0 0 ' + bounds.width + ' ' + bounds.height;
      art.setAttribute('viewBox', viewBox);
      layer.setAttribute('viewBox', viewBox);
      const boxes = controls.map(control => {
        const rect = control.getBoundingClientRect();
        return { left:rect.left - bounds.left, right:rect.right - bounds.left,
          x:(rect.left + rect.right) / 2 - bounds.left, y:(rect.top + rect.bottom) / 2 - bounds.top,
          bottom:rect.bottom - bounds.top };
      });
      for (const edge of edges) {
        const a = boxes[edge.from], b = boxes[edge.to];
        const ret = kind === 'cycle' && edge.to === 0;
        if (solar) {
          const startX = a.x + 8, endX = b.x - 8, base = bounds.height - 7;
          edge.path.setAttribute('d', `M${startX} ${a.bottom + 1} V${base - 5} Q${startX} ${base} ${startX + 5} ${base} H${endX - 5} Q${endX} ${base} ${endX} ${base - 5} V${b.bottom + 4}`);
        } else if (ret) {
          const base = bounds.height - 7;
          edge.path.setAttribute('d', `M${a.x} ${a.bottom + 1} Q${a.x} ${base} ${a.x - 10} ${base} H${b.x + 10} Q${b.x} ${base} ${b.x} ${b.bottom + 4}`);
        } else {
          const start = a.right + 1, end = b.left - 3;
          const bend = (start + end) / 2;
          edge.path.setAttribute('d', `M${start} ${a.y} C${bend} ${a.y} ${bend} ${b.y} ${end} ${b.y}`);
        }
        edge.length = edge.path.getTotalLength();
      }
    }

    function halt() {
      token++;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      particle.setAttribute('visibility', 'hidden');
      playing = false;
      figure.dataset.playing = 'false';
      edges.forEach(({path}) => path.classList.remove('is-travelling'));
      replay.textContent = '重播';
    }

    function arrive(index, announce = true) {
      active = index;
      figure.dataset.activeNode = index;
      controls.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      controls[index].classList.add('is-reached');
      if (announce) status.textContent = nodes[index][2];
    }

    function finish(route) {
      halt();
      const last = route[route.length - 1];
      if (kind === 'branch' && last === 1) status.textContent = nodes[last][2] + ' 再點一個分支。';
      if (kind === 'cycle') status.textContent = nodes[last][2] + ' 這次已完成一圈。';
    }

    function play(index) {
      halt();
      lastChoice = index;
      const run = token;
      controls.forEach(button => button.classList.remove('is-reached'));
      edges.forEach(({path}) => path.classList.remove('has-flow'));
      figure.dataset.shaded = String(Boolean(isShadedPath()));
      if (isShadedPath()) {
        arrive(0, false);
        status.textContent = '沒有日照時，光伏板在這個示意中沒有輸出。屋企可另外由電網或儲能供電，視乎配置。';
        return;
      }
      const route = graphRoute(kind, nodes.length, index);
      const segments = route.slice(1).map((to, i) => edges.find(edge => edge.from === route[i] && edge.to === to));
      const reduce = media.matches;
      arrive(route[0], !reduce || route.length === 1);
      if (reduce) {
        segments.forEach((edge, i) => {
          edge.path.classList.add('has-flow');
          arrive(route[i + 1], i + 1 === segments.length);
        });
        finish(route);
        return;
      }

      layout();
      playing = segments.length > 0;
      figure.dataset.playing = String(playing);
      if (playing) replay.textContent = '停止播放';
      function next(i) {
        if (run !== token) return;
        const edge = segments[i];
        if (!edge) { finish(route); return; }
        edge.path.classList.add('is-travelling');
        const started = performance.now();
        const duration = 690;
        function tick(now) {
          if (run !== token) return;
          const progress = Math.min(1, (now - started) / duration);
          const point = edge.path.getPointAtLength(edge.length * progress);
          particle.style.transform = `translate(${point.x}px, ${point.y}px)`;
          particle.setAttribute('visibility', 'visible');
          if (progress < 1) { frame = window.requestAnimationFrame(tick); return; }
          particle.setAttribute('visibility', 'hidden');
          edge.path.classList.remove('is-travelling');
          edge.path.classList.add('has-flow');
          arrive(edge.to);
          next(i + 1);
        }
        frame = window.requestAnimationFrame(tick);
      }
      next(0);
    }

    replay.addEventListener('click', () => {
      if (playing) {
        halt();
        status.textContent = '已停止。可重播，或點圖查看另一個階段。';
      } else play(lastChoice);
    });
    media.addEventListener?.('change', () => { if (playing && media.matches) play(lastChoice); });
    document.addEventListener('reading-viewchange', () => { if (playing && figure.closest('[hidden]')) halt(); });
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(graph);
    else window.addEventListener('resize', layout);
    window.requestAnimationFrame(layout);
    return figure;
  }

  window.InlineIndustryDiagram = {create};
})();
