export const frameAspect = 1.5;
export const cameraAim = [-.62, 1.26, 0];
export const cameraPositions = {
  front: { label: 'A · 正面', point: [-.65, 1.26, 4.8] },
  side: { label: 'B · 側面', point: [2.65, 1.26, 4.8] }
};
export const lenses = {
  wide: { label: '廣角', fov: 50 },
  standard: { label: '標準', fov: 35 },
  tight: { label: '窄角', fov: 21 }
};
export const interviewSet = {
  actor: { x: -.70, z: 0, width: .90, bottom: .54, top: 2.10 },
  sign: { x: 1.62, z: -.53, width: 1.14, bottom: 1.02, top: 1.60 },
  panel: { x: -.70, z: 2.1, width: 1.12, bottom: .02, top: 2.32 }
};

function project([x, y, z], [eyeX, eyeY, eyeZ], fov) {
  const distance = Math.hypot(cameraAim[0] - eyeX, cameraAim[2] - eyeZ);
  const forwardX = (cameraAim[0] - eyeX) / distance;
  const forwardZ = (cameraAim[2] - eyeZ) / distance;
  const depth = (x - eyeX) * forwardX + (z - eyeZ) * forwardZ;
  const scale = depth * Math.tan(fov * Math.PI / 360);
  return [(forwardX * (z - eyeZ) - forwardZ * (x - eyeX)) / (scale * frameAspect), (y - eyeY) / scale];
}

export function frameBounds(object, position, lens) {
  const {x, z, width, bottom, top} = interviewSet[object];
  const corners = [];
  for (const edge of [x - width / 2, x + width / 2]) {
    for (const y of [bottom, top]) corners.push(project([edge, y, z], cameraPositions[position].point, lenses[lens].fov));
  }
  const xValues = corners.map(([x]) => x);
  const yValues = corners.map(([, y]) => y);
  return {
    left: Math.min(...xValues), right: Math.max(...xValues),
    bottom: Math.min(...yValues), top: Math.max(...yValues)
  };
}

function fullyVisible(bounds) {
  return bounds.left >= -1 && bounds.right <= 1 && bounds.bottom >= -1 && bounds.top <= 1;
}

function isCovered(object, position) {
  const {x, z, bottom, top} = interviewSet[object];
  const panel = interviewSet.panel;
  const [eyeX, eyeY, eyeZ] = cameraPositions[position].point;
  const fraction = (eyeZ - panel.z) / (eyeZ - z);
  const xAtPanel = eyeX + fraction * (x - eyeX);
  const yAtPanel = eyeY + fraction * ((top + bottom) / 2 - eyeY);
  return Math.abs(xAtPanel - panel.x) <= panel.width / 2 && yAtPanel >= panel.bottom && yAtPanel <= panel.top;
}

export function evaluateFraming(position, lens) {
  const actor = isCovered('actor', position) ? 'blocked' : fullyVisible(frameBounds('actor', position, lens)) ? 'visible' : 'cropped';
  const sign = isCovered('sign', position) ? 'blocked' : fullyVisible(frameBounds('sign', position, lens)) ? 'visible' : 'cropped';
  const result = actor === 'blocked' || sign === 'blocked' ? 'blocked'
    : actor !== 'visible' || sign !== 'visible' ? 'cropped' : 'pass';
  return {actor, sign, result};
}

const states = {visible:'完整入鏡', blocked:'被前景遮擋', cropped:'超出畫框'};
const viewOptions = {set: {label:'片場同預覽'}, shot: {label:'放大取景框'}};

function options(values, action) {
  return Object.entries(values).map(([id, {label}]) =>
    `<button type="button" data-action="${action}" data-value="${id}" aria-pressed="false">${label}</button>`
  ).join('');
}

