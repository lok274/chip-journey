export const solarModel = {
  sites: {
    shade: {label: 'A · 近煙囪', x: -1.27, z: -0.46},
    clear: {label: 'B · 屋頂空位', x: 1.39, z: -0.46}
  },
  periods: {
    am: {label: '上午', sun: [-0.78, 0.59, 0.42]},
    pm: {label: '下午', sun: [0.67, 0.67, 0.38]}
  },
  angles: [0, 20, 40],
  chimney: {min: [-2.57, 0, -0.63], max: [-1.77, 1.9, 0.35]},
  cellOffsets: {x: [-0.53, 0, 0.53], z: [-0.42, 0, 0.42]},
  panelY: 0.61,
  target: 60
};

const toRadians = degrees => degrees * Math.PI / 180;

function shadowCovers(point, sun) {
  let entering = 0;
  let leaving = Infinity;
  const {min, max} = solarModel.chimney;
  for (let axis = 0; axis < 3; axis++) {
    const first = (min[axis] - point[axis]) / sun[axis];
    const second = (max[axis] - point[axis]) / sun[axis];
    entering = Math.max(entering, Math.min(first, second));
    leaving = Math.min(leaving, Math.max(first, second));
  }
  return entering <= leaving;
}

export function panelOutput(site, angle, period) {
  const {x, z} = solarModel.sites[site];
  const sun = solarModel.periods[period].sun;
  const rise = Math.sin(toRadians(angle));
  const run = Math.cos(toRadians(angle));
  const facing = (sun[1] * run + sun[2] * rise) / Math.hypot(...sun);
  const shade = solarModel.cellOffsets.z.flatMap(acrossSlope =>
    solarModel.cellOffsets.x.map(alongEdge => shadowCovers([
      x + alongEdge, solarModel.panelY - acrossSlope * rise, z + acrossSlope * run
    ], sun)));
  const shadedCells = shade.filter(Boolean).length;
  const output = Math.round(100 * (1 - shadedCells / shade.length) * Math.max(0, facing));
  return {shade, shadedCells, output};
}

export function roofShadow(period) {
  const {min, max} = solarModel.chimney;
  const [sx, sy, sz] = solarModel.periods[period].sun;
  const offsetX = -sx * max[1] / sy;
  const offsetZ = -sz * max[1] / sy;
  const corners = [[min[0], min[2]], [max[0], min[2]], [max[0], max[2]], [min[0], max[2]]];
  const [topLeft, topRight, bottomRight, bottomLeft] = corners;
  const shifted = ([x, z]) => [x + offsetX, z + offsetZ];
  return offsetX > 0
    ? [topLeft, shifted(topLeft), shifted(topRight), shifted(bottomRight), bottomRight, bottomLeft]
    : [shifted(topLeft), shifted(topRight), topRight, bottomRight, bottomLeft, shifted(bottomLeft)];
}

const roofPoint = (x, z) => [306 + x * 70, 136 + z * 49];
const siteMarkers = Object.entries(solarModel.sites).map(([id, site], index) => {
  const [x, y] = roofPoint(site.x, site.z);
  return `<g data-action="site" data-value="${id}" cursor="pointer">
    <rect x="${x - 65}" y="${y - 42}" width="130" height="84" rx="8" fill="#eff8ff" fill-opacity=".27" stroke="#152b43" stroke-dasharray="5 4" stroke-width="2"/>
    <circle cx="${x - 52}" cy="${y - 30}" r="10" fill="#102745"/>
    <text x="${x - 52}" y="${y - 26}" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">${index ? 'B' : 'A'}</text>
  </g>`;
}).join('');

