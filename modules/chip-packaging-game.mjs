const newMessage = '先看晶粒角落的三角記號。轉到和基板的記號同一角，再放入定位框。';
const pathNames = ['A', 'B'];
const source = 'https://amkor.com/blog/automotive-chip-shortages-an-assembly-perspective/';

function initialState() {
  return { die: false, turned: false, lid: false, selected: null, wires: [null, null], checked: false, message: newMessage };
}

function resultFor(wires, index) {
  if (wires[index] === null) return '未接線';
  if (wires[index] !== index) return '接錯外部接點，指定訊號路徑未通';
  return '訊號路徑接通';
}

function reduce(state, action) {
  const { type, value } = action;
  const say = message => ({ ...state, message });

  switch (type) {
    case 'turn-die': {
      if (state.die) return say('晶粒已固定在基板上。');
      const turned = !state.turned;
      return { ...state, turned, message: turned ? '兩個三角記號同向。把晶粒拖到定位框中央，或選「放入定位框」。' : newMessage };
    }
    case 'place-die': {
      if (state.die) return say('晶粒已固定在基板上。');
      if (value) return say(`晶粒偏離定位框。向${value}移，讓兩個三角記號對齊。`);
      if (!state.turned) return say('晶粒放到了框內，但三角記號在相反的角。旋轉晶粒 180° 再試。');
      return { ...state, die: true, message: '晶粒已就位。依次選晶粒上的 A 或 B，再選基板上對應的外部接點。' };
    }
    case 'wire-from':
    case 'wire-to': {
      if (!state.die) return say('先放好晶粒，再接線。');
      if (state.lid) return say('先揭開保護外殼，才可以調整接線。');
      const index = Number(value);
      const name = pathNames[index];
      if (type === 'wire-from') return { ...state, selected: index, message: `已選晶粒接點 ${name}。接着選一個外部接點。` };
      if (state.selected === null) return say('先選一個晶粒接點，再選外部接點。');
      const wires = [...state.wires];
      wires[state.selected] = index;
      return { ...state, wires, selected: null, checked: false, message: `已將晶粒接點 ${pathNames[state.selected]} 接到外部接點 ${name}。蓋上外殼後可檢查兩條訊號路徑。` };
    }
    case 'toggle-lid': {
      if (!state.die) return say('先放好晶粒，再蓋上保護外殼。');
      if (value) return say('外殼還未對準基板。把外殼移到基板中央，再放下。');
      const lid = !state.lid;
      return { ...state, lid, selected: null, message: lid ? '外殼已蓋好。可以檢查兩條訊號路徑。' : '外殼已揭開。選晶粒接點，再選正確外部接點，可以換掉接錯的線。' };
    }
    case 'check': {
      if (!state.die) return say('還欠晶粒。先對好角落記號並放入定位框。');
      if (!state.lid) return say('還欠保護外殼。蓋好後再測試。');
      const passed = state.wires.every((end, index) => end === index);
      const paths = pathNames.map((name, index) => `${name}：${resultFor(state.wires, index)}`).join('。');
      return {
        ...state,
        checked: true,
        message: passed ? '封裝完成。A、B 兩條訊號路徑都接通，晶粒有外殼保護。' : `檢查未通過。${paths}。揭蓋修正，再跑一次檢查。`
      };
    }
    default: return state;
  }
}

const markup = `
  <p class="mini-game-hint">點一下托盤內的晶粒可旋轉，拖到基板可試放。也可以用下方按鈕完成每一步。</p>
  <div class="mini-game-actions" role="group" aria-label="對齊晶粒">
    <button type="button" data-action="turn-die" data-chip-rotate-die>旋轉晶粒 180°</button>
    <button type="button" data-action="place-die" data-chip-place-die>放入定位框</button>
  </div>
  <div class="mini-game-actions" role="group" aria-label="選擇晶粒接點">
    <button type="button" data-action="wire-from" data-value="0" data-chip-wire-from="0" aria-pressed="false">晶粒接點 A</button>
    <button type="button" data-action="wire-from" data-value="1" data-chip-wire-from="1" aria-pressed="false">晶粒接點 B</button>
  </div>
  <div class="mini-game-actions" role="group" aria-label="連到外部接點">
    <button type="button" data-action="wire-to" data-value="0" data-chip-wire-to="0">外部接點 A</button>
    <button type="button" data-action="wire-to" data-value="1" data-chip-wire-to="1">外部接點 B</button>
  </div>
  <div class="mini-game-actions" role="group" aria-label="外殼與測試">
    <button type="button" data-action="toggle-lid" data-chip-lid>蓋上保護外殼</button>
    <button type="button" data-action="check" data-chip-check>檢查封裝</button>
  </div>
  <p class="mini-game-status" role="status" aria-atomic="true" data-chip-result></p>
  <p class="mini-game-source"><a href="${source}" target="_blank" rel="noopener noreferrer">參考：Amkor 引線封裝工序</a></p>`;