const markup = `
  <p>點片場地上嘅 A 或 B 換機位。點右上取景框可以放大，亦可以用下方按鈕。</p>
  <fieldset>
    <legend>機位</legend>
    <div class="mini-game-actions">${options(cameraPositions,'position')}</div>
  </fieldset>
  <fieldset>
    <legend>鏡頭視角</legend>
    <div class="mini-game-actions">${options(lenses,'lens')}</div>
  </fieldset>
  <div class="mini-game-actions" role="group" aria-label="預覽同試拍">
    ${options(viewOptions,'view')}
    <button type="button" class="mini-game-primary" data-action="check">試拍檢查</button>
  </div>
  <div class="mini-game-results">
    <dl>
      <div><dt>青色人偶</dt><dd data-media-readout="actor">待檢查</dd></div>
      <div><dt>黃色訪問牌</dt><dd data-media-readout="sign">待檢查</dd></div>
    </dl>
  </div>
  <p class="mini-game-status" role="status" aria-atomic="true" data-media-feedback></p>
  <p class="mini-game-source">試拍時留意畫面內嘅主角、背景線索同擋住視線嘅前景物。 <a href="https://www.bfi.org.uk/commercial-partnerships-consultancy/bfi-enterprise-news-highlights/how-shoot-high-quality-smartphone-videos-5-easy-steps" target="_blank" rel="noopener noreferrer">延伸閱讀：BFI 取景同構圖</a></p>`;

const diagram = `
  <svg viewBox="0 0 360 202" width="360" height="202" aria-hidden="true">
    <rect width="360" height="202" fill="#122338"/>
    <g data-media-set-art>
      <path d="M12 27H183L220 187H36Z" fill="#294459" stroke="#5f819c" stroke-width="2"/>
      <path d="M28 73H191M33 123H203M40 169H212M75 29L91 186M122 29L146 186" fill="none" stroke="#47687d"/>
      <path data-media-camera-line fill="none" stroke="#9adbee" stroke-width="2" stroke-dasharray="4 5"/>
      <rect x="92" y="109" width="46" height="15" rx="3" fill="#ad614b" stroke="#f3a67c" stroke-width="2"/>
      <text x="114" y="104" fill="#ffd5b1" font-size="11" text-anchor="middle">擋板</text>
      <circle cx="112" cy="62" r="12" fill="#5ee1ce"/>
      <path d="M103 65h18" stroke="#143943" stroke-width="2"/>
      <rect x="155" y="46" width="30" height="16" rx="2" fill="#f5c761"/>
      <text x="170" y="57" fill="#33281b" font-size="8" text-anchor="middle">訪問牌</text>
      <g data-action="position" data-value="front">
        <circle data-media-pad="front" cx="112" cy="165" r="17" fill="#76553b" stroke="#ffd68c" stroke-width="2"/>
        <text x="112" y="171" fill="#fff5d7" font-weight="700" font-size="16" text-anchor="middle">A</text>
      </g>
      <g data-action="position" data-value="side">
        <circle data-media-pad="side" cx="176" cy="165" r="17" fill="#4f5478" stroke="#bdc7ff" stroke-width="2"/>
        <text x="176" y="171" fill="#eff1ff" font-weight="700" font-size="16" text-anchor="middle">B</text>
      </g>
    </g>
    <svg data-media-preview x="198" y="10" width="154" height="103" viewBox="0 0 240 160" data-action="view" data-value="shot">
      <rect width="240" height="160" fill="#173449"/>
      <path d="M0 119H240V160H0Z" fill="#35586a"/>
      <path d="M0 54H240M0 107H240M80 0V160M160 0V160" stroke="#a9c3d5" opacity=".32"/>
      <g data-media-object="sign">
        <rect width="100" height="100" rx="8" fill="#f5cb6c" stroke="#ffedb3" stroke-width="3"/>
        <text x="50" y="65" fill="#33291e" text-anchor="middle" font-size="29" font-weight="700">訪問區</text>
      </g>
      <g data-media-object="actor">
        <path d="M16 99V58Q24 47 36 45H64Q78 48 84 58V99Z" fill="#37a99e" stroke="#b2f8dc" stroke-width="3"/>
        <ellipse cx="50" cy="29" rx="35" ry="27" fill="#6cdec6" stroke="#b2f8dc" stroke-width="3"/>
        <circle cx="38" cy="26" r="4" fill="#203942"/><circle cx="62" cy="26" r="4" fill="#203942"/>
        <path d="M42 39Q50 47 58 39" fill="none" stroke="#203942" stroke-width="2"/>
      </g>
      <g data-media-object="panel">
        <rect width="100" height="100" fill="#a5604a"/>
        <path d="M0 90H100M21 0V100M79 0V100" stroke="#e4a581" stroke-width="4"/>
      </g>
      <rect x="2" y="2" width="236" height="156" rx="3" fill="none" stroke="#c5e6f7" stroke-width="3"/>
    </svg>
  </svg>`;