const diagram = `<svg viewBox="0 0 640 300" width="100%" height="100%" aria-hidden="true" focusable="false">
  <defs><clipPath id="solar-shade-roof"><rect x="90" y="58" width="460" height="156" rx="12"/></clipPath></defs>
  <rect width="640" height="300" rx="14" fill="#101f35"/>
  <rect x="90" y="58" width="460" height="156" rx="12" fill="#90adca" stroke="#bed6ea" stroke-width="3"/>
  <path d="M104 79H536M104 107H536M104 135H536M104 163H536M104 191H536M147 63V208M204 63V208M261 63V208M318 63V208M375 63V208M432 63V208M489 63V208" fill="none" stroke="#6e90b1" stroke-opacity=".57"/>
  <polygon data-solar-shadow fill="#1a2d44" opacity=".56" clip-path="url(#solar-shade-roof)"/>
  ${siteMarkers}
  <path data-solar-dc fill="none" stroke="#ffd27a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path data-solar-ac d="M350 245H480L473 239M480 245L473 251" fill="none" stroke="#73e7f1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <g data-solar-board data-action="angle" data-value="20" cursor="pointer">
    <rect x="-60" y="-34" width="120" height="68" rx="6" fill="#143454" stroke="#d7edff" stroke-width="2"/>
    ${Array.from({length: 9}, (_, index) => `<rect data-solar-cell="${index}" x="${-55 + index % 3 * 37}" y="${-29 + Math.floor(index / 3) * 20}" width="35" height="18" rx="1" fill="#347bae"/>`).join('')}
  </g>
  <rect x="126" y="105" width="46" height="49" rx="5" fill="#a25f48" stroke="#783c2c" stroke-width="2"/>
  <path d="M124 106H174V116H124Z" fill="#c88367"/>
  <text x="149" y="142" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">煙囪</text>
  <rect x="272" y="222" width="78" height="47" rx="8" fill="#233d5b" stroke="#89b6d4" stroke-width="2"/>
  <text x="311" y="250" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">逆變器</text>
  <text x="228" y="262" text-anchor="middle" fill="#ffd27a" font-size="15" font-weight="700">DC</text>
  <text x="420" y="264" text-anchor="middle" fill="#73e7f1" font-size="15" font-weight="700">AC</text>
  <path d="M485 240L515 217L545 240H539V271H491V240Z" fill="#436583" stroke="#91b9d7" stroke-width="2"/>
  <rect data-solar-house x="505" y="242" width="20" height="16" rx="3" fill="#ffe184"/>
  <circle data-solar-sun data-action="period" data-value="pm" cx="107" cy="31" r="17" fill="#ffd078" cursor="pointer"/>
  <text x="320" y="35" text-anchor="middle" fill="#d7ebfb" font-size="18" font-weight="700" data-solar-art-period>上午</text>
</svg>`;

const markup = `<p>將面板拖到 A 或 B。點模型上嘅面板可以換傾角，點太陽可以切換時段。下列按鈕亦做到相同操作。</p>
  <div class="mini-game-actions" role="group" aria-label="面板位置">
    <button type="button" data-action="site" data-value="shade" aria-pressed="true">A · 近煙囪</button>
    <button type="button" data-action="site" data-value="clear" aria-pressed="false">B · 屋頂空位</button>
  </div>
  <div class="mini-game-actions" role="group" aria-label="面板傾角">
    <button type="button" data-action="angle" data-value="0" aria-pressed="true">傾角 0°</button>
    <button type="button" data-action="angle" data-value="20" aria-pressed="false">傾角 20°</button>
    <button type="button" data-action="angle" data-value="40" aria-pressed="false">傾角 40°</button>
  </div>
  <div class="mini-game-actions" role="group" aria-label="日照時段及測試">
    <button type="button" data-action="period" data-value="am" aria-pressed="true">上午</button>
    <button type="button" data-action="period" data-value="pm" aria-pressed="false">下午</button>
    <button type="button" data-action="trace">追蹤供電</button>
    <button type="button" data-action="check">檢查兩個時段</button>
  </div>
  <p data-solar-route>太陽能板　直流 DC → 逆變器　交流 AC → 屋企</p>
  <p class="mini-game-status" role="status" aria-atomic="true" data-solar-status></p>
  <p class="mini-game-source">指數以無遮蔭、正對陽光為 100，只計直射光。呢個示意值會隨位置同傾角變動。 <a href="https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics" target="_blank" rel="noopener noreferrer">美國能源部光伏系統基礎</a></p>`;

