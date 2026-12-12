export const pipeJunctions = {
  tank: [-3.55, 0], split: [-2.20, 0],
  upper: [-2.20, -1.30], leak: [-0.60, -1.30], upperExit: [1.30, -1.30], north: [3.20, -1.30],
  lower: [-2.20, 1.30], lowerExit: [1.30, 1.30], south: [3.20, 1.30]
};

const pipes = [
  {from: 'tank', to: 'split'},
  {from: 'split', to: 'upper'},
  {from: 'upper', to: 'leak', valve: 'inlet'},
  {from: 'leak', to: 'upperExit', valve: 'outlet'},
  {from: 'upperExit', to: 'north'},
  {from: 'split', to: 'lower'},
  {from: 'lower', to: 'lowerExit', valve: 'south'},
  {from: 'lowerExit', to: 'south'},
  {from: 'lowerExit', to: 'upperExit', valve: 'bypass'}
];

export const waterLinks = pipes.map(pipe => ({...pipe, id: `${pipe.from}-${pipe.to}`}));

export const valveNames = {
  inlet: {letter: 'A', name: '上支線入閥'},
  outlet: {letter: 'B', name: '上支線出閥'},
  south: {letter: 'C', name: '下支線閥'},
  bypass: {letter: 'D', name: '旁通閥'}
};

export const valveLocations = Object.fromEntries(waterLinks.filter(({valve}) => valve).map(({from, to, valve}) => [
  valve, pipeJunctions[from].map((coordinate, axis) => (coordinate + pipeJunctions[to][axis]) / 2)
]));

const destinationNames = {north: '上區', south: '下區', leak: '漏點'};

export function traceWater(valves) {
  const connected = new Map([['tank', null]]);
  const queue = ['tank'];
  for (const node of queue) {
    for (const {id, from, to, valve} of waterLinks) {
      if (valve && !valves[valve]) continue;
      const next = from === node ? to : to === node ? from : null;
      if (!next || connected.has(next)) continue;
      connected.set(next, {node, id, direction: from === node ? 1 : -1});
      queue.push(next);
    }
  }

  // Show the paths that actually lead from the tank to a destination or the leak.
  const flow = new Map();
  for (const endpoint of Object.keys(destinationNames)) {
    let step = connected.get(endpoint);
    while (step && !flow.has(step.id)) {
      flow.set(step.id, step.direction);
      step = connected.get(step.node);
    }
  }
  return {flow, north: connected.has('north'), south: connected.has('south'), leak: connected.has('leak')};
}

const firstMessage = '上支線有漏點。用四個閥門改變水流路線，再檢查能否截住漏水同時供水畀兩區。';

function initialState() {
  return {valves: {inlet: true, outlet: true, south: true, bypass: false}, result: 'ready', message: firstMessage};
}

function testNetwork(valves) {
  const {north, south, leak} = traceWater(valves);
  if (leak && valves.inlet) return {result: 'blocked', message: '未達標。水仍由上支線入口流到漏點。試先關 A，再睇邊區受影響。'};
  if (leak) return {result: 'blocked', message: '未達標。水經旁通由另一邊返到漏點。試關 B，截斷呢條回流路線。'};
  if (!south) return {result: 'blocked', message: '漏點暫無水流入，下區亦未有供水路線。檢查 C 有冇打開。'};
  if (!north) return {result: 'blocked', message: '漏點暫無水流入，上區亦未有供水路線。打開 D，試下用旁通接返上區。'};
  return {result: 'pass', message: '挑戰完成。漏點兩邊都已截斷，水經下支線送到下區，亦經旁通送到上區。'};
}

function reduce(state, action) {
  if (action.type === 'test') return {...state, ...testNetwork(state.valves)};
  if (action.type !== 'valve' || !Object.hasOwn(valveNames, action.value)) return state;
  const key = action.value;
  const open = !state.valves[key];
  const {letter, name} = valveNames[key];
  const message = `${letter} ${name}已${open ? '打開' : '關上'}。觀察水流變化，再檢查配水。`;
  return {valves: {...state.valves, [key]: open}, result: 'ready', message};
}

const sketchPoint = ([x, z]) => [180 + 39 * x, 84 + 36 * z];

