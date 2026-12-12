export const batteryLoad = [6, 7, 8, 9];

const routes = {
  near: { label: '集中近端', cooling: [4, 4, 1, 1] },
  balanced: { label: '四區分流', cooling: [2, 2, 3, 3] }
};
const pumps = {
  low: { label: '低速', strength: 0.5, energy: 1 },
  medium: { label: '中速', strength: 1, energy: 2 },
  high: { label: '高速', strength: 1.5, energy: 3 }
};
const limits = { highest: 6, spread: 2, energy: 2 };
const zones = ['A', 'B', 'C', 'D'];

export function evaluateCooling(route, pump) {
  const { strength, energy } = pumps[pump];
  const heat = batteryLoad.map((load, index) => Math.max(0, load - routes[route].cooling[index] * strength));
  const highest = Math.max(...heat);
  const spread = highest - Math.min(...heat);
  const meets = {
    highest: highest <= limits.highest,
    spread: spread <= limits.spread,
    energy: energy <= limits.energy
  };
  return { route, pump, heat, highest, spread, energy, meets, passed: Object.values(meets).every(Boolean) };
}

export function heatColor(heat) {
  if (heat <= 3) return '#28b8ba';
  if (heat <= 5) return '#83c574';
  if (heat <= 6) return '#f4c660';
  if (heat <= 7) return '#ee845c';
  return '#e95962';
}

export function currentCoolingTest(state) {
  const { route, pump, result } = state;
  return result?.route === route && result.pump === pump ? result : null;
}

function initialState() {
  return { route: 'near', pump: 'low', result: null, previous: null, run: 0 };
}

function reduce(state, action) {
  if (action.type === 'run') {
    const result = evaluateCooling(state.route, state.pump);
    const previous = currentCoolingTest(state) ? state.previous : state.result;
    return { ...state, run: state.run + 1, previous, result };
  }
  if (action.type === 'route' && Object.hasOwn(routes, action.value)) return { ...state, route: action.value };
  if (action.type === 'pump' && Object.hasOwn(pumps, action.value)) return { ...state, pump: action.value };
  return state;
}

function missionFeedback(state, result) {
  if (!result) return state.result
    ? '設定已改。圖中重設為測試前熱度，按「模擬同一負載」先可以比較。'
    : 'A、B 靠近冷卻液入口，D 區負載最高。睇清楚流向，再模擬同一負載。';
  if (result.passed) return '挑戰完成。四區熱度、區域熱度差同泵耗電都達標。';
  if (!result.meets.energy) {
    return result.meets.highest && result.meets.spread
      ? '熱度同區域差距達標，但泵耗電超標。試降低一檔，再用同一負載比較。'
      : '泵耗電已超標，仍有區域冷卻不足。比較另一條路線，再試中速。';
  }
  const hottest = zones[result.heat.indexOf(result.highest)];
  return `${hottest} 區仍較熱，評估冷卻液有冇充分流過較遠嘅區域，再改路線或泵速。`;
}

function configuration(result) {
  return `${routes[result.route].label} · ${pumps[result.pump].label}`;
}

function render(root, state) {
  const result = currentCoolingTest(state);
  const prior = result ? state.previous : state.result;
  const heat = result?.heat ?? batteryLoad;
  root.dataset.evRoute = state.route;
  root.dataset.evPump = state.pump;
  root.dataset.evResult = result ? (result.passed ? 'pass' : 'fail') : state.result ? 'pending' : 'ready';
  for (const control of root.querySelectorAll('[data-action="route"], [data-action="pump"]')) {
    control.setAttribute('aria-pressed', String(control.dataset.value === state[control.dataset.action]));
  }
  root.querySelector('[data-ev-phase]').textContent = result ? `測試結果 · ${configuration(result)}` : '測試前熱度';
  for (const label of root.querySelectorAll('[data-ev-zone-heat]')) {
    const index = Number(label.dataset.evZoneHeat);
    label.textContent = `${zones[index]} 區 ${heat[index]}`;
  }
  for (const cell of root.querySelectorAll('[data-ev-zone-fill]')) {
    cell.setAttribute('fill', heatColor(heat[Number(cell.dataset.evZoneFill)]));
  }
  for (const pipe of root.querySelectorAll('[data-ev-route-art]')) {
    pipe.setAttribute('display', pipe.dataset.evRouteArt === state.route ? 'inline' : 'none');
  }
  root.querySelector('[data-ev-pump-art]').textContent = `泵 · ${pumps[state.pump].label}`;
  for (const metric of root.querySelectorAll('[data-ev-metric]')) {
    const key = metric.dataset.evMetric;
    metric.textContent = result ? `${result[key]} · ${result.meets[key] ? '達標' : '超標'}` : '待測試';
  }
  const previous = root.querySelector('[data-ev-previous]');
  previous.hidden = !prior;
  previous.textContent = prior ? `上次比較 · ${configuration(prior)}。最高熱度 ${prior.highest}，區域熱度差 ${prior.spread}，泵耗電 ${prior.energy}。` : '';
  root.querySelector('[data-ev-feedback]').textContent = missionFeedback(state, result);
}