const diagram = `
  <svg viewBox="0 0 368 218" width="368" height="218" xmlns="http://www.w3.org/2000/svg">
    <rect x="107" y="35" width="154" height="143" rx="12" fill="#25496a" stroke="#83cef0" stroke-width="2"/>
    <rect x="143" y="74" width="82" height="64" rx="5" fill="#182d48" stroke="#9bbaf4" stroke-width="2" stroke-dasharray="4 4"/>
    <path d="M143 74h16l-16 16Z" fill="#ffce75"/>
    <g data-chip-diagram-die>
      <rect x="0" y="0" width="78" height="60" rx="5" fill="#455fb6" stroke="#a4bcff" stroke-width="2"/>
      <path data-chip-diagram-mark d="M4 4h15L4 19Z" fill="#ffce75"/>
      <path d="M21 30h36m-18-13v26" stroke="#a4bcff" stroke-width="2"/>
      <circle cx="10" cy="31" r="5" fill="#ffd185"/>
      <circle cx="68" cy="31" r="5" fill="#ffd185"/>
    </g>
    <circle cx="123" cy="107" r="6" fill="#ffd185"/><circle cx="245" cy="107" r="6" fill="#ffd185"/>
    <g fill="#e9f4ff" font-size="13" font-family="system-ui, sans-serif" text-anchor="middle">
      <text x="123" y="128">A</text><text x="245" y="128">B</text>
      <text x="154" y="129" data-chip-diagram-path="0">A</text><text x="214" y="129" data-chip-diagram-path="1">B</text>
      <text x="184" y="202">封裝基板</text>
      <text x="51" y="154" data-chip-diagram-tray="die">晶粒托盤</text>
      <text x="310" y="154" data-chip-diagram-tray="lid">外殼托盤</text>
    </g>
    <path data-chip-diagram-wire="0" fill="none" stroke-width="3" stroke-linecap="round"/>
    <path data-chip-diagram-wire="1" fill="none" stroke-width="3" stroke-linecap="round"/>
    <rect data-chip-diagram-lid width="83" height="61" rx="7" stroke="#9ceaf6" stroke-width="3" fill="#91e4f2" fill-opacity=".19"/>
  </svg>`;

function render(root, state) {
  const lid = root.querySelector('[data-chip-lid]');
  lid.textContent = state.lid ? '揭開保護外殼' : '蓋上保護外殼';
  root.dataset.chipDie = state.die ? 'seated' : 'tray';
  root.dataset.chipWires = state.wires.map(end => end ?? 'none').join(',');
  root.dataset.chipLid = state.lid ? 'closed' : 'open';
  const passed = state.wires.every((end, index) => end === index);
  root.dataset.chipCheck = state.checked ? (passed ? 'passed' : 'failed') : 'pending';
  const status = root.querySelector('[data-chip-result]');
  if (status.textContent !== state.message) status.textContent = state.message;
  const die = root.querySelector('[data-chip-diagram-die]');
  die.setAttribute('transform', state.die ? 'translate(145 76)' : 'translate(12 76)');
  root.querySelector('[data-chip-diagram-mark]').setAttribute('transform', state.turned ? '' : 'rotate(180 39 30)');
  for (const [index, tray] of ['die', 'lid'].entries()) {
    const occupied = index === 0 ? !state.die : !state.lid;
    root.querySelector(`[data-chip-diagram-tray="${tray}"]`).setAttribute('visibility', occupied ? 'visible' : 'hidden');
  }
  const lidArt = root.querySelector('[data-chip-diagram-lid]');
  lidArt.setAttribute('transform', state.lid ? 'translate(111 39) scale(1.76 2.2)' : 'translate(270 76)');
  for (const [index, end] of state.wires.entries()) {
    const from = index === 0 ? 155 : 213;
    const to = end === 0 ? 123 : 245;
    const wire = root.querySelector(`[data-chip-diagram-wire="${index}"]`);
    wire.setAttribute('d', end === null ? '' : `M${from} 106Q${(from + to) / 2} ${index === 0 ? 71 : 76} ${to} 107`);
    wire.setAttribute('stroke', state.checked && end !== index ? '#ff9679' : '#ffd185');
    root.querySelector(`[data-chip-diagram-path="${index}"]`).setAttribute('visibility', state.die ? 'visible' : 'hidden');
    root.querySelector(`[data-chip-wire-from="${index}"]`).setAttribute('aria-pressed', String(state.selected === index));
  }
}

export const chipPackagingGame = {
  id: 'packaging-game',
  step: 8,
  title: '封裝晶片小遊戲',
  intro: '對準晶粒、接好兩組接點，再測試訊號能否通到外部。',
  markup,
  diagram,
  initialState,
  reduce,
  render,
  loadScene: () => import('./chip-packaging-scene.mjs')
};
