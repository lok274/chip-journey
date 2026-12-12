const layouts = {
  education: {
    step: 2,
    title: '課室視線挑戰', linkLabel: '課室視線',
    intro: '用活動白板同小組枱布置課室。要照顧前後排睇板嘅視線，亦要留出轉組路線。',
    checkLabel: '睇課堂模擬',
    lesson: '試由學生嗰邊望返白板，再睇由座位行去活動區，要唔要經過被枱阻住嘅位置。',
    objects: {a: ['活動白板', 'board'], b: ['小組枱', 'group-table']},
    slots: {'1': ['前方中央', 0, -1.85], '2': ['右側活動區', 2.75, 0.0], '3': ['中央走道', 0, 0.18]},
    metrics: [
      ['看清白板嘅座位', ['4 / 4', '2 / 4', '2 / 4'], ['1'], '有兩個座位望板時被側面座位遮到。試將白板移到前方中央。'],
      ['轉組路線', ['折返前排', '通暢', '被小組枱擋住'], ['2'], '轉組路線經過中央走道，試將小組枱放到側邊活動區。']
    ],
    pass: '前後排四個座位都睇到白板，亦可以沿走道去小組區。你試咗由學生角度檢查布置。',
    origins: [[-1.38, 1.1, .42], [1.42, 1.48]],
    fixtures: [['school-desks', -1.38, -.48], ['school-desks', 1.42, -.48], ['school-desks', -1.38, .94], ['school-desks', 1.42, .94], ['bookcase', -3, -1.75]],
    theme: [0x263f57, 0x88a9bd], staticLabel: '課室'
  },
  'food-service': {
    step: 4,
    title: '咖啡店交付動線挑戰', linkLabel: '咖啡店交付',
    intro: '擺好落單枱同取餐枱，讓入店客人先落單，取餐客人亦有一條清楚嘅離開路線。',
    checkLabel: '模擬落單同取餐',
    lesson: '同時跟住兩條路線睇：一位客人入店落單，另一位客人拎完餐離開。',
    objects: {a: ['取餐枱', 'coffee-pickup'], b: ['落單枱', 'register']},
    slots: {'1': ['右邊出口旁', 2.55, 1], '2': ['左邊入口旁', -2.35, 0.6], '3': ['正中等候區', 0.0, -0.2]},
    metrics: [
      ['取餐後離開', ['沿出口短路線', '逆住入店人流', '經過等候隊伍'], ['1'], '取餐後嘅路線會經過等候隊伍。將取餐枱移近右邊出口，再睇兩班客人點行。'],
      ['入店落單', ['先到取餐邊', '入口即見', '入內先發現'], ['2'], '新客人行入等候區先見到落單枱。試移到左邊入口旁。']
    ],
    pass: '新客人喺入口落單，取餐客人沿另一邊離開。兩條示意路線各有清楚嘅起點同終點。',
    origins: [[2.55, -1.95], [-3.35, 1.78]],
    fixtures: [['cafe-bar', 0.0, -1.85], ['stools', -2.7, -1.5], ['door', 3.55, 1.56], ['door', -3.55, 1.56]],
    theme: [0x4c3b35, 0xd8b190], staticLabel: '咖啡店'
  },
  healthcare: {
    step: 1,
    title: '診所接待路線挑戰', linkLabel: '診所接待',
    intro: '為兩位第一次到訪嘅訪客布置登記同方向提示。目標係由入口搵到接待，再喺分叉位識得點行。',
    checkLabel: '跟住訪客路線行',
    lesson: '睇清楚訪客一路行一路要作嘅下一個決定。呢關只模擬登記同認路。',
    objects: {a: ['接待枱', 'reception'], b: ['方向牌', 'signpost']},
    slots: {'1': ['入口視線內', -1.65, 0.65], '2': ['走廊分叉位', 0.7, -0.5], '3': ['走廊盡頭', 2.65, -1.6]},
    metrics: [
      ['入口找到接待', ['可即時找到', '轉彎先見到', '行到盡頭先見到'], ['1'], '訪客要先探索走廊先見到接待枱。試將接待枱移到入口見到嘅位置。'],
      ['分叉位找到方向', ['未到分叉位', '分叉位有提示', '過咗分叉先見到'], ['2'], '訪客行到分叉先要揀方向。試將方向牌放喺作決定嗰個位置。']
    ],
    pass: '訪客入門見到接待，行到分叉先根據方向牌揀路。兩個提示各自出現喺需要使用嘅位置。',
    source: ['NHS 認路與指示系統', 'https://www.england.nhs.uk/publication/wayfinding-effective-wayfinding-and-signing-systems-guidance-for-healthcare-facilities/'],
    origins: [[-3.18, 1.7], [-1.7, 0.6]],
    fixtures: [['clinic-room', 0.6, -2.02], ['clinic-room', 2.75, -1.96], ['stools', 2.45, 1.26], ['divider', -0.9, -1.0]],
    theme: [0x304b57, 0x76b5a3], staticLabel: '接待大堂'
  },
  'medical-devices': {
    step: 1,
    title: '器材原型介面挑戰', linkLabel: '器材原型介面',
    intro: '檢查一個空白示範器材嘅介面原型。從坐低嘅模型使用者角度，安排睇得清嘅顯示幕同伸手可及嘅確認掣。',
    checkLabel: '模擬睇字同撳掣',
    lesson: '比較視線同伸手嗰兩條線。呢個係介面擺位模型，屏幕只顯示示範符號。',
    objects: {a: ['顯示幕', 'screen'], b: ['確認掣板', 'keypad']},
    slots: {'1': ['正面高支架', -0.75, -0.76, 0.86], '2': ['手邊枱沿', 1.20, 0.86, 0.51], '3': ['外側低層架', 2.9, -1.12, 0.12]},
    metrics: [
      ['坐姿視線', ['符號清楚可見', '視線過低', '被枱沿遮住'], ['1'], '示範符號太低，坐低時被工作枱附近嘅物件遮住。試將顯示幕掛到正面高支架。'],
      ['伸手範圍', ['位置太高', '座位可及', '要離開座位先及到'], ['2'], '坐低嘅模型使用者伸手唔到確認掣。試用靠近手嘅枱沿。']
    ],
    pass: '模型使用者坐喺原位，就可以睇到符號同掂到確認掣。兩條線代表兩個各自需要測試嘅使用動作。',
    source: ['FDA 人因與器材介面', 'https://www.fda.gov/medical-devices/human-factors-and-medical-devices/human-factors-considerations'],
    origins: [[-0.56, 1.56, 0.82], [0.16, 1.52, 0.48]],
    fixtures: [['bench', 0, -0.2], ['stools', -0.56, 1.80], ['bookcase', 3.43, -1.55]],
    theme: [0x30394e, 0xa4a6dc], staticLabel: '原型工作台'
  },
  property: {
    step: 3,
    title: '單位日照同通行挑戰', linkLabel: '單位日照',
    intro: '喺模型單位安排工作枱同高身儲物架。試畀工作區用到窗邊光，同時保留由門口行入室內嘅路。',
    checkLabel: '檢查窗光同動線',
    lesson: '黃色線係呢個固定日照情境嘅光路，青色線係由門口出發嘅行路線；試比較擺法改咗邊一條。',
    objects: {a: ['工作枱', 'work-desk'], b: ['高儲物架', 'tall-shelf']},
    slots: {'1': ['窗前工作區', -1.55, -1.45], '2': ['後方牆邊', 2.7, -1.4], '3': ['門口通道', 0.75, 0.85]},
    metrics: [
      ['工作區窗光', ['可用到窗光', '位於較暗位置', '離開窗邊'], ['1'], '呢個固定日照情境之下，工作枱用唔到窗光。試放喺模型嘅窗前工作區。'],
      ['門口通行', ['高架遮住窗光', '光線同通道保留', '入口路線被架阻住'], ['2'], '高儲物架放喺前方會影響光線或者通行。試將佢靠後方牆邊擺。']
    ],
    pass: '工作區用到窗光，高身架留喺後牆，門口路線保持通暢。兩項條件都喺同一個擺法成立。',
    origins: [[-1.62, -2.48, 1.12], [0.65, 2.35]],
    fixtures: [['window', -1.46, -2.27], ['door', 0.8, 2.05], ['sofa', 2.72, 0.61]],
    theme: [0x524335, 0xe5bb83], staticLabel: '模型單位'
  },
  retail: {
    step: 3,
    title: '零售陳列同視線挑戰', linkLabel: '零售陳列',
    intro: '布置主打貨架同附加商品架。要畀入店嘅顧客望到主打貨，同時整條去付款台嘅路行得通。',
    checkLabel: '走一次顧客路線',
    lesson: '先企喺門口睇嘢擺成點，再模擬由主打陳列位行去付款台；模型有一條固定通道。',
    objects: {a: ['主打展示架', 'showcase'], b: ['矮商品架', 'low-rack']},
    slots: {'1': ['入門正對背景位', 0.15, -1.74], '2': ['付款區側面', 2.76, -0.33], '3': ['正中通道', 0.22, 0.2]},
    metrics: [
      ['入口望到主打陳列', ['正對入口', '側面被貨架遮住', '太近入口擋住主路'], ['1'], '主打展示架影響第一眼視線。試移去正對入口嘅背景位。'],
      ['前往付款', ['轉彎位置被架佔用', '通道保留', '正中通道受阻'], ['2'], '矮商品架阻住顧客行去付款。試移到付款區側面，留返中線位置。']
    ],
    pass: '顧客入店見到主打貨，沿中線行去付款。側面商品仲可以見到，亦保留咗通道。',
    origins: [[0, 2.25, 0.35], [0.3, 1.3]],
    fixtures: [['shop-shelf', -2.72, -1.37], ['shop-shelf', -2.73, 0.49], ['register', 2.92, -1.85]],
    theme: [0x423657, 0xe79cbf], staticLabel: '小店'
  },
  sports: {
    step: 1,
    title: '運動場地集合動線挑戰', linkLabel: '運動場地集合',
    intro: '活動開始前分別安排報到牌同借器材站。想新到嘅參加者搵到報到點，借器材嘅隊伍亦留喺場邊。',
    checkLabel: '模擬兩班人到場',
    lesson: '跟住兩組人行一次。模型中場線用於體育活動，報到同借用器材放喺場邊。',
    objects: {a: ['報到牌', 'score-sign'], b: ['借器材站', 'ball-cart']},
    slots: {'1': ['入口側線', -2.75, 0.4], '2': ['右外場邊', 2.75, -0.92], '3': ['場中線', 0, 0.18]},
    metrics: [
      ['入場找到集合位', ['入口清楚見到', '橫過場先見到', '要入場中先見到'], ['1'], '新到嘅參加者要行到場中先睇到指示。將報到牌擺到入口側線。'],
      ['借器材路線', ['同報到隊重疊', '沿場邊行', '進入中線活動區'], ['2'], '借用器材嘅隊伍進入場中。將器材站移到右外場邊，再試模擬。']
    ],
    pass: '入場安排沿側線進行，借器材亦留喺另一邊。活動區中線保留俾用場嘅人。',
    origins: [[-3.3, 1.82], [2.7, 2.12]],
    fixtures: [['bleachers', -2.5, -1.92], ['goals', 0.0, -1.75], ['cones', 2.65, 1.65]],
    theme: [0x215448, 0xb2dfb7], staticLabel: '運動場'
  }
};

