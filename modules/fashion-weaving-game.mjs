export const warpThreads = 8;
export const weaveRows = 4;

const groups = {odd: '奇數組', even: '偶數組'};
const threadColor = '#7fddd3';
const errorColor = '#f2a58a';
const source = 'https://www.vam.ac.uk/blog/museum-life/letsmakewednesdays-creative-with-textiles-and-weaving';

export function raisedThread(group, index) {
  return group === (index % 2 === 0 ? 'odd' : 'even');
}

export function repeatedRow(rows, index = rows.length - 1) {
  return index > 0 && rows[index] === rows[index - 1];
}

export function shuttleSide(rowCount) {
  return rowCount % 2 === 0 ? -1 : 1;
}

function initialState() {
  return {group: null, rows: [], notice: ''};
}

function reduce(state, action) {
  const {group, rows} = state;
  switch (action.type) {
    case 'group':
      return Object.hasOwn(groups, action.value) ? {...state, group: action.value, notice: ''} : state;
    case 'weave':
      if (repeatedRow(rows) || rows.length === weaveRows) return state;
      if (!group) return {...state, notice: '先提起一組經紗，讓梭仔穿過中間嘅空位。'};
      return {...state, rows: [...rows, group], notice: 'woven'};
    case 'undo':
      if (!rows.length) return state;
      return {...state, rows: rows.slice(0, -1), notice: 'undone'};
    default:
      return state;
  }
}

const groupButtons = Object.entries(groups).map(([id, name]) => `
  <button type="button" data-action="group" data-value="${id}" aria-pressed="false">提起${name}</button>`).join('');

const markup = `
  <p>點模型前方嘅掣，提起一半直向嘅經紗。再點梭仔，將橫向嘅緯紗穿過兩層之間。</p>
  <div class="mini-game-actions" role="group" aria-label="揀要提起嘅經紗">${groupButtons}</div>
  <div class="mini-game-actions">
    <button type="button" class="mini-game-primary" data-action="weave">穿梭仔</button>
    <button type="button" data-action="undo" disabled>拆返上一行</button>
  </div>
  <div class="mini-game-results">
    <p>交替提起兩組經紗，織出四行平紋。</p>
    <p data-weaving-progress></p>
    <p data-weaving-pattern></p>
  </div>
  <p class="mini-game-status" role="status" aria-atomic="true" data-weaving-feedback></p>
  <p class="mini-game-source">平紋靠下一行將上下交錯嘅位置調轉，令相鄰兩行互相扣住。 <a href="${source}" target="_blank" rel="noopener noreferrer">延伸閱讀：V&amp;A 織布活動</a></p>`;

const viewWidth = 408;
const viewHeight = 218;
const tileWidth = 21;
const startX = 129;
const leftShuttle = 92;
const rightShuttle = 316;
const weftArt = Array.from({length: weaveRows}, (_, row) => `
  <g data-weaving-art-row="${row}" visibility="hidden">
    <path d="M111 ${117 - 19 * row}H297" fill="none" stroke="${threadColor}" stroke-width="8" stroke-linecap="round"/>
    ${Array.from({length: warpThreads}, (_, index) => `
      <path data-weaving-art-crossing="${index}" d="M${startX + tileWidth * index} ${110 - 19 * row}v14" stroke="#fff0c9" stroke-width="7" stroke-linecap="round"/>`).join('')}
  </g>`).join('');

const diagram = `
<svg viewBox="0 0 ${viewWidth} ${viewHeight}" width="${viewWidth}" height="${viewHeight}" aria-hidden="true">
  <rect width="${viewWidth}" height="${viewHeight}" fill="#162942"/>
  <rect x="53" y="18" width="302" height="168" rx="13" fill="#223950" stroke="#76869a" stroke-width="2"/>
  <rect x="95" y="32" width="218" height="123" rx="8" fill="#273247" stroke="#9e8461" stroke-width="7"/>
  <path d="M105 34h198M105 151h198" fill="none" stroke="#cfaa71" stroke-width="10" stroke-linecap="round"/>
  ${Array.from({length: warpThreads}, (_, index) => `
    <path data-weaving-art-warp="${index}" d="M${startX + tileWidth * index} 39v108" fill="none" stroke="#c2aa80" stroke-width="4"/>`).join('')}
  ${weftArt}
  <g data-action="weave" data-weaving-art-shuttle cursor="pointer">
    <rect x="-27" y="-14" width="54" height="28" fill="transparent"/>
    <path d="M-24 0l13-9h22l13 9-13 9h-22Z" fill="#73d4cc" stroke="#bcfbf0" stroke-width="1.7"/>
    <rect x="-9" y="-3.2" width="18" height="6.4" rx="2.2" fill="#223950" pointer-events="none"/>
  </g>
  <g data-action="group" data-value="odd" transform="translate(149 177)" cursor="pointer">
    <rect data-weaving-art-control="odd" x="-41" y="-14" width="82" height="28" rx="8" fill="#314863" stroke="#dfc68e"/>
    <text x="0" y="4" text-anchor="middle" fill="#fff0c9" font-size="13" font-weight="700" pointer-events="none">奇數組</text>
  </g>
  <g data-action="group" data-value="even" transform="translate(259 177)" cursor="pointer">
    <rect data-weaving-art-control="even" x="-41" y="-14" width="82" height="28" rx="8" fill="#314863" stroke="#dfc68e"/>
    <text x="0" y="4" text-anchor="middle" fill="#fff0c9" font-size="13" font-weight="700" pointer-events="none">偶數組</text>
  </g>
  <text x="204" y="207" text-anchor="middle" fill="#d3e2f2" font-size="12" data-weaving-art-caption></text>
</svg>`;

