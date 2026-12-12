export const parcels = [
  {id: 'A', weight: 3, color: '#fac579'},
  {id: 'B', weight: 2, color: '#7fe3d3'},
  {id: 'C', weight: 1, color: '#9db9ff'}
];

export const slots = {
  'front-left': {label: '左前・近車頭', side: 'left', x: -0.79, z: -0.79},
  'front-right': {label: '右前・近車頭', side: 'right', x: 0.79, z: -0.79},
  'door-left': {label: '左後・近車門', side: 'left', x: -0.79, z: 0.79},
  'door-right': {label: '右後・近車門', side: 'right', x: 0.79, z: 0.79}
};

const balanceLimit = 1;
const teachingSource = 'https://www.gov.uk/guidance/securing-loads-on-hgvs-and-goods-vehicles/2-load-securing-the-basics';
const initialMessage = '揀一箱貨，再揀車上嘅格位。比較每箱嘅送貨次序同重量。';

function currentWeights(placements) {
  const totals = {left: 0, right: 0};
  for (const {id, weight} of parcels) {
    const slot = slots[placements[id]];
    if (slot) totals[slot.side] += weight;
  }
  return {...totals, difference: Math.abs(totals.left - totals.right)};
}

export function evaluateLoading(placements) {
  const weights = currentWeights(placements);
  const delivered = [];
  if (parcels.some(({id}) => !placements[id])) return {status: 'incomplete', weights, delivered};
  if (weights.difference > balanceLimit) return {status: 'unbalanced', weights, delivered};

  for (const {id} of parcels) {
    const slot = placements[id];
    if (slot.startsWith('front')) {
      const door = 'door-' + slots[slot].side;
      const blocker = parcels.find(parcel => placements[parcel.id] === door && !delivered.includes(parcel.id));
      if (blocker) return {status: 'blocked', weights, delivered, blocked: id, blocker: blocker.id};
    }
    delivered.push(id);
  }
  return {status: 'pass', weights, delivered};
}

function checkMessage(result) {
  switch (result.status) {
    case 'incomplete': return '仲有貨喺等候區。先將三箱都放入車內，再做檢查。';
    case 'unbalanced': {
      const side = result.weights.left > result.weights.right ? '左' : '右';
      return `${side}邊重 ${result.weights.difference} 個遊戲單位，超出本關上限。動畫示意偏重，模擬配送暫停。試將部分重量移去另一邊。`;
    }
    case 'blocked':
      return `到第 ${parcels.findIndex(({id}) => id === result.blocked) + 1} 站，${result.blocker} 箱擋住咗 ${result.blocked} 箱。試交換同一列嘅兩箱，再試送貨。`;
    case 'pass': return '挑戰完成！左右重量達標，A、B、C 三箱亦可以按站序卸貨。';
  }
}

function initialState() {
  return {placements: {A: null, B: null, C: null}, selected: null, result: null, attempt: 0, message: initialMessage};
}

function reduce(state, {type, value, parcel}) {
  if (type === 'check') {
    const result = evaluateLoading(state.placements);
    return {...state, selected: null, result, attempt: state.attempt + 1, message: checkMessage(result)};
  }

  if (type === 'cargo' && Object.hasOwn(state.placements, value)) {
    return {...state, selected: value, message: `已揀 ${value} 箱。揀車上格位，或者放回等候區。`};
  }

  const selected = type === 'place-cargo' && Object.hasOwn(state.placements, parcel) ? parcel : state.selected;
  if (type !== 'slot' && type !== 'unload' && type !== 'place-cargo') return state;
  if (!selected) return {...state, message: '請先揀要擺放嘅貨箱。'};

  const placements = {...state.placements};
  const previous = placements[selected];
  if (type === 'unload') {
    placements[selected] = null;
    return {...state, selected: null, placements, result: null, message: `${selected} 箱已放回等候區。`};
  }

  if (!Object.hasOwn(slots, value)) return state;
  if (previous === value) return {...state, message: `${selected} 箱已經喺呢個格位。`};
  const occupant = parcels.find(({id}) => id !== selected && placements[id] === value);
  if (occupant && !previous) {
    return {...state, selected, message: `${slots[value].label}已有 ${occupant.id} 箱。揀空位，或者先移走 ${occupant.id} 箱。`};
  }
  if (occupant) placements[occupant.id] = previous;
  placements[selected] = value;
  const message = occupant
    ? `${selected} 箱同 ${occupant.id} 箱已交換格位。`
    : `已將 ${selected} 箱放喺${slots[value].label}。`;
  return {...state, selected: null, placements, result: null, message};
}

const svgPositions = {
  'front-left': [188, 70],
  'front-right': [252, 70],
  'door-left': [188, 123],
  'door-right': [252, 123]
};