export const pieceColors = {a: '#f5c578', b: '#80d8d5'};
export const homePositions = {a: [-3.53, 2.13, 0], b: [-2.19, 2.13, 0]};
const itemIds = ['a', 'b'];

export function getLayoutReadout(config, state) {
  return itemIds.map((id, index) => {
    const slot = state.placements[id];
    const [, values, accepted, problem] = config.metrics[index];
    return {id, slot, label: config.metrics[index][0], value: slot ? values[Number(slot) - 1] : '未布置', ok: accepted.includes(slot), problem};
  });
}

function initialState() {
  return {selected: null, placements: {a: null, b: null}, checked: false, run: 0};
}

function reduceLayout(config, state, {type, value}) {
  if (type === 'item' && itemIds.includes(value)) return {...state, selected: value};
  if (type === 'check') return {...state, checked: true, run: state.run + 1};
  if (type !== 'slot' || !state.selected || !Object.hasOwn(config.slots, value)) return state;
  const item = state.selected;
  const other = item === 'a' ? 'b' : 'a';
  const placements = {...state.placements, [item]: value};
  if (state.placements[other] === value) placements[other] = state.placements[item];
  return {...state, selected: null, placements, checked: false};
}

const svgPoint = ([x, z]) => [181 + x * 36.5, 103 + z * 32];
const line = (from, to) => 'M' + svgPoint(from).join(' ') + 'L' + svgPoint(to).join(' ');