const diagram = `<svg viewBox="0 0 360 182" width="360" height="182" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <marker id="water-flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#a9f6ff"/></marker>
  </defs>
  <rect width="360" height="182" rx="8" fill="#13283b"/>
  <rect x="8" y="9" width="344" height="164" rx="7" fill="#1e3850" stroke="#42657e"/>
  <g fill="none" stroke-linecap="round">
    ${waterLinks.map(({id, from, to}) => {
      const segment = `M${sketchPoint(pipeJunctions[from]).join(' ')}L${sketchPoint(pipeJunctions[to]).join(' ')}`;
      return `<path d="${segment}" stroke="#58788e" stroke-width="12"/><path data-water-link="${id}" d="${segment}" stroke="#9bf5ff" stroke-width="4" opacity="0"/>`;
    }).join('')}
  </g>
  <g fill="#e5f7ff" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif" font-weight="700">
    <rect x="22" y="68" width="39" height="32" rx="6" fill="#267cb3" stroke="#b4edf6" stroke-width="2"/><text x="41" y="89">水箱</text>
    <circle cx="157" cy="38" r="10" fill="#963b36" stroke="#ffab88" stroke-width="2"/><text x="157" y="22">漏點</text>
    <path data-water-diagram-leak d="M158 54Q144 72 151 76M160 54Q178 70 171 77" fill="none" stroke="#8eeeff" stroke-width="3" stroke-linecap="round"/>
    ${['north', 'south'].map(destination => {
      const [x, y] = sketchPoint(pipeJunctions[destination]);
      return `<rect data-water-diagram-destination="${destination}" x="${x - 13}" y="${y - 12}" width="39" height="29" rx="5" fill="#295774" stroke="#b4edf6" stroke-width="2"/><text x="${x + 7}" y="${y + 7}">${destinationNames[destination]}</text>`;
    }).join('')}
    ${Object.entries(valveLocations).map(([id, position]) => {
      const [x, y] = sketchPoint(position);
      return `<g data-action="valve" data-value="${id}" transform="translate(${x} ${y})" style="cursor:pointer"><circle r="15" fill="#1a736e" stroke="#e1fdff" stroke-width="2"/><text y="5">${valveNames[id].letter}</text></g>`;
    }).join('')}
  </g>
</svg>`;

const source = 'https://www.wsd.gov.hk/tc/water-matters/water-distribution/02/';

const markup = `<p>點模型上嘅 A、B、C、D 可以開關閥門。淺藍線顯示水有路可行，下方按鈕亦可操作。</p>
  <fieldset>
    <legend>開關閥門</legend>
    <div class="mini-game-actions">${Object.entries(valveNames).map(([id, {letter, name}]) =>
      `<button type="button" data-action="valve" data-value="${id}" aria-pressed="false">${letter} ${name} · <span data-water-valve-state="${id}"></span></button>`
    ).join('')}</div>
  </fieldset>
  <div class="mini-game-actions"><button class="mini-game-primary" type="button" data-action="test">檢查配水</button></div>
  <div class="mini-game-results"><dl>${Object.entries(destinationNames).map(([id, name]) =>
    `<div><dt>${name}</dt><dd data-water-reading="${id}"></dd></div>`
  ).join('')}</dl></div>
  <p class="mini-game-status" role="status" aria-atomic="true" data-water-feedback></p>
  <p class="mini-game-source">本關用虛構管網比較水流路線，遊戲結果只反映路線有冇連通。<a href="${source}" target="_blank" rel="noopener noreferrer">水務署食水輸送概念</a></p>`;

function render(root, state) {
  const network = traceWater(state.valves);
  root.dataset.waterResult = state.result;
  for (const [id, value] of [['north', network.north], ['south', network.south], ['leak', network.leak]]) {
    root.setAttribute(`data-water-${id}`, value ? 'yes' : 'no');
    root.querySelector(`[data-water-reading="${id}"]`).textContent = id === 'leak'
      ? (value ? '有水流入' : '暫無水流') : (value ? '有供水路線' : '未連通');
  }

  for (const [id, open] of Object.entries(state.valves)) {
    const button = root.querySelector(`button[data-action="valve"][data-value="${id}"]`);
    button.setAttribute('aria-pressed', String(open));
    button.querySelector('span').textContent = open ? '開' : '關';
    root.querySelector(`.mini-game-diagram [data-value="${id}"] circle`).setAttribute('fill', open ? '#176e71' : '#845531');
  }

  for (const path of root.querySelectorAll('[data-water-link]')) {
    const direction = network.flow.get(path.getAttribute('data-water-link'));
    path.setAttribute('opacity', direction ? '1' : '0');
    path.setAttribute('marker-start', direction === -1 ? 'url(#water-flow-arrow)' : 'none');
    path.setAttribute('marker-end', direction === 1 ? 'url(#water-flow-arrow)' : 'none');
  }
  root.querySelector('[data-water-diagram-leak]').setAttribute('visibility', network.leak ? 'visible' : 'hidden');
  for (const id of ['north', 'south']) {
    root.querySelector(`[data-water-diagram-destination="${id}"]`).setAttribute('fill', network[id] ? '#267cb3' : '#35485b');
  }

  const feedback = root.querySelector('[data-water-feedback]');
  if (feedback.textContent !== state.message) feedback.textContent = state.message;
}

export const waterDistributionGame = {
  id: 'water-distribution-game',
  step: 2,
  title: '配水路線挑戰',
  intro: '試下隔離漏水嘅支線，再用另一條路維持上區同下區嘅供水。',
  markup,
  diagram,
  initialState,
  reduce,
  render,
  loadScene: () => import('./water-distribution-scene.mjs')
};