export const solarShadeGame = {
  id: 'solar-shade-game',
  step: 4,
  title: '太陽能板遮蔭挑戰',
  intro: '幫屋頂揀位置同傾角，令上午同下午嘅輸出指數都達到 60。',
  markup,
  diagram,
  initialState: () => ({site: 'shade', angle: 0, period: 'am', feedback: '', trace: 0}),
  reduce(state, action) {
    switch (action.type) {
      case 'site':
        return Object.hasOwn(solarModel.sites, action.value) && action.value !== state.site
          ? {...state, site: action.value, feedback: ''} : state;
      case 'angle': {
        const angle = Number(action.value);
        return solarModel.angles.includes(angle) && angle !== state.angle
          ? {...state, angle, feedback: ''} : state;
      }
      case 'period':
        return Object.hasOwn(solarModel.periods, action.value) && action.value !== state.period
          ? {...state, period: action.value, feedback: ''} : state;
      case 'check':
        return {...state, feedback: 'check'};
      case 'trace':
        return {...state, feedback: 'trace', trace: state.trace + 1};
      default:
        return state;
    }
  },
  render(root, state) {
    const {site, angle, period} = state;
    const {shade, shadedCells, output} = panelOutput(site, angle, period);
    const periodLabel = solarModel.periods[period].label;
    const [x, y] = roofPoint(solarModel.sites[site].x, solarModel.sites[site].z);
    for (const button of root.querySelectorAll('button[aria-pressed][data-action]')) {
      button.setAttribute('aria-pressed', String(button.dataset.value === String(state[button.dataset.action])));
    }
    root.querySelector('[data-solar-shadow]').setAttribute('points', roofShadow(period).map(point => roofPoint(...point).join(',')).join(' '));
    const board = root.querySelector('[data-solar-board]');
    board.setAttribute('transform', `translate(${x} ${y}) scale(1 ${Math.cos(toRadians(angle))})`);
    board.setAttribute('data-value', String(solarModel.angles[(solarModel.angles.indexOf(angle) + 1) % solarModel.angles.length]));
    shade.forEach((covered, index) => root.querySelector(`[data-solar-cell="${index}"]`).setAttribute('fill', covered ? '#233a5c' : '#3b81b6'));
    root.querySelector('[data-solar-dc]').setAttribute('d', `M${x} ${y + 30}V245H268L261 239M268 245L261 251`);
    const sun = root.querySelector('[data-solar-sun]');
    sun.setAttribute('cx', period === 'am' ? '107' : '534');
    sun.setAttribute('data-value', period === 'am' ? 'pm' : 'am');
    root.querySelector('[data-solar-art-period]').textContent = periodLabel;
    root.querySelector('[data-solar-house]').setAttribute('opacity', String(0.18 + output / 122));
    root.querySelector('[data-solar-route]').textContent = output
      ? `輸出指數 ${output} · 太陽能板（直流 DC）→ 逆變器 → 屋企（交流 AC）`
      : '輸出指數 0 · 太陽能板暫無示意輸出';
    const current = `${solarModel.sites[site].label}，傾角 ${angle}°。${periodLabel}：${shadedCells} / 9 個位置被遮，輸出指數 ${output} / 100。`;
    const status = root.querySelector('[data-solar-status]');
    if (state.feedback === 'check') {
      const morning = panelOutput(site, angle, 'am');
      const afternoon = panelOutput(site, angle, 'pm');
      const affectedByShade = [morning, afternoon].some(reading => reading.output < solarModel.target && reading.shadedCells);
      const result = morning.output >= solarModel.target && afternoon.output >= solarModel.target
        ? '挑戰完成！兩個時段嘅指數都達標。'
        : affectedByShade ? '試將面板移離煙囪，再比較兩個時段。' : '試再調整傾角，讓面板更正對陽光。';
      status.textContent = `${current} 上午 ${morning.output} / 100，下午 ${afternoon.output} / 100。${result}`;
    } else if (state.feedback === 'trace') {
      status.textContent = `${current} 追蹤路徑：面板輸出直流電，逆變器轉做交流電，再送往屋企。`;
    } else {
      status.textContent = current;
    }
    root.dataset.solarOutput = String(output);
    root.dataset.solarShaded = String(shadedCells);
  },
  loadScene: () => import('./solar-shade-scene.mjs')
};