function diagramFor(config) {
  const slotArt = Object.entries(config.slots).map(([id, slot]) =>
    '<g data-action="slot" data-value="' + id + '" transform="translate(' + svgPoint(slot.slice(1)).join(' ') + ')">' +
    '<rect x="-24" y="-17" width="48" height="34" rx="6" fill="#28445e" stroke="#80a8c6" stroke-width="2" />' +
    '<text text-anchor="middle" y="5" fill="#f8fbff" font-weight="700" pointer-events="none">' + id + '</text></g>'
  ).join('');
  const fixtures = config.fixtures.map(([kind, x, z]) => {
    const [cx, cy] = svgPoint([x, z]);
    return '<rect x="' + (cx - 12) + '" y="' + (cy - 8) + '" width="24" height="16" rx="' + (kind === 'stools' ? 6 : 2) + '" fill="#688096" opacity=".75" />';
  }).join('');
  const tokens = itemIds.map((id, i) =>
    '<g data-layout-token="' + id + '" data-action="item" data-value="' + id + '" transform="translate(' + svgPoint(homePositions[id]).join(' ') + ')">' +
    '<rect x="-16" y="-13" width="32" height="26" rx="5" fill="' + pieceColors[id] + '" stroke="#1b344b" stroke-width="2" />' +
    '<text text-anchor="middle" y="5" fill="#183046" font-weight="900" pointer-events="none">' + (i === 0 ? '甲' : '乙') + '</text></g>'
  ).join('');
  return '<svg viewBox="0 0 360 202" width="360" height="202" aria-hidden="true"><rect width="360" height="202" fill="#16293c" />' +
    '<rect x="24" y="17" width="312" height="166" rx="12" fill="#233d52" stroke="#587689" />' +
    '<text x="12" y="16" fill="#b8d3e3" font-size="11">' + config.staticLabel + '</text>' + fixtures +
    '<g fill="none" stroke-width="3"><path data-layout-route="a" /><path data-layout-route="b" /></g>' +
    '<g fill="#f5a080"><circle r="4" data-layout-stop="a" /><circle r="4" data-layout-stop="b" /></g>' + slotArt + tokens + '</svg>';
}

