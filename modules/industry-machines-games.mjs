const choice = (id, label, ...options) => ({id, label, options});
const option = (id, label, value) => ({id, label, value});
const outcome = (passed, readings, hint) => ({passed, readings, hint});

const machines = {
  aerospace: {
    step: 0, title: '風洞機翼挑戰', color: '#39a7d5',
    intro: '轉動機翼同調整送風，觀察氣流點樣繞過翼面。用同一個模型取得足夠升力，並避開失速區。',
    source: ['NASA 機翼升力', 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/factors-that-affect-lift/'],
    goal: '升力指數至少 4，氣流保持附着。',
    controls: [
      choice('angle', '迎角', option('low', '小迎角', .02), option('mid', '中迎角', .24), option('steep', '大迎角', .52)),
      choice('speed', '送風', option('low', '慢風', .58), option('high', '快風', 1))
    ],
    demo: ['angle:mid', 'speed:high'],
    measure({angle, speed}) {
      const separated = angle > .4;
      const lift = Math.round((angle < .1 ? 1.7 : separated ? 3 : 6) * speed ** 2);
      return outcome(lift >= 4 && !separated, [['升力指數', lift], ['氣流', separated ? '分離' : '附着']],
        separated ? '大迎角令氣流分離。減少迎角再比較。' : lift < 4 ? '升力不足。試中迎角，再比較較快送風。' : '中迎角同送風配合，升力達標，氣流保持附着。');
    },
    art: '<path d="M45 51h214M45 75h214M45 110h214" stroke="#65cde1" stroke-width="3" stroke-dasharray="10 5"/><path data-machine-part d="M102 83q31-38 118 0-77 19-118 0Z" fill="#9ed6ed" stroke="#e5f1f8" stroke-width="3"/>',
    diagram(values) { return `rotate(${-values.angle * 58} 157 82)`; }
  },
  'agriculture-food': {
    step: 1, title: '種植畦分水', color: '#79b969',
    intro: '調整分水閥同供水量，令兩塊種植畦都收到適量水。圖上嘅水量同植物狀態會一齊更新。',
    source: ['聯合國糧農組織灌溉教材', 'https://www.fao.org/4/w4367e/w4367e09.htm'],
    goal: '左右種植畦各收到 2–4 格水。',
    controls: [
      choice('mode', '分水位置', option('left', '偏左', .85), option('equal', '左右平均', .5), option('right', '偏右', .15)),
      choice('pump', '供水量', option('low', '2 格', 2), option('medium', '6 格', 6), option('high', '10 格', 10))
    ],
    demo: ['mode:equal', 'pump:medium'],
    measure({mode, pump}) {
      const left = Math.round(mode * pump);
      const right = pump - left;
      const passed = [left, right].every(amount => amount >= 2 && amount <= 4);
      return outcome(passed, [['左畦水量', left], ['右畦水量', right]],
        passed ? '兩畦都有足夠水量，亦無超出目標。' : '比較左右水量。一邊太多、另一邊太少時，先調整分水位置，再睇總供水量。');
    },
    art: '<path d="M155 30v28H74v25m81-25h80v25" fill="none" stroke="#7cb9c9" stroke-width="8"/><g data-machine-part><rect x="43" y="79" width="63" height="39" rx="5" fill="#855334"/><rect x="202" y="79" width="63" height="39" rx="5" fill="#855334"/><path d="M60 111V88m0 7-10-7m10 5 9-9m20 27V88m0 7-10-7m10 5 9-9m120 27V88m0 7-10-7m10 5 9-9m20 27V88m0 7-10-7m10 5 9-9" stroke="#8ede80" stroke-width="4" stroke-linecap="round"/></g><path data-machine-effect d="M68 68l15 8m149-8 15 8" stroke="#b2eeff" stroke-dasharray="3 5" stroke-width="5"/>',
    diagram(values) { return `translate(0 ${values.pump < 3 ? 4 : 0})`; }
  },
  chemicals: {
    step: 3, title: '粒子篩分挑戰', color: '#a590d8',
    intro: '用一盒大小唔同嘅彩珠試篩分。改換篩孔同進料速度，睇細珠點樣穿過篩網。',
    source: ['美國地質調查局篩分概念', 'https://www.usgs.gov/labs/kentucky-sediment-laboratory/capabilities'],
    goal: '6 粒細珠落入下盤，6 粒大珠留喺篩網。',
    controls: [
      choice('aperture', '篩孔', option('narrow', '細孔', 0), option('medium', '中孔', 1), option('wide', '大孔', 2)),
      choice('rate', '進料', option('fast', '一齊倒入', 0), option('slow', '分批倒入', 1))
    ],
    demo: ['aperture:medium', 'rate:slow'],
    measure({aperture, rate}) {
      const small = aperture === 0 ? 0 : rate ? 6 : 4;
      const large = aperture === 2 ? 0 : 6;
      const passed = small === 6 && large === 6;
      return outcome(passed, [['過篩細珠', small], ['留網大珠', large]],
        passed ? '細珠過晒網，大珠全部留下。' : aperture !== 1 ? '對照大珠同細珠嘅大小，揀介乎兩者之間嘅篩孔。' : '一齊倒入時有細珠未過篩。改分批進料，再睇下盤。');
    },
    art: '<path d="M108 45h116l-13 31H122Z" fill="#735d94" stroke="#e4d7f9" stroke-width="3"/><path data-machine-part d="M81 75h168m-157 5 12-8m12 8 12-8m12 8 12-8m12 8 12-8m12 8 12-8m12 8 12-8" stroke="#b3a6e7" stroke-width="3"/><circle cx="127" cy="66" r="8" fill="#f9bc64"/><circle cx="170" cy="66" r="8" fill="#f9bc64"/><g data-machine-effect fill="#82e2dc"><circle cx="112" cy="104" r="4"/><circle cx="145" cy="107" r="4"/><circle cx="194" cy="100" r="4"/></g><path d="M94 112h140l-12 14H106Z" fill="#598998"/>',
    diagram(values) { return `translate(0 ${values.aperture * 4})`; }
  },
  electronics: {
    step: 1, title: '串聯亮燈挑戰', color: '#36b592',
    intro: '合上模型開關，再比較兩個限流設定。睇燈有冇着，亦要睇電流指數有冇超標。',
    source: ['OpenStax 串聯電路', 'https://openstax.org/books/physics/pages/19-2-series-circuits'],
    goal: '電流指數維持 2–3，指示燈保持亮着。',
    controls: [
      choice('bridge', '開關', option('open', '打開', 0), option('installed', '合上', 1)),
      choice('resistor', '電阻設定', option('low', '較小電阻', 1), option('limited', '限制電流', 3))
    ],
    demo: ['bridge:installed', 'resistor:limited'],
    measure({bridge, resistor}) {
      const current = bridge * 6 / resistor;
      const passed = current >= 2 && current <= 3;
      return outcome(passed, [['電流指數', current], ['指示燈', current === 0 ? '熄燈' : passed ? '正常亮着' : '過流提示']],
        passed ? '電路閉合，同時將電流控制喺目標範圍。' : bridge ? '已經通電，但電流太高。換較大電阻再試。' : '開關有缺口，電流無法行完整個回路。');
    },
    art: '<path d="M78 57H139m30 0h55v58H78Z" fill="none" stroke="#68cfae" stroke-width="5"/><rect x="56" y="74" width="45" height="23" rx="3" fill="#edb86e"/><path data-machine-part d="M138 57l29-17" stroke="#d5ec9f" stroke-width="5" stroke-linecap="round"/><circle data-machine-effect cx="225" cy="86" r="15" fill="#f8cb75" stroke="#fff0bf" stroke-width="3"/><path d="M116 115l9-6 9 12 9-12 9 12 9-6" fill="none" stroke="#ffd79b" stroke-width="3"/>',
    diagram(values) { return `rotate(${values.bridge ? 30 : 0} 138 57)`; }
  },
  materials: {
    step: 3, title: '層板受力比較', color: '#dc9a69',
    intro: '轉換纖維排列，移動砝碼，再觀察固定支點之間嘅層板變形。數字以模型單位顯示。',
    source: ['MIT 層板教材', 'https://web.mit.edu/16.unified/www/FALL/materials/Lectures/M3.4-Unified08.pdf#page=14'],
    goal: '砝碼放喺中央，模型變形指數唔超過 3。',
    controls: [
      choice('layer', '纖維排列', option('single', '同方向', 1), option('crossed', '交叉層', 3)),
      choice('load', '砝碼位置', option('edge', '偏側', 1), option('center', '中央', 0))
    ],
    demo: ['layer:crossed', 'load:center'],
    measure({layer, load}) {
      const bend = Math.round((8 + load * 4) / layer);
      return outcome(bend <= 3 && !load, [['變形指數', bend], ['砝碼位置', load ? '偏側' : '中央']],
        load ? '先將砝碼移到中央，令每次測試用同一個位置。' : bend > 3 ? '變形仲太大。用同一個砝碼試交叉層，再比較。' : '同樣載重之下，呢塊交叉層模型變形較細。');
    },
    art: '<path d="M65 94l-15 25h32ZM246 94l-16 25h32Z" fill="#91a5b6"/><path d="M60 92Q153 113 250 92" fill="none" stroke="#c8865f" stroke-width="9"/><path d="M60 87Q153 102 250 87" fill="none" stroke="#e5ac74" stroke-width="6"/><rect data-machine-part x="139" y="56" width="32" height="28" rx="4" fill="#ffe094"/><path data-machine-effect d="M154 49v-15m-5 5 5-5 5 5" stroke="#ffd98e" stroke-width="2"/>',
    diagram(values) { return `translate(${values.load * 56} 0)`; }
  },
  renewable: {
    step: 1, title: '風機對向挑戰', color: '#61a7d6',
    intro: '轉動風機頂部同調整葉片角度。對照風向箭嘴，睇葉輪轉速、功率同負荷點樣改變。',
    source: ['美國能源部風力發電圖解', 'https://www.energy.gov/cmei/systems/how-do-wind-turbines-work'],
    goal: '輸出指數至少 5，負荷指數唔高於 6。',
    controls: [
      choice('yaw', '機艙方向', option('side', '側向', .28), option('aligned', '對準風向', 1)),
      choice('pitch', '葉片角度', option('feather', '較順風', 1), option('working', '正常發電', 6), option('large', '大受風角', 8))
    ],
    demo: ['yaw:aligned', 'pitch:working'],
    measure({yaw, pitch}) {
      const power = Math.round(yaw * pitch);
      const load = Math.round(yaw * (pitch === 8 ? 9 : pitch * .84));
      const passed = power >= 5 && load <= 6;
      return outcome(passed, [['輸出指數', power], ['負荷指數', load]],
        passed ? '風向同葉片角度配合，輸出及負荷都達標。' : load > 6 ? '受風太大，負荷超出目標。試返正常發電位置。' : yaw < 1 ? '葉輪斜對住風，輸出偏低。先轉機艙對準風向。' : '葉片較順風，輸出未夠。試正常發電位置。');
    },
    art: '<path d="M147 86h14l7 36h-28Z" fill="#a7c0d4"/><path d="M45 44h65m-10-7 10 7-10 7" fill="none" stroke="#9be6ec" stroke-width="4"/><g data-machine-part fill="#e3edf4"><path d="M151 76l-5-45 10-7 6 7-7 45Zm5-3 36 29 11-2 2-8-45-24Zm-4-2-43 18-7 10 7 6 46-29Z"/><circle cx="155" cy="74" r="9" fill="#7bc0dc"/></g><path data-machine-effect d="M191 105l13-15-4 13h8l-14 14 2-12Z" fill="#ffe08b"/>',
    diagram(values) { return `rotate(${values.pitch * values.yaw * 14} 155 74)`; }
  },
  sensors: {
    step: 3, title: '兩點校準挑戰', color: '#8ab9e8',
    intro: '將儀器同零點、較高參考量作比較。分開調整零點偏移同靈敏度，再檢查兩點能否同時對齊。',
    source: ['NIST 斜率同截距校準', 'https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc366.htm'],
    goal: '兩個參考點嘅讀數分別對準 0 同 6。',
    controls: [
      choice('offset', '零點偏移', option('shifted', '偏高', 2), option('corrected', '對正參考零點', 0)),
      choice('gain', '靈敏度', option('low', '反應幅度偏窄', .5), option('matched', '對正高點', 1), option('high', '反應幅度偏闊', 1.5))
    ],
    demo: ['offset:corrected', 'gain:matched'],
    measure({offset, gain}) {
      const upper = offset + 6 * gain;
      const passed = !offset && upper === 6;
      return outcome(passed, [['零點讀數', offset], ['高點讀數', upper]],
        passed ? '兩點都對準參考值，模型校準完成。' : offset ? '零點讀數偏咗。先修正偏移，再比較高點。' : '零點已對準，高點仍未對準。調整靈敏度再量一次。');
    },
    art: '<path d="M102 112a54 54 0 1 1 106 0Z" fill="#476b8a" stroke="#a8d3ee" stroke-width="4"/><path d="M114 101a43 43 0 1 1 82 0" fill="none" stroke="#a1d2e7" stroke-width="3" stroke-dasharray="3 9"/><path data-machine-part d="M155 102V55" stroke="#ffc778" stroke-width="4" stroke-linecap="round"/><circle cx="155" cy="102" r="7" fill="#ffd59e"/><path data-machine-effect d="M155 102l27-32" stroke="#7cd9c4" stroke-width="3"/>',
    diagram(values) { return `rotate(${(values.offset + values.gain * 6 - 4) * 14} 155 102)`; }
  }
};

function buttonValue(key, optionId) { return key + ':' + optionId; }

function machineValues(config, selected) {
  return Object.fromEntries(config.controls.map(({id, options}) => [
    id, options.find(option => option.id === selected[id]).value
  ]));
}

function markup(config) {
  const controls = config.controls.map(({id, label, options}) => `
    <fieldset>
      <legend>${label}</legend>
      <div class="mini-game-actions">${options.map(item => `<button type="button" data-action="adjust" data-value="${buttonValue(id, item.id)}" aria-pressed="false">${item.label}</button>`).join('')}</div>
    </fieldset>`).join('');
  return `<p>點模型前方兩個掣，可以循環換設定。亦可以用下方按鈕直接揀。</p>
    ${controls}
    <div class="mini-game-actions"><button type="button" data-action="run" class="mini-game-primary">試運行</button></div>
    <div class="mini-game-results"><p>${config.goal}</p><dl data-machine-readings></dl></div>
    <p class="mini-game-status" role="status" aria-atomic="true" data-machine-status></p>
    <p class="mini-game-source">數值用於呢個簡化模型。 <a href="${config.source[1]}" target="_blank" rel="noopener noreferrer">延伸閱讀：${config.source[0]}</a></p>`;
}

function diagram(config) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 308 182" width="308" height="182" aria-hidden="true">
    <rect width="308" height="182" fill="#142840"/>
    <rect x="18" y="16" width="272" height="124" rx="12" fill="#1d3750" stroke="#5e7c96"/>
    ${config.art}
    ${config.controls.map(({id, label}, index) => `<g data-machine-diagram-control="${id}" data-action="adjust" transform="translate(${index * 135 + 24} 144)"><rect width="125" height="30" rx="7" fill="#335a79" stroke="#a5d8ea"/><text x="62.5" y="20" font-size="14" text-anchor="middle" font-weight="700" fill="#f3fbff" pointer-events="none">${label}</text></g>`).join('')}
    </svg>`;
}

function renderReadings(root, readings) {
  const list = root.querySelector('[data-machine-readings]');
  if (!list.childElementCount) {
    for (const [label] of readings) {
      const group = document.createElement('div');
      const term = document.createElement('dt');
      term.textContent = label;
      group.append(term, document.createElement('dd'));
      list.append(group);
    }
  }
  for (const [index, [, readout]] of readings.entries()) {
    list.children[index].querySelector('dd').textContent = readout;
  }
}

export function getMachineGame(industry) {
  const config = machines[industry];
  if (!config) return undefined;
  const getNumbers = selected => machineValues(config, selected);
  return {
    id: industry + '-machine-game',
    step: config.step,
    title: config.title,
    intro: config.intro,
    markup: markup(config),
    diagram: diagram(config),
    demo: config.demo.map(value => ({type: 'adjust', value})),
    initialState() {
      return {
        selected: Object.fromEntries(config.controls.map(({id, options}) => [id, options[0].id])),
        result: 'ready',
        run: 0
      };
    },
    reduce(state, action) {
      if (action.type === 'run') {
        const tested = config.measure(getNumbers(state.selected));
        return {...state, result: tested.passed ? 'pass' : 'fail', run: state.run + 1};
      }
      if (action.type !== 'adjust' || typeof action.value !== 'string') return state;
      const [key, selection] = action.value.split(':');
      const control = config.controls.find(({id}) => id === key);
      if (!control?.options.some(item => item.id === selection) || state.selected[key] === selection) return state;
      return {...state, selected: {...state.selected, [key]: selection}, result: 'ready'};
    },
    render(root, state) {
      const values = getNumbers(state.selected);
      const measured = config.measure(values);
      root.dataset.machineResult = state.result;
      for (const {id, options} of config.controls) {
        const selected = options.findIndex(item => item.id === state.selected[id]);
        const next = options[(selected + 1) % options.length];
        root.querySelector('[data-machine-diagram-control="' + id + '"]').dataset.value = buttonValue(id, next.id);
        for (const item of options) {
          const button = root.querySelector('button[data-value="' + buttonValue(id, item.id) + '"]');
          button.setAttribute('aria-pressed', String(item.id === state.selected[id]));
        }
      }
      renderReadings(root, measured.readings);
      root.querySelector('[data-machine-part]').setAttribute('transform', config.diagram(values));
      root.querySelector('[data-machine-effect]')?.setAttribute('opacity', measured.passed ? '1' : '.36');
      const status = root.querySelector('[data-machine-status]');
      const message = state.result === 'ready' ? '比較畫面同讀數，調好設定再試運行。'
        : state.result === 'pass' ? '挑戰完成。' + measured.hint : '未達標。' + measured.hint;
      if (status.textContent !== message) status.textContent = message;
    },
    async loadScene() {
      const {createMachineScene} = await import('./industry-machines-scene.mjs');
      return {createScene(canvas, options) {
        return createMachineScene(canvas, options, {industry, controls: config.controls, values: getNumbers,
          measure: config.measure, color: config.color});
      }};
    }
  };
}
