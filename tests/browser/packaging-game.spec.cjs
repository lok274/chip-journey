const {test, expect} = require('./local-site.cjs');

test.use({launchOptions: {args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']}});

const entries = [
  ['晶片封裝', 'chip.html#packaging-game', '#packaging-game', '8'],
  ['太陽能板遮蔭', 'solar/index.html#solar-shade-game', '#solar-shade-game', '4'],
  ['電動車電池冷卻', 'ev/index.html#ev-cooling-game', '#ev-cooling-game', '4'],
  ['機械臂避障', 'robotics/index.html#robotics-transfer-game', '#robotics-transfer-game', '3'],
  ['物流裝車', 'logistics/index.html#logistics-loading-game', '#logistics-loading-game', '5'],
  ['橋面支撐', 'construction/index.html#construction-bridge-game', '#construction-bridge-game', '3'],
  ['水務配水', 'water/index.html#water-distribution-game', '#water-distribution-game', '2'],
  ['織布穿梭', 'fashion/index.html#fashion-weaving-game', '#fashion-weaving-game', '2'],
  ['鏡頭取景', 'media/index.html#media-framing-game', '#media-framing-game', '2']
];

function press(game, action, value) {
  const choice = value === undefined ? '' : `[data-value="${value}"]`;
  return game.locator(`button[data-action="${action}"]${choice}`).press('Enter');
}

async function noOverflow(page, width) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
}

async function canvasPoint(canvas, [x, y]) {
  await canvas.scrollIntoViewIfNeeded();
  const bounds = await canvas.boundingBox();
  return {x: bounds.x + x * bounds.width, y: bounds.y + y * bounds.height};
}

test('目錄九個遊戲連結開啟正確工序，3D 資源在開始前保持未載入', async ({page, siteUrl}) => {
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  for (const [label, path, id, step] of entries) {
    requests.length = 0;
    await page.goto(new URL('catalog.html', siteUrl).href);
    const link = page.getByRole('navigation', {name: '3D 小遊戲'}).getByRole('link', {name: label});
    await expect(link).toHaveAttribute('href', path);
    await link.press('Enter');
    const game = page.locator(id);
    await expect(game.getByRole('button', {name: '開始 3D 試玩'})).toBeVisible();
    await expect(page.locator('#step-nav [aria-current="step"]')).toHaveAttribute('data-step', step);
    expect(requests.some(url => /(?:-scene\.mjs|three-r183)/.test(url))).toBe(false);
    await noOverflow(page, 390);
  }
  await page.setViewportSize({width: 320, height: 790});
  await page.goto(new URL('catalog.html', siteUrl).href);
  const links = page.getByRole('navigation', {name: '3D 小遊戲'}).getByRole('link');
  await expect(links).toHaveCount(9);
  expect(await links.last().evaluate(link => link.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
  await noOverflow(page, 320);
});

test('晶片錯位、接錯和漏接各有回饋，修正後可通過', async ({page, siteUrl}) => {
  await page.goto(new URL(entries[0][1], siteUrl).href);
  const game = page.locator(entries[0][2]);
  const launch = game.getByRole('button', {name: '開始 3D 試玩'});
  await launch.press('Enter');
  await expect(game).toHaveAttribute('data-render-mode', '3d');
  const canvas = game.locator('canvas');
  await expect(canvas).toBeVisible();
  const before = await canvas.screenshot();
  await game.getByRole('button', {name: '向右轉'}).press('Enter');
  expect((await canvas.screenshot()).equals(before)).toBe(false);

  const feedback = game.locator('[data-chip-result]');
  await press(game, 'place-die');
  await expect(feedback).toContainText('相反的角');
  await press(game, 'turn-die');
  await press(game, 'place-die');
  await expect(game).toHaveAttribute('data-chip-die', 'seated');

  await press(game, 'wire-from', '0');
  await press(game, 'wire-to', '1');
  await press(game, 'toggle-lid');
  await press(game, 'check');
  await expect(game).toHaveAttribute('data-chip-check', 'failed');
  await expect(feedback).toContainText('A：接錯');
  await expect(feedback).toContainText('B：未接線');

  await game.getByRole('button', {name: '切換至 2D'}).press('Enter');
  await expect(game).toHaveAttribute('data-render-mode', '2d');
  await expect(game).toHaveAttribute('data-chip-wires', '1,none');
  await expect(canvas).toHaveCount(0);
  await press(game, 'toggle-lid');
  await press(game, 'wire-from', '0');
  await press(game, 'wire-to', '0');
  await press(game, 'wire-from', '1');
  await press(game, 'wire-to', '1');
  await press(game, 'toggle-lid');
  await press(game, 'check');
  await expect(feedback).toContainText('封裝完成');
  await expect(page.locator('#progress-text')).toContainText('0 / 10');

  await game.getByRole('button', {name: '收起遊戲'}).press('Enter');
  await expect(launch).toBeFocused();
  await game.getByRole('button', {name: '用 2D 試玩'}).press('Enter');
  await expect(game).toHaveAttribute('data-chip-check', 'passed');
  await game.getByRole('button', {name: '重新開始'}).press('Enter');
  await expect(game).toHaveAttribute('data-chip-wires', 'none,none');
});

test('太陽能改位置及傾角可改善兩個時段，圖中可追蹤供電', async ({page, siteUrl}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto(new URL(entries[1][1], siteUrl).href);
  const game = page.locator(entries[1][2]);
  await game.getByRole('button', {name: '開始 3D 試玩'}).click();
  await expect(game).toHaveAttribute('data-render-mode', '3d');
  const canvas = game.locator('canvas');
  await expect(canvas).toBeVisible();
  await press(game, 'check');
  await expect(game.locator('[data-solar-status]')).toContainText('移離煙囪');
  const before = await canvas.screenshot();
  const shadedSite = await canvasPoint(canvas, [.419, .394]);
  const clearSite = await canvasPoint(canvas, [.646, .489]);
  await page.mouse.move(shadedSite.x, shadedSite.y);
  await page.mouse.down();
  await page.mouse.move(clearSite.x, clearSite.y, {steps: 9});
  await page.mouse.up();
  await expect(game.getByRole('button', {name: /屋頂空位/})).toHaveAttribute('aria-pressed', 'true');
  await page.mouse.click(clearSite.x, clearSite.y - 1);
  await expect(game.getByRole('button', {name: '傾角 20°'})).toHaveAttribute('aria-pressed', 'true');
  const sun = await canvasPoint(canvas, [.264, .107]);
  await page.mouse.click(sun.x, sun.y);
  await expect(game.getByRole('button', {name: '下午'})).toHaveAttribute('aria-pressed', 'true');
  const after = await canvas.screenshot();
  expect(after.equals(before)).toBe(false);
  await press(game, 'trace');
  await expect(game.locator('[data-solar-route]')).toContainText('交流 AC');
  await press(game, 'check');
  await expect(game.locator('[data-solar-status]')).toContainText('挑戰完成');
  await expect(game.locator('[data-solar-status]')).toContainText(/上午 66.*下午 74/);

  await canvas.evaluate(element => {
    element.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext();
  });
  await expect(game).toHaveAttribute('data-render-mode', '2d');
  await expect(game.locator('[data-solar-status]')).toContainText('挑戰完成');
  await expect(game.locator('.mini-game-diagram svg')).toBeVisible();
  await page.locator('#step-nav [data-step="3"]').press('Enter');
  await expect(game).toBeHidden();
  await expect(game).toHaveAttribute('data-render-mode', 'closed');
});

test('冷卻挑戰處理六種組合和耗電限制，320px 及減少動態效果可用', async ({page, siteUrl}) => {
  await page.setViewportSize({width: 320, height: 790});
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return type === 'webgl2' ? null : getContext.call(this, type, ...args);
    };
  });
  await page.goto(new URL(entries[2][1], siteUrl).href);
  const game = page.locator(entries[2][2]);
  await game.getByRole('button', {name: '開始 3D 試玩'}).press('Enter');
  await expect(game).toHaveAttribute('data-render-mode', '2d');
  for (const [route, pump, highest, spread, energy, result] of [
    ['near', 'low', 8.5, 4.5, 1, 'fail'],
    ['near', 'medium', 8, 6, 2, 'fail'],
    ['near', 'high', 7.5, 7.5, 3, 'fail'],
    ['balanced', 'low', 7.5, 2.5, 1, 'fail'],
    ['balanced', 'high', 4.5, 1.5, 3, 'fail'],
    ['balanced', 'medium', 6, 2, 2, 'pass']
  ]) {
    await press(game, 'route', route);
    await press(game, 'pump', pump);
    await press(game, 'run');
    await expect(game).toHaveAttribute('data-ev-result', result);
    for (const [name, value] of Object.entries({highest, spread, energy})) {
      await expect(game.locator(`[data-ev-metric="${name}"]`)).toHaveText(new RegExp(`^${value} ·`));
    }
    if (route === 'balanced' && pump === 'high') {
      await expect(game.locator('[data-ev-feedback]')).toContainText('泵耗電超標');
    }
  }
  await expect(game.locator('[data-ev-feedback]')).toContainText('挑戰完成');
  await expect(game.locator('[data-ev-previous]')).toContainText('高速');
  await noOverflow(page, 320);
});

test('載入期間切換工序會取消場景建立', async ({page, siteUrl}) => {
  let finishLoad;
  const canLoad = new Promise(resolve => { finishLoad = resolve; });
  const sceneRoute = '**/chip-packaging-scene.mjs';
  await page.route(sceneRoute, async route => {
    await canLoad;
    await route.continue();
  });
  await page.goto(new URL(entries[0][1], siteUrl).href);
  const game = page.locator(entries[0][2]);
  const requested = page.waitForRequest(sceneRoute);
  const loaded = page.waitForResponse(sceneRoute);
  await game.getByRole('button', {name: '開始 3D 試玩'}).click();
  await requested;
  await expect(game).toHaveAttribute('data-render-mode', 'loading');
  try {
    await page.locator('#step-nav [data-step="7"]').press('Enter');
    await expect(game).toBeHidden();
    await expect(game).toHaveAttribute('data-render-mode', 'closed');
  } finally {
    finishLoad();
  }
  await loaded;
  await expect(game.locator('canvas')).toHaveCount(0);
  await page.locator('#step-nav [data-step="8"]').press('Enter');
  await game.getByRole('button', {name: '開始 3D 試玩'}).press('Enter');
  await expect(game).toHaveAttribute('data-render-mode', '3d');
});

test('機械臂遇障停低，改路線或抬高後成功搬運', async ({page, siteUrl}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto(new URL(entries[3][1], siteUrl).href);
  const game = page.locator(entries[3][2]);
  await game.getByRole('button', {name: '開始 3D 試玩'}).press('Enter');
  await expect(game).toHaveAttribute('data-render-mode', '3d');
  const canvas = game.locator('canvas');
  const ready = await canvas.screenshot();
  await press(game, 'run');
  await expect(game).toHaveAttribute('data-robot-result', 'blocked');
  await expect(game.locator('[data-robot-feedback]')).toContainText(/障礙/);
  expect((await canvas.screenshot()).equals(ready)).toBe(false);
  const around = await canvasPoint(canvas, [.356, .785]);
  await page.mouse.click(around.x, around.y);
  await expect(game.locator('button[data-action="route"][data-value="around"]')).toHaveAttribute('aria-pressed', 'true');
  await press(game, 'run');
  await expect(game).toHaveAttribute('data-robot-result', 'delivered');

  await game.getByRole('button', {name: '切換至 2D'}).press('Enter');
  await expect(game).toHaveAttribute('data-robot-result', 'delivered');
  await press(game, 'route', 'straight');
  await press(game, 'height', 'high');
  await press(game, 'run');
  await expect(game).toHaveAttribute('data-robot-result', 'delivered');
});

test('物流裝車分辨遮擋同偏重，調位後按站卸貨', async ({page, siteUrl}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto(new URL(entries[4][1], siteUrl).href);
  const game = page.locator(entries[4][2]);
  await game.getByRole('button', {name: '開始 3D 試玩'}).press('Enter');
  await expect(game).toHaveAttribute('data-render-mode', '3d');
  const place = async (cargo, slot) => {
    await press(game, 'cargo', cargo);
    await press(game, 'slot', slot);
  };
  const canvas = game.locator('canvas');
  const parcel = await canvasPoint(canvas, [.3244, .3183]);
  const slot = await canvasPoint(canvas, [.4361, .5338]);
  await page.mouse.move(parcel.x, parcel.y);
  await page.mouse.down();
  await page.mouse.move(slot.x, slot.y, {steps: 10});
  await page.mouse.up();
  await expect(game.locator('[data-logistics-left]')).toHaveText('3');
  await place('B', 'front-right');
  await place('C', 'door-right');
  await press(game, 'check');
  await expect(game).toHaveAttribute('data-logistics-result', 'blocked');
  await expect(game.locator('[data-logistics-status]')).toContainText(/B.*C|C.*B/);
  await place('C', 'front-right');
  await press(game, 'check');
  await expect(game).toHaveAttribute('data-logistics-result', 'pass');

  await game.getByRole('button', {name: '切換至 2D'}).press('Enter');
  await expect(game).toHaveAttribute('data-logistics-result', 'pass');
  await game.getByRole('button', {name: '重新開始'}).press('Enter');
  await place('A', 'door-left');
  await place('B', 'front-left');
  await place('C', 'door-right');
  await press(game, 'check');
  await expect(game).toHaveAttribute('data-logistics-result', 'unbalanced');
  await expect(game.locator('[data-logistics-left]')).toContainText('5');
  await expect(game.locator('[data-logistics-right]')).toContainText('1');
});

test('橋面受壓下彎，3D 中斷後可用 2D 加支撐並重測三點', async ({page, siteUrl}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto(new URL(entries[5][1], siteUrl).href);
  const game = page.locator(entries[5][2]);
  await game.getByRole('button', {name: '開始 3D 試玩'}).press('Enter');
  await expect(game).toHaveAttribute('data-render-mode', '3d');
  const canvas = game.locator('canvas');
  const before = await canvas.screenshot();
  await press(game, 'test');
  await expect(game).toHaveAttribute('data-bridge-result', 'fail');
  expect((await canvas.screenshot()).equals(before)).toBe(false);
  const centerPier = await canvasPoint(canvas, [.458, .67]);
  await page.mouse.click(centerPier.x, centerPier.y);
  await expect(game).toHaveAttribute('data-bridge-support', 'center');
  await expect(game).toHaveAttribute('data-bridge-result', 'ready');
  await game.getByRole('button', {name: '重新開始'}).press('Enter');
  await press(game, 'test');
  await expect(game).toHaveAttribute('data-bridge-result', 'fail');
  await canvas.evaluate(element => {
    element.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext();
  });
  await expect(game).toHaveAttribute('data-render-mode', '2d');
  await expect(game).toHaveAttribute('data-bridge-result', 'fail');
  await page.setViewportSize({width: 320, height: 790});
  await press(game, 'support', 'center');
  await expect(game).toHaveAttribute('data-bridge-result', 'ready');
  for (const point of ['left', 'center', 'right']) {
    await press(game, 'load', point);
    await press(game, 'test');
  }
  await expect(game).toHaveAttribute('data-bridge-result', 'pass');
  await expect(game.locator('[data-bridge-feedback]')).toContainText(/達標|過關|完成/);
  await noOverflow(page, 320);
});

test('配水回流會令漏水持續，隔離水管後可保留兩區供應', async ({page, siteUrl}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto(new URL(entries[6][1], siteUrl).href);
  const game = page.locator(entries[6][2]);
  await game.getByRole('button', {name: '開始 3D 試玩'}).press('Enter');
  await expect(game).toHaveAttribute('data-render-mode', '3d');
  const canvas = game.locator('canvas');
  const initial = await canvas.screenshot();
  await press(game, 'test');
  await expect(game).toHaveAttribute('data-water-result', 'blocked');
  await expect(game).toHaveAttribute('data-water-leak', 'yes');
  await press(game, 'valve', 'inlet');
  const bypass = await canvasPoint(canvas, [.6542, .4593]);
  await page.mouse.click(bypass.x, bypass.y);
  await expect(game.locator('button[data-action="valve"][data-value="bypass"]')).toHaveAttribute('aria-pressed', 'true');
  await press(game, 'test');
  await expect(game).toHaveAttribute('data-water-result', 'blocked');
  await expect(game).toHaveAttribute('data-water-leak', 'yes');
  await expect(game.locator('[data-water-feedback]')).toContainText('另一邊返到漏點');
  await press(game, 'valve', 'outlet');
  await press(game, 'test');
  await expect(game).toHaveAttribute('data-water-result', 'pass');
  for (const side of ['north', 'south']) await expect(game).toHaveAttribute('data-water-' + side, 'yes');
  await expect(game).toHaveAttribute('data-water-leak', 'no');
  expect((await canvas.screenshot()).equals(initial)).toBe(false);
  await game.getByRole('button', {name: '切換至 2D'}).press('Enter');
  await expect(game).toHaveAttribute('data-water-result', 'pass');
});

test('織布可抽回重複穿過嘅緯線，再交替織完四行', async ({page, siteUrl}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto(new URL(entries[7][1], siteUrl).href);
  const game = page.locator(entries[7][2]);
  await game.getByRole('button', {name: '開始 3D 試玩'}).press('Enter');
  await expect(game).toHaveAttribute('data-render-mode', '3d');
  const canvas = game.locator('canvas');
  const initial = await canvas.screenshot();
  const lever = await canvasPoint(canvas, [.327, .7132]);
  await page.mouse.click(lever.x, lever.y);
  await expect(game).toHaveAttribute('data-weaving-group', 'odd');
  const shuttle = await canvasPoint(canvas, [.2258, .2734]);
  await page.mouse.click(shuttle.x, shuttle.y);
  await expect(game).toHaveAttribute('data-weaving-count', '1');
  await press(game, 'group', 'odd');
  await press(game, 'weave');
  await expect(game).toHaveAttribute('data-weaving-result', 'error');
  await expect(game).toHaveAttribute('data-weaving-count', '2');
  expect((await canvas.screenshot()).equals(initial)).toBe(false);
  await canvas.evaluate(canvas => canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
  await expect(game).toHaveAttribute('data-render-mode', '2d');
  await expect(game).toHaveAttribute('data-weaving-result', 'error');
  await press(game, 'undo');
  await expect(game).toHaveAttribute('data-weaving-count', '1');
  for (const group of ['even', 'odd', 'even']) {
    await press(game, 'group', group);
    await press(game, 'weave');
  }
  await expect(game).toHaveAttribute('data-weaving-result', 'pass');
  await expect(game).toHaveAttribute('data-weaving-count', '4');
});

test('鏡頭可由遮擋改為合格取景，窄角裁切會有另一種提示', async ({page, siteUrl}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto(new URL(entries[8][1], siteUrl).href);
  const game = page.locator(entries[8][2]);
  await game.getByRole('button', {name: '開始 3D 試玩'}).press('Enter');
  await expect(game).toHaveAttribute('data-render-mode', '3d');
  const canvas = game.locator('canvas');
  const preview = await canvasPoint(canvas, [.75, .25]);
  await page.mouse.click(preview.x, preview.y);
  await expect(game).toHaveAttribute('data-media-view', 'shot');
  await press(game, 'check');
  await expect(game).toHaveAttribute('data-media-result', 'blocked');
  const blocked = await canvas.screenshot();
  await press(game, 'view', 'set');
  const sidePad = await canvasPoint(canvas, [.5263, .9061]);
  await page.mouse.click(sidePad.x, sidePad.y);
  await expect(game).toHaveAttribute('data-media-position', 'side');
  await press(game, 'view', 'shot');
  await press(game, 'lens', 'tight');
  await press(game, 'check');
  await expect(game).toHaveAttribute('data-media-result', 'cropped');
  await press(game, 'lens', 'wide');
  await press(game, 'check');
  await expect(game).toHaveAttribute('data-media-result', 'pass');
  expect((await canvas.screenshot()).equals(blocked)).toBe(false);
  await game.getByRole('button', {name: '切換至 2D'}).press('Enter');
  await expect(game).toHaveAttribute('data-media-result', 'pass');
  await page.setViewportSize({width: 320, height: 760});
  await noOverflow(page, 320);
});

test.describe('觸控模型', () => {
  test.use({hasTouch: true, reducedMotion: 'reduce'});

  test('用手指喺 3D 對位並拖動晶粒', async ({page, siteUrl}) => {
    await page.goto(new URL(entries[0][1], siteUrl).href);
    const game = page.locator(entries[0][2]);
    await game.getByRole('button', {name: '開始 3D 試玩'}).tap();
    await expect(game).toHaveAttribute('data-render-mode', '3d');
    const canvas = game.locator('canvas');
    const tray = await canvasPoint(canvas, [.205, .456]);
    const frame = await canvasPoint(canvas, [.491, .479]);
    await page.touchscreen.tap(tray.x, tray.y);
    await expect(game.locator('[data-chip-result]')).toContainText('兩個三角記號同向');
    const touch = await page.context().newCDPSession(page);
    await touch.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [tray]});
    await touch.send('Input.dispatchTouchEvent', {type: 'touchMove', touchPoints: [frame]});
    await touch.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
    await expect(game).toHaveAttribute('data-chip-die', 'seated');
  });

  test('點電池包嘅閥門同水泵可以調校 3D 冷卻', async ({page, siteUrl}) => {
    await page.goto(new URL(entries[2][1], siteUrl).href);
    const game = page.locator(entries[2][2]);
    await game.getByRole('button', {name: '開始 3D 試玩'}).tap();
    await expect(game).toHaveAttribute('data-render-mode', '3d');
    const canvas = game.locator('canvas');
    const valve = await canvasPoint(canvas, [.693, .662]);
    const pump = await canvasPoint(canvas, [.435, .605]);
    await page.touchscreen.tap(valve.x, valve.y);
    await expect(game).toHaveAttribute('data-ev-route', 'balanced');
    await page.touchscreen.tap(pump.x, pump.y);
    await expect(game).toHaveAttribute('data-ev-pump', 'medium');
    await press(game, 'run');
    await expect(game).toHaveAttribute('data-ev-result', 'pass');
  });
});
