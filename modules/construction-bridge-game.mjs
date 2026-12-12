export const positions = {
  left: {label: '左面', loadX: -2.8, supportX: -2.4},
  center: {label: '中間', loadX: 0, supportX: 0},
  right: {label: '右面', loadX: 2.8, supportX: 2.4}
};

const supportLabels = {none: '只用兩端橋墩', ...Object.fromEntries(
  Object.entries(positions).map(([id, position]) => [id, position.label])
)};
export const endPier = 4;
export const flexLimit = 4;
const baselineBend = endPier ** 4 / (endPier * 2);
const site = 'https://www.teachengineering.org/activities/cub_brid_lesson01_activity1';

export function evaluateSpan(support, load) {
  const loadX = positions[load].loadX;
  const middlePier = positions[support]?.supportX;
  const supports = middlePier === undefined ? [-endPier, endPier] : [-endPier, middlePier, endPier];
  const rightIndex = supports.findIndex(x => x >= loadX);
  const start = supports[rightIndex - 1];
  const end = supports[rightIndex];
  const leftDistance = loadX - start;
  const rightDistance = end - loadX;
  // Compare with a load centered between the two end piers.
  const toyBend = leftDistance ** 2 * rightDistance ** 2 / (end - start);
  const index = Math.round(100 * toyBend / baselineBend) / 10;
  return {index, start, end, loadX};
}

export function curveAt(x, reading) {
  if (!reading?.index || x <= reading.start || x >= reading.end) return 0;
  const distance = x <= reading.loadX ? x - reading.start : reading.end - x;
  const half = x <= reading.loadX ? reading.loadX - reading.start : reading.end - reading.loadX;
  return reading.index * Math.sin(Math.PI * distance / (2 * half));
}

export function currentReading(state) {
  return state.readings[state.load];
}

function initialState() {
  return {support: 'none', load: 'center', readings: {}, run: 0};
}

function reduce(state, action) {
  const {type, value} = action;
  if (type === 'support' && Object.hasOwn(supportLabels, value) && value !== state.support) {
    return {...state, support: value, readings: {}};
  }
  if (type === 'load' && Object.hasOwn(positions, value) && value !== state.load) {
    return {...state, load: value};
  }
  if (type === 'test') {
    const readings = {...state.readings, [state.load]: evaluateSpan(state.support, state.load)};
    return {...state, readings, run: state.run + 1};
  }
  return state;
}

function buttons(values, type) {
  return Object.entries(values).map(([id, label]) => {
    const text = type === 'load' ? label.label : label;
    return `<button type="button" data-action="${type}" data-value="${id}" aria-pressed="false">${text}</button>`;
  }).join('');
}

const markup = `
  <p>點模型上方嘅藍色標記移動載重，下方嘅黃色底座用嚟加橋墩。也可以用按鈕操作。</p>
  <fieldset>
    <legend>加橋墩位置</legend>
    <div class="mini-game-actions">${buttons(supportLabels, 'support')}</div>
  </fieldset>
  <fieldset>
    <legend>載重位置</legend>
    <div class="mini-game-actions">${buttons(positions, 'load')}</div>
  </fieldset>
  <div class="mini-game-actions"><button type="button" class="mini-game-primary" data-action="test">測試彎曲</button></div>
  <div class="mini-game-results">
    <p>用同一個橋墩設定測試三個位置。每處彎曲指數要達到 ${flexLimit} 或以下。</p>
    <dl>${Object.entries(positions).map(([id, {label}]) =>
      `<div><dt>${label}載重</dt><dd data-bridge-metric="${id}">未測試</dd></div>`
    ).join('')}</dl>
  </div>
  <p class="mini-game-status" role="status" aria-atomic="true" data-bridge-feedback></p>
  <p class="mini-game-source">指數用於比較呢座課堂模型，並無實際工程單位。<a href="${site}" target="_blank" rel="noopener noreferrer">延伸閱讀：橋樑模型活動</a></p>`;

const artX = x => 210 + x * 39;
const deckY = 102;