const diagram = `<svg viewBox="0 0 360 210" width="360" height="210" aria-hidden="true">
  <defs><marker id="ev-coolant-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path fill="#62e3ee" d="m0 0 10 5-10 5Z"/></marker></defs>
  <rect x="18" y="14" width="324" height="182" rx="20" fill="#142842" stroke="#6c8cab" stroke-width="2"/>
  <path d="M33 46h294m-294 87h294" stroke="#385a78" stroke-width="2" stroke-dasharray="4 4"/>
  <text x="33" y="35" fill="#f2fbff" font-size="13">入口</text>
  <text x="302" y="35" fill="#f2fbff" font-size="13">遠端</text>
  <g fill="none" stroke="#62e3ee" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#ev-coolant-arrow)">
    <g data-ev-route-art="near"><path d="M49 166H39V103H126V64H52"/><path d="M66 164h58v-26h165" stroke-width="2" stroke-dasharray="4 6"/></g>
    <g data-ev-route-art="balanced"><path d="M49 166H38V56H327V141H103"/><path d="M63 169h257v-61H83"/></g>
  </g>
  <g fill="#142842" font-size="12" font-weight="700" text-anchor="middle">
    ${zones.map((zone, index) => {
      const x = 44 + index * 72;
      return `<rect data-ev-zone-fill="${index}" x="${x}" y="72" width="58" height="52" rx="6"/><text x="${x + 29}" y="102" data-ev-zone-heat="${index}">${zone} 區</text>`;
    }).join('')}
  </g>
  <circle cx="50" cy="166" r="13" fill="#257d9c" stroke="#abf9f9" stroke-width="2"/>
  <text x="71" y="187" fill="#f2fbff" font-size="13" data-ev-pump-art>泵</text>
</svg>`;

const markup = `<p>點模型前方兩個閥門可換路線，點圓形水泵可換速度。下方按鈕亦可做相同操作。</p>
  <div class="mini-game-actions" role="group" aria-label="冷卻路線">
    ${Object.entries(routes).map(([id, { label }]) => `<button type="button" data-action="route" data-value="${id}" aria-pressed="${id === 'near'}">${label}</button>`).join('')}
  </div>
  <div class="mini-game-actions" role="group" aria-label="水泵速度">
    ${Object.entries(pumps).map(([id, { label }]) => `<button type="button" data-action="pump" data-value="${id}" aria-pressed="${id === 'low'}">${label}</button>`).join('')}
  </div>
  <div class="mini-game-actions"><button type="button" data-action="run">模擬同一負載</button></div>
  <div class="mini-game-results" aria-label="電池冷卻讀數">
    <p data-ev-phase>測試前熱度</p>
    <p>${zones.map((_, index) => `<span data-ev-zone-heat="${index}"></span>`).join(' · ')}</p>
    <dl>
      <div><dt>最高熱度 ≤ ${limits.highest}</dt><dd data-ev-metric="highest">待測試</dd></div>
      <div><dt>區域熱度差 ≤ ${limits.spread}</dt><dd data-ev-metric="spread">待測試</dd></div>
      <div><dt>泵耗電 ≤ ${limits.energy}</dt><dd data-ev-metric="energy">待測試</dd></div>
    </dl>
    <p data-ev-previous hidden></p>
  </div>
  <p class="mini-game-status" role="status" aria-atomic="true" data-ev-feedback></p>
  <p>讀數使用遊戲單位。呢個模型用液冷示範部分電池包嘅溫控概念。 <a href="https://www.nrel.gov/docs/fy24osti/89032.pdf" target="_blank" rel="noopener noreferrer">NREL 電池熱管理研究</a></p>`;

export const evCoolingGame = {
  id: 'ev-cooling-game',
  step: 4,
  title: '電池冷卻挑戰',
  intro: '試唔同冷卻路線同泵速，睇吓點樣同時照顧最熱嘅區域、各區熱度差同耗電。',
  markup,
  diagram,
  initialState,
  reduce,
  render,
  loadScene: () => import('./ev-cooling-scene.mjs')
};