function markupFor(config) {
  const pieces = itemIds.map((id, index) => '<button type="button" data-action="item" data-value="' + id + '" aria-pressed="false">' +
    (index === 0 ? '甲 · ' : '乙 · ') + config.objects[id][0] + '</button>').join('');
  const locations = Object.entries(config.slots).map(([id, [name]]) =>
    '<button type="button" data-action="slot" data-value="' + id + '">' + id + ' · ' + name + '</button>').join('');
  const metrics = config.metrics.map(([name], index) => '<div><dt>' + name + '</dt><dd data-layout-value="' + itemIds[index] + '"></dd></div>').join('');
  const source = config.source ? '<p class="mini-game-source"><a href="' + config.source[1] + '" target="_blank" rel="noopener noreferrer">延伸閱讀 · ' + config.source[0] + '</a></p>' : '';
  return '<p>點模型上嘅甲或乙，再點 1、2、3 揀位置。亦可以用下方按鈕。</p>' +
    '<fieldset><legend>揀要移動嘅物件</legend><div class="mini-game-actions">' + pieces + '</div></fieldset>' +
    '<fieldset><legend>放到邊個位置</legend><div class="mini-game-actions">' + locations + '</div></fieldset>' +
    '<div class="mini-game-actions"><button type="button" class="mini-game-primary" data-action="check">' + config.checkLabel + '</button></div>' +
    '<div class="mini-game-results"><dl>' + metrics + '</dl></div><p class="mini-game-status" role="status" aria-atomic="true" data-layout-feedback></p>' + source;
}

