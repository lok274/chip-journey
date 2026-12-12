export const workcell = {
  pickup: [-2.42, 0.47, 0],
  dropoff: [2.42, 0.47, 0],
  crate: {halfSize: [0.31, 0.22, 0.24]},
  obstacle: {halfWidth: 0.54, height: 1.42, halfDepth: 0.50},
  bypassZ: 1.56
};

export const transferHeights = {low: 1.00, high: 1.92};
const routeLabels = {straight: '直行', around: '繞過擋板'};
const heightLabels = {low: '低位', high: '高位'};
const {pickup, dropoff, crate, obstacle, bypassZ} = workcell;

export function initialTransferPose() {
  return {tool: [pickup[0] + .48, 1.08, pickup[2] - .27], crate: pickup, closed: false};
}

export function travelPoints(route, height) {
  const start = [pickup[0], transferHeights[height], pickup[2]];
  const finish = [dropoff[0], transferHeights[height], dropoff[2]];
  return route === 'around'
    ? [start, [start[0], start[1], bypassZ], [finish[0], finish[1], bypassZ], finish]
    : [start, finish];
}

export function evaluateTransfer(route, height) {
  const phases = [initialTransferPose()];
  const [halfX, halfY, halfZ] = crate.halfSize;
  const carry = (position, closed = true) => ({tool: position, crate: position, closed});
  phases.push(carry(pickup, false), carry(pickup));

  const travel = travelPoints(route, height);
  let distance = 0;
  phases.push(carry(travel[0]));
  for (let index = 1; index < travel.length; index++) {
    const from = travel[index - 1];
    const to = travel[index];
    const [x, y, z] = from;
    const edge = obstacle.halfWidth + halfX;
    // Crossings of the central board only happen on the horizontal segment.
    if (x < -edge && to[0] >= -edge && Math.abs(z) < obstacle.halfDepth + halfZ
        && y - halfY <= obstacle.height) {
      const stop = [-edge, y, z];
      distance += Math.abs(stop[0] - x);
      phases.push(carry(stop));
      return {status: 'blocked', phases, distance};
    }
    distance += Math.hypot(to[0] - x, to[2] - z);
    phases.push(carry(to));
  }

  phases.push(carry(dropoff), carry(dropoff, false));
  phases.push({...phases.at(-1), tool: [dropoff[0] - .28, 1.03, dropoff[2] - .3]});
  return {status: 'delivered', phases, distance};
}

function sgPoint([x, y, z]) {
  return [180 + x * 47 - z * 15, 126 - y * 39 + z * 26];
}

function displayNumber(value) {
  return Number(value.toFixed(1));
}

const diagram = `<svg viewBox="0 0 360 200" width="360" height="200" aria-hidden="true">
  <rect width="360" height="200" rx="13" fill="#12243b"/>
  <path d="M52 85H316L298 167H25Z" fill="#263e56" stroke="#547090" stroke-width="2"/>
  <path d="M44 111H308M36 138H302M97 85L77 166M176 85L161 166M254 85L242 166" stroke="#456682" stroke-width="1"/>
  <rect x="39" y="116" width="50" height="20" rx="4" fill="#b48958" stroke="#efc288" stroke-width="2"/>
  <rect x="268" y="116" width="50" height="20" rx="4" fill="#39796f" stroke="#7edbbc" stroke-width="2" data-robot-svg-dock/>
  <path data-robot-svg-route fill="none" stroke="#c6eff8" stroke-dasharray="5 4" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M154 67L169 56H221L205 67Z" fill="#ad7c4f"/>
  <path d="M205 67L221 56V111L205 126Z" fill="#945631"/>
  <rect x="154" y="67" width="51" height="59" rx="3" fill="#d69753" stroke="#ffd49d" stroke-width="2" data-robot-svg-obstacle/>
  <path d="M157 114L201 72M157 94L185 68M171 123L202 94" stroke="#f3b76d" stroke-width="4"/>
  <path data-robot-svg-travel fill="none" stroke="#80dfcd" stroke-width="3" stroke-linecap="round"/>
  <path data-robot-svg-arm d="M180 77L128 52L65 89" fill="none" stroke="#7fbefd" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="180" cy="77" r="8" fill="#2b587e" stroke="#92c8ee" stroke-width="2"/>
  <g data-robot-svg-box>
    <rect x="-14" y="-9" width="28" height="18" rx="2" fill="#eaba72" stroke="#fff0bc" stroke-width="2"/>
    <path d="M-3-8v16M3-8v16" stroke="#9e6d3b" stroke-width="2"/>
  </g>
  <g font-family="system-ui, sans-serif" font-size="12" fill="#f2f7fb" font-weight="700" text-anchor="middle">
    <text x="62" y="156">取貨</text><text x="294" y="156">放貨</text>
    <text x="180" y="103" fill="#472a17">擋板</text>
    <g data-action="route" data-value="straight"><rect x="88" y="172" width="75" height="22" rx="6" fill="#3c6180"/><text x="126" y="187">A · 直行</text></g>
    <g data-action="route" data-value="around"><rect x="167" y="172" width="75" height="22" rx="6" fill="#3c6180"/><text x="205" y="187">B · 繞行</text></g>
    <g data-action="height" data-value="high"><rect x="250" y="172" width="77" height="22" rx="6" fill="#3c6180"/><text x="289" y="187">切換高度</text></g>
  </g>
</svg>`;