function feedback(state, result) {
  const {rows, group, notice} = state;
  const last = rows.at(-1);
  if (result === 'error') return `第 ${rows.length} 行同上一行都提起${groups[last]}，交錯位置重複咗。拆返上一行，再改提另一組經紗。`;
  if (result === 'pass') return '挑戰完成。四行都將上一行嘅上下位置調轉，織成咗平紋。';
  if (notice === 'undone') return '已拆返上一行。先睇上一行嘅經紗組別，再揀另一組穿過緯紗。';
  if (notice === 'woven') return `第 ${rows.length} 行已織好。下一行要改提另一組經紗，令交錯位置調轉。`;
  if (notice) return notice;
  if (group) return `已提起${groups[group]}。點梭仔，將緯紗穿過兩層經紗中間。`;
  return '先揀一組經紗提起。睇清楚空位形成喺邊，再令梭仔穿過。';
}

function render(root, state) {
  const {group, rows} = state;
  const result = repeatedRow(rows) ? 'error' : rows.length === weaveRows ? 'pass' : rows.length ? 'weaving' : 'ready';
  root.dataset.weavingResult = result;
  root.dataset.weavingCount = String(rows.length);
  root.dataset.weavingGroup = group || 'none';
  for (const button of root.querySelectorAll('button[data-action="group"]')) {
    button.setAttribute('aria-pressed', String(button.dataset.value === group));
  }
  root.querySelector('button[data-action="undo"]').disabled = rows.length === 0;
  root.querySelector('[data-weaving-progress]').textContent = `已織 ${rows.length} / ${weaveRows} 行`;
  root.querySelector('[data-weaving-pattern]').textContent = rows.length
    ? rows.map((value, index) => `第 ${index + 1} 行：${groups[value]}${repeatedRow(rows, index) ? '（重複）' : ''}`).join(' · ')
    : '準備好第一行。';
  const status = root.querySelector('[data-weaving-feedback]');
  const message = feedback(state, result);
  if (status.textContent !== message) status.textContent = message;

  for (const row of root.querySelectorAll('[data-weaving-art-row]')) {
    const index = Number(row.dataset.weavingArtRow);
    const value = rows[index];
    row.setAttribute('visibility', value ? 'visible' : 'hidden');
    if (value) {
      row.firstElementChild.setAttribute('stroke', repeatedRow(rows, index) ? errorColor : threadColor);
      for (const crossing of row.querySelectorAll('[data-weaving-art-crossing]')) {
        crossing.setAttribute('visibility', raisedThread(value, Number(crossing.dataset.weavingArtCrossing)) ? 'visible' : 'hidden');
      }
    }
  }
  for (const warp of root.querySelectorAll('[data-weaving-art-warp]')) {
    const raised = raisedThread(group, Number(warp.dataset.weavingArtWarp));
    warp.setAttribute('stroke', raised ? '#fff0c9' : '#c2aa80');
  }
  for (const control of root.querySelectorAll('[data-weaving-art-control]')) {
    control.setAttribute('fill', control.dataset.weavingArtControl === group ? '#6d4d27' : '#314863');
  }
  const side = shuttleSide(rows.length);
  root.querySelector('[data-weaving-art-shuttle]').setAttribute('transform', `translate(${side < 0 ? leftShuttle : rightShuttle} 63)`);
  root.querySelector('[data-weaving-art-caption]').textContent = group ? `${groups[group]}已提起` : '揀一組經紗';
}

export const fashionWeavingGame = {
  id: 'fashion-weaving-game',
  step: 2,
  title: '平紋織布挑戰',
  intro: '操控小織機，輪流提起兩組經紗，用梭仔將緯紗穿入去。',
  markup,
  diagram,
  initialState,
  reduce,
  render,
  loadScene: () => import('./fashion-weaving-scene.mjs')
};