function drawDiagram(root, state) {
  const {position, lens, view} = state;
  const expanded = view === 'shot';
  const preview = root.querySelector('[data-media-preview]');
  preview.setAttribute('x', expanded ? '39' : '198');
  preview.setAttribute('y', expanded ? '7' : '10');
  preview.setAttribute('width', expanded ? '282' : '154');
  preview.setAttribute('height', expanded ? '188' : '103');
  preview.dataset.value = expanded ? 'set' : 'shot';
  root.querySelector('[data-media-set-art]').setAttribute('visibility', expanded ? 'hidden' : 'visible');
  root.querySelector('[data-media-camera-line]').setAttribute('d', position === 'front' ? 'M112 165L112 71' : 'M176 165L112 71');
  for (const name of Object.keys(cameraPositions)) {
    root.querySelector(`[data-media-pad="${name}"]`).setAttribute('stroke-width', name === position ? '5' : '2');
  }
  for (const object of Object.keys(interviewSet)) {
    const {left, right, top, bottom} = frameBounds(object, position, lens);
    root.querySelector(`[data-media-object="${object}"]`).setAttribute('transform',
      `translate(${(left + 1) * 120} ${(1 - top) * 80}) scale(${(right - left) * 1.2} ${(top - bottom) * .8})`);
  }
}

function feedback(state) {
  if (!state.checked) return `${cameraPositions[state.position].label}，${lenses[state.lens].label}。比較取景預覽，再試拍檢查。`;
  if (state.checked.result === 'blocked') return '擋板截住咗主角。試移去側面機位，再睇取景框有冇留住訪問牌。';
  if (state.checked.result === 'cropped') return '黃色訪問牌超出畫框。試用較廣嘅視角，將主角同場景線索一齊拍入去。';
  return '挑戰完成！人偶同訪問牌都完整入鏡，畫面亦交代到訪問場景。';
}

export const mediaFramingGame = {
  id:'media-framing-game',
  step:2,
  title:'鏡頭取景挑戰',
  intro:'揀機位同鏡頭視角，將青色人偶同黃色訪問牌一齊拍入畫面，留意前面嘅擋板。',
  markup,
  diagram,
  initialState: () => ({position:'front', lens:'wide', view:'set', checked:null}),
  reduce(state, {type, value}) {
    if (type === 'position' && Object.hasOwn(cameraPositions, value) && value !== state.position) {
      return {...state, position:value, checked:null};
    }
    if (type === 'lens' && Object.hasOwn(lenses, value) && value !== state.lens) {
      return {...state, lens:value, checked:null};
    }
    if (type === 'view' && Object.hasOwn(viewOptions, value) && value !== state.view) return {...state, view:value};
    if (type === 'check') return {...state, checked:evaluateFraming(state.position, state.lens)};
    return state;
  },
  render(root, state) {
    root.dataset.mediaResult = state.checked?.result ?? 'ready';
    root.dataset.mediaView = state.view;
    root.dataset.mediaPosition = state.position;
    root.dataset.mediaLens = state.lens;
    for (const control of root.querySelectorAll('button[data-action][aria-pressed]')) {
      control.setAttribute('aria-pressed', String(state[control.dataset.action] === control.dataset.value));
    }
    for (const name of ['actor','sign']) {
      root.querySelector(`[data-media-readout="${name}"]`).textContent = state.checked ? states[state.checked[name]] : '待檢查';
    }
    const status = root.querySelector('[data-media-feedback]');
    const message = feedback(state);
    if (status.textContent !== message) status.textContent = message;
    drawDiagram(root, state);
  },
  loadScene: () => import('./media-framing-scene.mjs')
};