const markup = `<p>點模型上嘅路線圓牌揀直行或繞行，點右邊高度牌換低位或高位。下方按鈕亦可做到同樣操作。</p>
  <div class="mini-game-actions" role="group" aria-label="搬運路線">
    <button type="button" data-action="route" data-value="straight" aria-pressed="true">A · 直行</button>
    <button type="button" data-action="route" data-value="around" aria-pressed="false">B · 繞過擋板</button>
  </div>
  <div class="mini-game-actions" role="group" aria-label="抬升高度">
    <button type="button" data-action="height" data-value="low" aria-pressed="true">低位搬運</button>
    <button type="button" data-action="height" data-value="high" aria-pressed="false">高位搬運</button>
    <button type="button" data-action="run" class="mini-game-primary">試行搬運</button>
  </div>
  <p class="mini-game-status" role="status" aria-atomic="true" data-robot-feedback></p>
  <p class="mini-game-source">示意模型比較紙箱同擋板之間有冇足夠空間，距離以遊戲單位表示。 <a href="https://moveit.ai/documentation/concepts/" target="_blank" rel="noopener noreferrer">MoveIt 路徑規劃概念</a></p>`;

function feedbackFor(state) {
  const plan = `${routeLabels[state.route]} · ${heightLabels[state.height]}。`;
  if (!state.result) return plan + '目標係令紙箱離開取貨台，避開擋板再放到另一邊。';
  if (state.result.status === 'blocked') {
    return plan + '紙箱前緣碰到障礙擋板，動作已停。可以抬高紙箱，或者揀繞行再試。';
  }
  const distance = displayNumber(state.result.distance);
  if (state.route === 'straight') {
    return plan + `搬運完成。紙箱底越過擋板，水平路程 ${distance}。可以試低位繞行，睇吓兩種路線點取捨。`;
  }
  return plan + `搬運完成。紙箱從擋板前方繞過，水平路程 ${distance}。路線較長，但可以維持低位。`;
}

export const roboticsTransferGame = {
  id: 'robotics-transfer-game',
  step: 3,
  title: '機械人避障搬運',
  intro: '幫機械臂揀路線同高度，將紙箱搬過擋板送去另一張工作台。',
  markup,
  diagram,
  initialState: () => ({route: 'straight', height: 'low', run: 0, result: null}),
  reduce(state, action) {
    if (action.type === 'route' && Object.hasOwn(routeLabels, action.value) && state.route !== action.value) {
      return {...state, route: action.value, result: null};
    }
    if (action.type === 'height' && Object.hasOwn(heightLabels, action.value) && state.height !== action.value) {
      return {...state, height: action.value, result: null};
    }
    if (action.type === 'run') {
      return {...state, run: state.run + 1, result: evaluateTransfer(state.route, state.height)};
    }
    return state;
  },
  render(root, state) {
    const status = state.result?.status || 'ready';
    root.dataset.robotResult = status;
    root.dataset.robotRoute = state.route;
    root.dataset.robotHeight = state.height;
    for (const button of root.querySelectorAll('button[aria-pressed][data-action]')) {
      button.setAttribute('aria-pressed', String(button.dataset.value === state[button.dataset.action]));
    }
    const feedback = root.querySelector('[data-robot-feedback]');
    const text = feedbackFor(state);
    if (feedback.textContent !== text) feedback.textContent = text;

    const pose = state.result?.phases.at(-1) || initialTransferPose();
    root.querySelector('[data-robot-svg-box]').setAttribute('transform', `translate(${sgPoint(pose.crate).join(' ')})`);
    const [toolX, toolY] = sgPoint(pose.tool);
    root.querySelector('[data-robot-svg-arm]').setAttribute('d', `M180 77L${(180 + toolX) / 2} ${Math.min(58, toolY - 23)}L${toolX} ${toolY - 9}`);
    const path = points => points.map((point, index) => `${index ? 'L' : 'M'}${sgPoint(point).join(' ')}`).join('');
    root.querySelector('[data-robot-svg-route]').setAttribute('d', path(travelPoints(state.route, state.height)));
    const travel = root.querySelector('[data-robot-svg-travel]');
    travel.setAttribute('d', state.result ? path(state.result.phases.map(phase => phase.crate)) : '');
    travel.setAttribute('stroke', status === 'blocked' ? '#ffac84' : '#80dfcd');
    root.querySelector('[data-robot-svg-obstacle]').setAttribute('stroke', status === 'blocked' ? '#ffa993' : '#ffd49d');
    root.querySelector('[data-robot-svg-dock]').setAttribute('stroke', status === 'delivered' ? '#b6ffdb' : '#7edbbc');
    for (const marker of root.querySelectorAll('.mini-game-diagram [data-action="route"]')) {
      marker.querySelector('rect').setAttribute('fill', marker.dataset.value === state.route ? '#276f70' : '#3c6180');
    }
    root.querySelector('.mini-game-diagram [data-action="height"]').dataset.value = state.height === 'low' ? 'high' : 'low';
  },
  loadScene: () => import('./robotics-transfer-scene.mjs')
};
