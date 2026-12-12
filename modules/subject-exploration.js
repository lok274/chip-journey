(() => {
  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  function enhance(figure, {topic, visual, stampId}) {
    if (!figure || !visual?.labels?.length) return figure;
    const graphic = figure.querySelector('.subject-concept-diagram');
    if (!graphic) return figure;

    figure.classList.add('subject-exploration');
    figure.querySelector('.subject-concept-heading').textContent = '互動圖解・親手探索';
    graphic.setAttribute('role', 'group');
    graphic.setAttribute('aria-label', `${topic}互動圖解`);

    const nodes = [...graphic.querySelectorAll(':scope > .subject-diagram-node')];
    nodes.forEach((node, index) => {
      const label = node.textContent.trim();
      node.removeAttribute('aria-hidden');
      node.type = 'button';
      node.setAttribute('aria-label', `探索第 ${index + 1} 項：${label}`);
      node.setAttribute('aria-pressed', 'false');
      node.addEventListener('click', () => select(index));
    });

    const promptText = visual.kind === 'flow' || visual.kind === 'cycle'
      ? '先按你的想法追蹤順序，再逐點操作；每一步會沿圖上原有次序前進。'
      : visual.kind === 'compare'
        ? '依次選兩項，觀察它們有甚麼不同，再比較讀圖重點。'
        : visual.kind === 'parts'
          ? '逐一選取圖中部分，想想每部分怎樣連繫整體。'
          : '調整第一項的示例數值，觀察比例如何改變；其他數值先保持不變。';
    const prompt = el('p', promptText, 'subject-exploration-prompt');
    const controls = el('div', null, 'subject-exploration-controls');
    const status = el('p', '讀完圖解後，開始操作並留意各項之間的關係。', 'subject-exploration-status');
    status.setAttribute('role', 'status');
    const complete = el('p', '✓ 已探索這幅圖解，可以試答下方問題。', 'subject-exploration-complete');
    complete.hidden = true;
    const selected = new Set();
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const progress = window.SubjectExperimentUI?.progress;
    let activeIndex = -1;

    function finish(message) {
      complete.hidden = false;
      if (stampId) progress?.mark(stampId);
      status.textContent = `${message}${progress?.isPersistent() ? '' : ' 印章只會在目前瀏覽期間保留。'}`;
    }

    function select(index) {
      const node = nodes[index];
      if (!node) return;
      activeIndex = index;
      if (visual.kind === 'flow' || visual.kind === 'cycle') {
        selected.add(index);
        nodes.forEach((item, itemIndex) => {
          const active = itemIndex === index;
          item.classList.toggle('is-exploration-active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        moveToken(index);
        status.textContent = `第 ${index + 1} 項：${node.textContent.trim()}。再沿圖中箭頭追蹤下一項。`;
        if (selected.size === nodes.length) finish(`✓ 已逐項探索「${visual.labels.join(' → ')}」。可以試答下方問題。`);
        return;
      }

      if (visual.kind === 'compare') {
        if (selected.has(index)) selected.delete(index);
        else if (selected.size === 2) {
          selected.clear();
          selected.add(index);
        } else selected.add(index);
        nodes.forEach((item, itemIndex) => {
          const active = selected.has(itemIndex);
          item.classList.toggle('is-exploration-active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        if (selected.size === 2) {
          const labels = [...selected].map(itemIndex => visual.labels[itemIndex]);
          finish(`你比較了「${labels[0]}」和「${labels[1]}」。${visual.caption}`);
        } else {
          complete.hidden = !progress?.has(stampId);
          status.textContent = `已選「${visual.labels[index]}」；再選一項來比較。`;
        }
        return;
      }

      selected.add(index);
      nodes.forEach((item, itemIndex) => {
        const active = itemIndex === index;
        item.classList.toggle('is-exploration-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      status.textContent = `你正在探索「${visual.labels[index]}」。${visual.caption}`;
      if (visual.kind === 'parts' && selected.size === nodes.length) finish(`✓ 已探索全部 ${nodes.length} 個部分。${visual.caption}`);
    }

    let token;
    let tokenPosition;
    function moveToken(index, animate = true) {
      if (!token) {
        token = el('span', '●', 'subject-exploration-token');
        token.setAttribute('aria-hidden', 'true');
        graphic.append(token);
      }
      token.hidden = false;
      const graphicBox = graphic.getBoundingClientRect();
      const nodeBox = nodes[index].getBoundingClientRect();
      if (!graphicBox.width) return;
      const next = {
        x: nodeBox.left - graphicBox.left + 14,
        y: nodeBox.top - graphicBox.top + 14
      };
      const transform = `translate(${next.x}px, ${next.y}px) translate(-50%, -50%)`;
      token.style.transform = transform;
      if (animate && !reduced?.matches && token.animate && tokenPosition) {
        token.animate([
          {transform:`translate(${tokenPosition.x}px, ${tokenPosition.y}px) translate(-50%, -50%)`},
          {transform}
        ], {duration:420, easing:'ease-in-out'});
      }
      tokenPosition = next;
    }

    window.addEventListener('resize', () => {
      if (activeIndex >= 0 && !token?.hidden) moveToken(activeIndex, false);
    });
    document.addEventListener('reading-viewchange', event => {
      if (event.detail.element.contains(figure)) {
        requestAnimationFrame(() => {
          if (activeIndex >= 0 && !token?.hidden) moveToken(activeIndex, false);
        });
      }
    });

    if (visual.kind === 'flow' || visual.kind === 'cycle') {
      const next = el('button', '追蹤下一項', 'subject-exploration-next');
      next.type = 'button';
      next.addEventListener('click', () => {
        const current = nodes.findIndex(node => node.classList.contains('is-exploration-active'));
        const following = current < 0 ? 0 : current + 1;
        if (following < nodes.length) select(following);
        else if (visual.kind === 'cycle') {
          selected.clear();
          complete.hidden = !progress?.has(stampId);
          select(0);
          status.textContent = `循環由「${visual.labels[0]}」重新開始。${visual.caption}`;
        }
      });
      controls.append(next);
      if (visual.kind === 'cycle') {
        const replay = el('button', '重看循環', 'subject-exploration-replay');
        replay.type = 'button';
        replay.addEventListener('click', () => {
          selected.clear();
          nodes.forEach(node => {
            node.classList.remove('is-exploration-active');
            node.setAttribute('aria-pressed', 'false');
          });
          complete.hidden = !progress?.has(stampId);
          status.textContent = '循環已重設，按「追蹤下一項」重新開始。';
          if (token) token.hidden = true;
        });
        controls.append(replay);
      }
    } else if (visual.kind === 'bars') {
      const values = [...visual.values];
      const maxValue = Math.max(1, ...values);
      const meterMax = maxValue * 1.5;
      nodes.forEach((node, index) => {
        const bar = node.querySelector('.subject-diagram-bar');
        if (bar) {
          const track = el('span', null, 'subject-diagram-track');
          bar.replaceWith(track);
          track.append(bar);
          bar.style.setProperty('--bar-size', `${Math.min(values[index] / meterMax * 100, 100)}%`);
        }
      });
      const label = el('label', `調整「${visual.labels[0]}」的示例值`, 'subject-exploration-slider-label');
      const slider = el('input', null, 'subject-exploration-slider');
      slider.type = 'range';
      slider.min = '0';
      slider.max = visual.values[0] > 0 ? '150' : '100';
      slider.step = '1';
      slider.value = visual.values[0] > 0 ? '100' : '0';
      const initialAmount = values[0];
      slider.addEventListener('input', () => {
        const adjusted = initialAmount > 0
          ? initialAmount * Number(slider.value) / 100
          : maxValue * 1.5 * Number(slider.value) / 100;
        values[0] = adjusted;
        const bar = nodes[0].querySelector('.subject-diagram-bar');
        const amount = nodes[0].querySelector('.subject-diagram-value');
        if (bar) bar.style.setProperty('--bar-size', `${Math.min(values[0] / meterMax * 100, 100)}%`);
        if (amount) amount.textContent = `${Number(values[0].toFixed(2)).toLocaleString('zh-HK')}${visual.unit || ''}`;
        if (initialAmount > 0 && Number(slider.value) === 100 || initialAmount === 0 && Number(slider.value) === 0) {
          complete.hidden = !progress?.has(stampId);
          status.textContent = '已回到圖中的原始示例值；可以繼續試其他數值。';
        } else {
          finish(initialAmount > 0
            ? `示例試算：第一項調至原來的 ${Number(slider.value)}%，其他數值不變。圖中讀圖重點：${visual.caption}`
            : `示例試算：第一項調至 ${Number(values[0].toFixed(2)).toLocaleString('zh-HK')}${visual.unit || ''}，其他數值不變。圖中讀圖重點：${visual.caption}`);
        }
      });
      label.append(slider);
      controls.append(label);
    }

    complete.hidden = !progress?.has(stampId);
    if (!complete.hidden) complete.textContent = '✓ 呢節學科探索印章已收集。可以重新探索圖解。';
    document.addEventListener('subject-experiment-progress-change', () => {
      complete.hidden = !progress?.has(stampId);
      if (!complete.hidden) complete.textContent = '✓ 呢節學科探索印章已收集。可以重新探索圖解。';
    });
    figure.querySelector('.subject-concept-caption').before(prompt, controls, status, complete);
    return figure;
  }

  window.SubjectExplorationUI = {enhance};
})();