const diagram = `<svg viewBox="0 0 396 218" width="396" height="218" aria-hidden="true">
  <rect width="396" height="218" fill="#111f33"/>
  <rect x="19" y="24" width="95" height="168" rx="12" fill="#172e48" stroke="#5280a0"/>
  <text x="66" y="49" fill="#eef5ff" font-size="12" text-anchor="middle">等候區</text>
  <g data-logistics-diagram-truck>
    <path d="M167 42V27l15-13h75l15 13v15" fill="#38546f" stroke="#8ba8c6" stroke-width="2"/>
    <text x="220" y="34" fill="#f0f7ff" font-size="11" text-anchor="middle">車頭</text>
    <path d="M160 146V42h120v104l17 15m-137-15-17 15" fill="#203e5b" stroke="#97b7d2" stroke-width="3" stroke-linecap="round"/>
    ${Object.entries(svgPositions).map(([id, [x,y]]) => `<g data-action="slot" data-value="${id}"><rect x="${x - 25}" y="${y - 23}" width="50" height="46" rx="6" fill="#2a4b68" stroke="#80afc9" stroke-dasharray="5 3"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" fill="#c6ddeb">${id.endsWith('left') ? '左' : '右'}${id.startsWith('front') ? '前' : '後'}</text></g>`).join('')}
    <path d="M215 155v10m-5-4 5 5 5-5" fill="none" stroke="#91d9dd" stroke-width="2"/>
    <text x="220" y="181" fill="#c9e5f2" font-size="12" text-anchor="middle">車門</text>
  </g>
  <text x="339" y="87" fill="#eef5ff" font-size="12" text-anchor="middle">已卸貨</text>
  <path d="M312 98h54m-54 34h54m-54 35h54" stroke="#3b5e79" stroke-dasharray="4 3"/>
  ${parcels.map(({id, weight, color}) => `<g data-logistics-diagram-parcel="${id}" data-action="cargo" data-value="${id}"><rect x="-22" y="-15" width="44" height="30" rx="5" fill="${color}" stroke="#182941" stroke-width="2"/><text y="4" fill="#142437" font-size="13" font-weight="700" text-anchor="middle">${id}・${weight}</text></g>`).join('')}
</svg>`;

const markup = `
  <p>點中貨箱，再點格位，或者直接拖入去。由車門卸貨時，每列近門嘅箱會擋住後面嘅箱。</p>
  <div class="mini-game-actions" role="group" aria-label="選擇送貨箱">
    ${parcels.map(({id, weight}, index) => `<button type="button" data-action="cargo" data-value="${id}" aria-pressed="false">${id} 箱・第 ${index + 1} 站・重 ${weight}</button>`).join('')}
  </div>
  <div class="mini-game-actions" role="group" aria-label="選擇車上格位">
    ${Object.entries(slots).map(([id, {label}]) => `<button type="button" data-action="slot" data-value="${id}">${label}</button>`).join('')}
    <button type="button" data-action="unload">放回等候區</button>
  </div>
  <div class="mini-game-actions"><button type="button" class="mini-game-primary" data-action="check">模擬裝車同配送</button></div>
  <div class="mini-game-results" aria-label="出發前左右配重">
    <dl><div><dt>出發前左邊重量</dt><dd data-logistics-left>0</dd></div><div><dt>出發前右邊重量</dt><dd data-logistics-right>0</dd></div><div><dt>出發前重量差 ≤ ${balanceLimit}</dt><dd data-logistics-difference>0</dd></div></dl>
    <p data-logistics-plan></p>
  </div>
  <p class="mini-game-status" role="status" aria-atomic="true" data-logistics-status></p>
  <p class="mini-game-source">重量採用遊戲單位。今關比較出發前左右配重，實際卸貨後配重會變，亦涉及車軸負重及貨物固定。 <a href="${teachingSource}" target="_blank" rel="noopener noreferrer">英國 DVSA 貨物固定與重量分佈概念</a></p>`;

function renderDiagram(root, state) {
  const delivered = state.result?.delivered ?? [];
  const inclination = state.result?.status === 'unbalanced'
    ? (state.result.weights.left > state.result.weights.right ? -4 : 4)
    : 0;
  root.querySelector('[data-logistics-diagram-truck]').setAttribute('transform', `rotate(${inclination} 220 104)`);
  for (const [index, {id}] of parcels.entries()) {
    const slot = state.placements[id];
    const [x, y] = delivered.includes(id) ? [339, 111 + index * 34] : svgPositions[slot] ?? [66, 78 + index * 43];
    const angle = slot && !delivered.includes(id) ? inclination : 0;
    const drawing = root.querySelector(`[data-logistics-diagram-parcel="${id}"]`);
    drawing.setAttribute('transform', `rotate(${angle} 220 104) translate(${x} ${y})`);
    const rect = drawing.querySelector('rect');
    const highlighted = id === state.selected || id === state.result?.blocked || id === state.result?.blocker;
    rect.setAttribute('stroke', highlighted ? '#fdf9f0' : '#182941');
    rect.setAttribute('stroke-width', highlighted ? '3' : '2');
  }
}

function render(root, state) {
  const weights = currentWeights(state.placements);
  root.dataset.logisticsResult = state.result?.status ?? 'pending';
  for (const property of ['left', 'right', 'difference']) {
    root.querySelector(`[data-logistics-${property}]`).textContent = String(weights[property]);
  }
  for (const {id} of parcels) {
    root.querySelector(`button[data-action="cargo"][data-value="${id}"]`).setAttribute('aria-pressed', String(state.selected === id));
  }
  const placements = parcels.map(({id}) => `${id}：${slots[state.placements[id]]?.label ?? '等候區'}`);
  root.querySelector('[data-logistics-plan]').textContent = placements.join('，') + '。';
  const status = root.querySelector('[data-logistics-status]');
  if (status.textContent !== state.message) status.textContent = state.message;
  renderDiagram(root, state);
}

export const logisticsLoadingGame = {
  id: 'logistics-loading-game',
  step: 5,
  title: '配送裝車挑戰',
  intro: '排好三箱貨嘅位置，令左右重量差唔超過 1，亦可以按 A、B、C 嘅站序卸貨。',
  markup,
  diagram,
  initialState,
  reduce,
  render,
  loadScene: () => import('./logistics-loading-scene.mjs')
};