const diagram = `
  <svg viewBox="0 0 420 220" width="420" height="220" aria-hidden="true">
    <rect width="420" height="220" fill="#142840"/>
    <path d="M0 183H420V220H0Z" fill="#22566e"/>
    <path d="M0 198H420M0 209H420" fill="none" stroke="#61bbce" stroke-width="1" opacity=".35"/>
    <path d="M0 162H65L80 184H0Zm420 0h-65l-15 22h80Z" fill="#596870"/>
    <path d="M45 109h18v74H45Zm312 0h18v74h-18Z" fill="#8c9a9f" stroke="#c9d2cd" stroke-width="2"/>
    <path d="M49 102H371" fill="none" stroke="#aac9d2" stroke-width="1" stroke-dasharray="5 5" opacity=".65"/>
    <g data-bridge-pier-art visibility="hidden">
      <rect x="-15" y="102" width="30" height="82" rx="2" fill="#a98b54" stroke="#f7d68f" stroke-width="2"/>
      <path d="M-19 110h38M-19 177h38" stroke="#f7d68f" stroke-width="3"/>
    </g>
    <path data-bridge-deck d="M49 102H371" fill="none" stroke="#b8b9ad" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
    ${Object.entries(positions).map(([id, {loadX, supportX, label}]) => `
      <g data-action="support" data-value="${id}" transform="translate(${artX(supportX)} 172)">
        <rect data-bridge-socket-art="${id}" x="-20" y="-13" width="40" height="27" rx="4" fill="#6b583b" stroke="#edd990" stroke-width="2"/>
        <path d="M-8 1h16M0 -6v14" stroke="#fff2b3" stroke-width="2" pointer-events="none"/>
      </g>
      <g data-action="load" data-value="${id}" data-bridge-load-art="${id}">
        <rect x="${artX(loadX) - 23}" y="28" width="46" height="27" rx="5" fill="#245173" stroke="#8fd5ff" stroke-width="2"/>
        <text x="${artX(loadX)}" y="46" text-anchor="middle" fill="#f2f9ff" font-size="13" font-weight="700" pointer-events="none">${label}</text>
      </g>`).join('')}
    <g data-bridge-weight-art>
      <rect x="-20" y="-32" width="40" height="23" rx="4" fill="#f4bd67" stroke="#ffe6a8" stroke-width="2"/>
      <path d="M-9 -22H9M-9 -16H9" stroke="#674715" stroke-width="2"/>
    </g>
  </svg>`;

function render(root, state) {
  const {load, support, readings, run} = state;
  const tested = Object.values(readings);
  const fail = tested.some(result => result.index > flexLimit);
  const passed = tested.length === Object.keys(positions).length && !fail;
  root.dataset.bridgeLoad = load;
  root.dataset.bridgeSupport = support;
  root.dataset.bridgeResult = passed ? 'pass' : fail ? 'fail' : tested.length ? 'partial' : 'ready';
  const reading = currentReading(state);

  for (const button of root.querySelectorAll('button[data-action][aria-pressed]')) {
    const selected = button.dataset.value === state[button.dataset.action];
    button.setAttribute('aria-pressed', String(selected));
  }
  for (const id of Object.keys(positions)) {
    const value = readings[id]?.index;
    root.querySelector(`[data-bridge-metric="${id}"]`).textContent = value === undefined
      ? '未測試' : `${value} · ${value <= flexLimit ? '達標' : '超標'}`;
    root.querySelector(`[data-bridge-load-art="${id}"] rect`).setAttribute('fill', id === load ? '#2c71a5' : '#245173');
    root.querySelector(`[data-bridge-socket-art="${id}"]`).setAttribute('fill', id === support ? '#af8847' : '#6b583b');
  }

  const pier = root.querySelector('[data-bridge-pier-art]');
  pier.setAttribute('visibility', support === 'none' ? 'hidden' : 'visible');
  pier.setAttribute('transform', `translate(${artX(positions[support]?.supportX ?? 0)} 0)`);
  const deck = root.querySelector('[data-bridge-deck]');
  const samples = Array.from({length: 33}, (_, i) => (i - 16) / 4);
  deck.setAttribute('d', samples.map((x, i) => `${i ? 'L' : 'M'}${artX(x)} ${deckY + 2.6 * curveAt(x, reading)}`).join(''));
  deck.setAttribute('stroke', reading?.index > flexLimit ? '#ea9b84' : '#b8b9ad');
  root.querySelector('[data-bridge-weight-art]').setAttribute('transform',
    `translate(${artX(positions[load].loadX)} ${deckY + (reading?.index ?? 0) * 2.6})`);

  const feedback = root.querySelector('[data-bridge-feedback]');
  if (passed) {
    feedback.textContent = '挑戰完成。三個位置都達標。橋墩縮短咗跨度，三次測試確認左右兩側都適用。';
  } else if (reading?.index > flexLimit) {
    feedback.textContent = `${positions[load].label}載重時彎曲指數係 ${reading.index}，超過 ${flexLimit}。試移動橋墩，縮短載重下方嗰段跨度，再測三個位置。`;
  } else if (fail) {
    feedback.textContent = '仍有位置超標。移動橋墩後用新設定再測三個位置。';
  } else if (reading) {
    feedback.textContent = `${positions[load].label}載重時彎曲指數係 ${reading.index}，達標。已測 ${tested.length} / 3 個位置。`;
  } else if (tested.length) {
    feedback.textContent = `載重已移到${positions[load].label}。按「測試彎曲」繼續比較。`;
  } else if (run && !tested.length) {
    feedback.textContent = '橋墩設定已改。請用呢個設定測試左面、中間同右面嘅載重。';
  } else {
    feedback.textContent = '先喺中間施加載重做測試，再試加入一個橋墩，觀察同一個載重下結果點變。';
  }
}

export const constructionBridgeGame = {
  id: 'construction-bridge-game',
  step: 3,
  title: '模型橋支撐挑戰',
  intro: '揀一個橋墩位置，再試將同一個載重擺喺三處，睇吓邊個設定能夠同時照顧兩側同中央。',
  markup,
  diagram,
  initialState,
  reduce,
  render,
  loadScene: () => import('./construction-bridge-scene.mjs')
};
