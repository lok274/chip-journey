(() => {
  const lab = document.getElementById('lab');
  const stepNav = document.getElementById('step-nav');
  const copy = lab?.querySelector('.process-copy');
  if (!stepNav || !copy || document.getElementById('packaging-game')) return;

  const partNames = ['晶粒', '電連接', '保護外殼'];
  const placedMessages = [
    '晶粒已固定在基板上。下一步把晶粒接到外部接點。',
    '連接線已接好，訊號可以從晶粒通往外部接點。接着裝上外殼。',
    '外殼已蓋好。現在可以檢查封裝。'
  ];
  const startMessage = '基板已就位。選擇零件，依次完成組裝。';
  const root = document.createElement('section');
  root.id = 'packaging-game';
  root.className = 'packaging-game';
  root.hidden = true;
  root.innerHTML = '<h4>封裝晶片小遊戲</h4><p>在基板上裝好三個部分，再檢查晶片如何對外連接和得到保護。</p>'
    + '<button type="button" class="packaging-primary" data-game-start aria-expanded="false" aria-controls="packaging-game-panel">開始 3D 試玩</button>'
    + '<div class="packaging-game-panel" id="packaging-game-panel" role="group" aria-label="晶片封裝操作" tabindex="-1" hidden>'
    + '<div class="packaging-stage" aria-hidden="true">'
    + '<canvas class="packaging-canvas" hidden></canvas>'
    + '<div class="packaging-2d" hidden><span data-art-part="2">保護外殼</span><span data-art-part="1">電連接</span><span data-art-part="0">晶粒</span><span>封裝基板和外部接點</span></div>'
    + '</div>'
    + '<p class="packaging-mode" role="status"></p>'
    + '<div class="packaging-actions" role="group" aria-label="旋轉模型" data-game-views hidden>'
    + '<button type="button" data-view="-1">向左轉</button><button type="button" data-view="1">向右轉</button><button type="button" data-view="0">切換俯視</button>'
    + '</div>'
    + '<div class="packaging-actions" role="group" aria-label="選擇零件">'
    + '<button type="button" data-part="0">裝上晶粒</button><button type="button" data-part="1">建立電連接</button><button type="button" data-part="2">蓋上保護外殼</button>'
    + '</div>'
    + '<div class="packaging-actions">'
    + '<button type="button" class="packaging-primary" data-game-check>檢查封裝</button><button type="button" data-game-reset>重新開始</button><button type="button" data-game-close>收起遊戲</button>'
    + '</div>'
    + '<p class="packaging-status" role="status" aria-atomic="true"></p>'
    + '</div>';
  copy.append(root);

  const start = root.querySelector('[data-game-start]');
  const panel = root.querySelector('.packaging-game-panel');
  const canvas = root.querySelector('.packaging-canvas');
  const diagram = root.querySelector('.packaging-2d');
  const mode = root.querySelector('.packaging-mode');
  const views = root.querySelector('[data-game-views]');
  const status = root.querySelector('.packaging-status');
  const parts = [...root.querySelectorAll('[data-part]')];
  const partLabels = parts.map(button => button.textContent);
  const artParts = [...root.querySelectorAll('[data-art-part]')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const moduleUrl = new URL('chip-packaging-scene.mjs?v=reading-map-20261212', document.currentScript.src);
  let placed = 0;
  let message = startMessage;
  let attempt = 0;
  let scene;
  let renderMode = 'closed';

  function say(text) {
    message = text;
    status.textContent = '已組裝 ' + placed + ' / 3。' + text;
  }

  function showParts(animate) {
    for (const [index, button] of parts.entries()) {
      const present = index < placed;
      button.textContent = partLabels[index] + (present ? '（已完成）' : '');
      button.classList.toggle('is-placed', present);
    }
    for (const layer of artParts) {
      const present = Number(layer.dataset.artPart) < placed;
      layer.classList.toggle('is-placed', present);
    }
    scene?.setParts(placed, animate && !reduceMotion.matches);
  }

  function displayMode(next) {
    renderMode = next;
    root.dataset.renderMode = next;
    canvas.hidden = next !== '3d';
    diagram.hidden = next === '3d';
    views.hidden = next !== '3d';
    if (next === 'loading') mode.textContent = '正在載入 3D 模型…';
    else if (next === '3d') mode.textContent = '拖動模型或按按鈕旋轉，觀察頂部與側面的連接。';
    else mode.textContent = '現正顯示 2D 圖解。你仍可用相同的按鈕完成挑戰。';
  }

  function fallback() {
    if (panel.hidden) return;
    if (views.contains(document.activeElement)) parts[0].focus();
    scene?.dispose();
    scene = undefined;
    displayMode('2d');
  }

  async function openGame() {
    if (!panel.hidden) return;
    panel.hidden = false;
    start.setAttribute('aria-expanded', 'true');
    start.hidden = true;
    showParts(false);
    say(message);
    displayMode('loading');
    panel.focus();
    const loadingAttempt = ++attempt;
    try {
      const { createPackagingScene } = await import(moduleUrl);
      if (loadingAttempt !== attempt) return;
      canvas.hidden = false;
      scene = createPackagingScene(canvas, fallback);
      displayMode('3d');
      showParts(false);
    } catch {
      if (loadingAttempt === attempt) fallback();
    }
  }

  function closeGame(focus) {
    if (panel.hidden) return;
    ++attempt;
    scene?.dispose();
    scene = undefined;
    renderMode = 'closed';
    root.dataset.renderMode = 'closed';
    panel.hidden = true;
    start.hidden = false;
    start.setAttribute('aria-expanded', 'false');
    if (focus) start.focus();
  }

  function syncAvailability() {
    const selected = stepNav.querySelector('[data-step="8"][aria-current="step"]');
    root.hidden = !selected;
    if (!selected || lab.closest('[hidden]')) closeGame(false);
  }

  function openLinkedStep() {
    if (location.hash !== '#packaging-game') return;
    const step = stepNav.querySelector('[data-step="8"]');
    if (step && !step.hasAttribute('aria-current')) step.click();
    syncAvailability();
    if (!lab.closest('[hidden]')) {
      root.scrollIntoView({ block: 'start', behavior: 'instant' });
      start.focus({ preventScroll: true });
    }
  }

  start.addEventListener('click', openGame);
  panel.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-part')) {
      const index = Number(button.dataset.part);
      if (index < placed) {
        say(partNames[index] + '已裝好。');
        return;
      }
      if (index > placed) {
        say('先完成「' + partNames[placed] + '」，再嘗試這個部分。');
        return;
      }
      placed++;
      showParts(renderMode === '3d');
      say(placedMessages[index]);
    } else if (button.hasAttribute('data-view')) {
      scene?.changeView(Number(button.dataset.view));
    } else if (button.hasAttribute('data-game-check')) {
      if (placed === partNames.length) say('封裝完成。晶粒有外殼保護，並透過基板接點與外部電路相連。');
      else say('還欠「' + partNames[placed] + '」。裝好三個部分後再檢查。');
    } else if (button.hasAttribute('data-game-reset')) {
      placed = 0;
      showParts(false);
      say(startMessage);
      parts[0].focus();
    } else if (button.hasAttribute('data-game-close')) {
      closeGame(true);
    }
  });

  new MutationObserver(syncAvailability).observe(stepNav, { childList: true });
  document.addEventListener('reading-viewchange', syncAvailability);
  window.addEventListener('hashchange', () => queueMicrotask(openLinkedStep));
  window.addEventListener('pagehide', () => closeGame(false));
  syncAvailability();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', openLinkedStep, { once: true });
  } else {
    queueMicrotask(openLinkedStep);
  }
})();
