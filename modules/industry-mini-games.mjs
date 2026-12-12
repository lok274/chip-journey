const gameForIndustry = {
  chip: () => import('./chip-packaging-game.mjs').then(module => module.chipPackagingGame),
  solar: () => import('./solar-shade-game.mjs').then(module => module.solarShadeGame),
  ev: () => import('./ev-cooling-game.mjs').then(module => module.evCoolingGame),
  robotics: () => import('./robotics-transfer-game.mjs').then(module => module.roboticsTransferGame),
  logistics: () => import('./logistics-loading-game.mjs').then(module => module.logisticsLoadingGame),
  construction: () => import('./construction-bridge-game.mjs').then(module => module.constructionBridgeGame),
  water: () => import('./water-distribution-game.mjs').then(module => module.waterDistributionGame),
  fashion: () => import('./fashion-weaving-game.mjs').then(module => module.fashionWeavingGame),
  media: () => import('./media-framing-game.mjs').then(module => module.mediaFramingGame)
};

function mountGame(game) {
  const lab = document.getElementById('lab');
  const steps = document.getElementById('step-nav');
  const copy = lab?.querySelector('.process-copy');
  if (!copy || !steps || document.getElementById(game.id)) return;

  const root = document.createElement('section');
  root.id = game.id;
  root.className = 'mini-game';
  root.hidden = true;
  root.dataset.renderMode = 'closed';
  root.setAttribute('aria-labelledby', game.id + '-title');
  root.innerHTML = `
    <h4 id="${game.id}-title">${game.title}</h4>
    <p>${game.intro}</p>
    <div class="mini-game-actions" data-launchers>
      <button type="button" class="mini-game-primary" data-start="3d" aria-expanded="false" aria-controls="${game.id}-panel">開始 3D 試玩</button>
      <button type="button" data-start="2d" aria-expanded="false" aria-controls="${game.id}-panel">用 2D 試玩</button>
    </div>
    <div class="mini-game-panel" id="${game.id}-panel" role="group" aria-label="${game.title}" tabindex="-1" hidden>
      <div class="mini-game-stage">
        <div class="mini-game-diagram" aria-hidden="true">${game.diagram}</div>
      </div>
      <p class="mini-game-mode" role="status"></p>
      <div class="mini-game-actions" role="group" aria-label="旋轉模型" data-views hidden>
        <button type="button" data-view="-1">向左轉</button>
        <button type="button" data-view="1">向右轉</button>
        <button type="button" data-view="0">切換俯視</button>
      </div>
      ${game.markup}
      <div class="mini-game-actions mini-game-footer">
        <button type="button" data-switch>切換至 2D</button>
        <button type="button" data-reset>重新開始</button>
        <button type="button" data-close>收起遊戲</button>
      </div>
    </div>`;
  copy.append(root);

  const launchers = root.querySelector('[data-launchers]');
  const panel = root.querySelector('.mini-game-panel');
  const stage = root.querySelector('.mini-game-stage');
  const diagram = root.querySelector('.mini-game-diagram');
  const mode = root.querySelector('.mini-game-mode');
  const views = root.querySelector('[data-views]');
  const switchButton = root.querySelector('[data-switch]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let state = game.initialState();
  let preferredMode = '3d';
  let canvas;
  let scene;
  let version = 0;

  function draw() {
    game.render(root, state);
    scene?.render(state, {reducedMotion: motion.matches});
  }

  function dispatch(action) {
    if (panel.hidden) return;
    state = game.reduce(state, action);
    draw();
  }

  function disposeScene() {
    version++;
    scene?.dispose();
    scene = undefined;
    canvas?.remove();
    canvas = undefined;
  }

  function setMode(next, message) {
    if (views.contains(document.activeElement) && !(next === '3d' && scene?.changeView)) {
      switchButton.focus();
    }
    root.dataset.renderMode = next;
    diagram.hidden = next === '3d';
    views.hidden = next !== '3d' || !scene?.changeView;
    switchButton.textContent = next === '2d' ? '切換至 3D' : '切換至 2D';
    mode.textContent = message;
  }

  function showDiagram(message = '現正使用 2D 圖解。用下方控制可完成同一關。') {
    disposeScene();
    setMode('2d', message);
  }

  async function showScene() {
    disposeScene();
    const requestVersion = version;
    setMode('loading', '正在載入 3D 模型…');
    const fallback = () => {
      if (version === requestVersion && !panel.hidden) {
        showDiagram('3D 未能顯示，已切換至 2D。可以繼續目前嘅操作。');
      }
    };
    try {
      const {createScene} = await game.loadScene();
      if (version !== requestVersion || panel.hidden) return;
      canvas = document.createElement('canvas');
      canvas.className = 'mini-game-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      stage.prepend(canvas);
      scene = createScene(canvas, {dispatch, onContextLoss: fallback});
      setMode('3d', '3D 模型已載入。');
      draw();
    } catch {
      fallback();
    }
  }

  function openGame(display) {
    if (!panel.hidden) return;
    preferredMode = display;
    panel.hidden = false;
    for (const button of launchers.children) button.setAttribute('aria-expanded', 'true');
    launchers.hidden = true;
    draw();
    if (display === '3d') showScene();
    else showDiagram();
    panel.focus({preventScroll: true});
  }

  function closeGame(restoreFocus) {
    if (panel.hidden) return;
    disposeScene();
    panel.hidden = true;
    root.dataset.renderMode = 'closed';
    launchers.hidden = false;
    for (const button of launchers.children) button.setAttribute('aria-expanded', 'false');
    if (restoreFocus) launchers.querySelector(`[data-start="${preferredMode}"]`).focus();
  }

  function syncAvailability() {
    const selected = steps.querySelector(`[data-step="${game.step}"][aria-current="step"]`);
    root.hidden = !selected;
    if (!selected || lab.closest('[hidden]')) closeGame(false);
  }

  function openLinkedStep() {
    if (location.hash !== '#' + game.id) return;
    const step = steps.querySelector(`[data-step="${game.step}"]`);
    if (step && step.getAttribute('aria-current') !== 'step') step.click();
    window.ReadingMap?.open(game.id, {focus: false, scroll: false});
    syncAvailability();
    root.scrollIntoView({block: 'start', behavior: 'instant'});
    if (panel.hidden) launchers.querySelector('[data-start="3d"]').focus({preventScroll: true});
  }

  launchers.addEventListener('click', event => {
    const start = event.target.closest('[data-start]');
    if (start) openGame(start.dataset.start);
  });
  panel.addEventListener('click', event => {
    const control = event.target.closest('[data-action], [data-view], [data-switch], [data-reset], [data-close]');
    if (!control) return;
    if (control.hasAttribute('data-action')) {
      dispatch({type: control.dataset.action, value: control.dataset.value});
    } else if (control.hasAttribute('data-view')) {
      scene?.changeView?.(Number(control.dataset.view));
    } else if (control === switchButton) {
      if (root.dataset.renderMode === '2d') showScene();
      else showDiagram();
    } else if (control.hasAttribute('data-reset')) {
      state = game.initialState();
      if (scene?.resetView) scene.resetView();
      draw();
    } else {
      closeGame(true);
    }
  });

  const stepObserver = new MutationObserver(syncAvailability);
  stepObserver.observe(steps, {childList: true});
  motion.addEventListener('change', () => { if (!panel.hidden) draw(); });
  document.addEventListener('reading-viewchange', syncAvailability);
  window.addEventListener('hashchange', openLinkedStep);
  window.addEventListener('pagehide', () => closeGame(false));
  syncAvailability();
  openLinkedStep();
}

function initialize() {
  const industry = window.SECTOR_DATA?.id || 'chip';
  gameForIndustry[industry]?.().then(mountGame);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialize, {once: true});
} else {
  initialize();
}