function renderLayout(config, root, state) {
  const readings = getLayoutReadout(config, state);
  const ready = readings.every(({slot}) => slot);
  const passed = readings.every(({ok}) => ok);
  const result = !state.checked ? 'ready' : !ready ? 'incomplete' : passed ? 'pass' : 'fail';
  root.dataset.layoutResult = result;
  root.dataset.layoutSelected = state.selected || '';
  const buttons = root.querySelectorAll('button[data-action="item"]');
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.value === state.selected));
  for (const [index, {id, slot, value, ok}] of readings.entries()) {
    root.querySelector('[data-layout-value="' + id + '"]').textContent = value;
    const token = root.querySelector('[data-layout-token="' + id + '"]');
    const position = slot ? config.slots[slot].slice(1) : homePositions[id];
    // Keep the slot number visible just above its piece in the floorplan.
    const screen = svgPoint(position);
    if (slot) screen[1] += 26;
    token.setAttribute('transform', 'translate(' + screen.join(' ') + ')');
    token.querySelector('rect').setAttribute('stroke', state.selected === id ? '#fff0b0' : '#1b344b');
    const origin = config.origins[index];
    const end = ok ? position : origin.slice(0, 2).map((coordinate, axis) => coordinate + (position[axis] - coordinate) * .65);
    const route = root.querySelector('[data-layout-route="' + id + '"]');
    route.setAttribute('d', slot ? line(origin, end) : '');
    route.setAttribute('stroke', ok ? (config === layouts.property && id === 'a' ? '#ffd98f' : '#82dfca') : '#f5a080');
    route.setAttribute('stroke-dasharray', ok ? 'none' : '5 4');
    const stop = root.querySelector('[data-layout-stop="' + id + '"]');
    const [cx, cy] = svgPoint(end);
    stop.setAttribute('visibility', slot && !ok ? 'visible' : 'hidden');
    stop.setAttribute('cx', cx);
    stop.setAttribute('cy', cy);
  }
  const status = root.querySelector('[data-layout-feedback]');
  const failure = readings.find(({ok}) => !ok);
  const message = result === 'pass' ? '挑戰完成。' + config.pass
    : result === 'fail' ? failure.problem
    : result === 'incomplete' ? '先放好甲同乙兩件物件，再做檢查。'
    : state.selected ? '已揀' + config.objects[state.selected][0] + '。請點一個位置。' : config.lesson;
  if (status.textContent !== message) status.textContent = message;
}

export function getLayoutGame(industry) {
  if (!Object.hasOwn(layouts, industry)) return undefined;
  const config = layouts[industry];
  return {
    id: industry + '-layout-game',
    step: config.step,
    title: config.title,
    linkLabel: config.linkLabel,
    intro: config.intro,
    diagram: diagramFor(config),
    markup: markupFor(config),
    initialState,
    reduce: (state, action) => reduceLayout(config, state, action),
    render: (root, state) => renderLayout(config, root, state),
    loadScene: async () => {
      const {createScene} = await import('./industry-layout-scene.mjs');
      return {createScene: (canvas, options) => createScene(canvas, options, config)};
    }
  };
}
