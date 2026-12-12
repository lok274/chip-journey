const {test, expect} = require('./local-site.cjs');
const industries = require('../../data/industries.json');

test.use({launchOptions: {args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']}});

const standalone = new Set(['chip', 'solar', 'ev', 'robotics', 'logistics', 'construction', 'water', 'fashion', 'media']);

function entryFor(industry) {
  return industry.entry || industry.path + 'index.html';
}

async function press(game, type, value) {
  const option = value === undefined ? '' : '[data-value="' + value + '"]';
  await game.locator('button[data-action="' + type + '"]' + option).press('Enter');
}

function scenarioActions(family, game) {
  switch (family) {
    case 'machine':
      return {fail: [{type: 'run'}], pass: [...game.demo, {type: 'run'}]};
    case 'flow': {
      const asActions = steps => steps.map(([type, value]) => ({type, value}));
      return {fail: asActions(game.demo.fail), pass: asActions(game.demo.pass)};
    }
    case 'layout':
      return {
        fail: [{type: 'item', value: 'a'}, {type: 'slot', value: '3'}, {type: 'item', value: 'b'}, {type: 'slot', value: '2'}, {type: 'check'}],
        pass: [{type: 'item', value: 'a'}, {type: 'slot', value: '1'}, {type: 'check'}]
      };
    case 'case':
      return {
        fail: [0, 1, 2, 3].flatMap(token => [{type: 'select', value: String(token)}, {type: 'place', value: '0'}]).concat({type: 'check'}),
        pass: [...game.demo, {type: 'check'}]
      };
    default: throw new Error('Unknown game family: ' + family);
  }
}

test('目錄覆蓋每個行業，全部遊戲連結同教材實際工序一致', async ({page, siteUrl}) => {
  const {loadIndustryGame, industryGameFamilies} = await import('../../modules/industry-game-registry.mjs');
  const expected = new Map();
  for (const industry of industries) {
    const game = await loadIndustryGame(industry.id);
    expect(game?.id, industry.id).toBeTruthy();
    const path = entryFor(industry) + '#' + game.id;
    expected.set(path, industry.id);
  }
  expect(expected.size).toBe(37);
  const allFamilyIds = Object.values(industryGameFamilies).flat();
  expect(new Set([...standalone, ...allFamilyIds]).size).toBe(37);
  expect(allFamilyIds.length).toBe(28);
  await page.setViewportSize({width: 320, height: 790});
  await page.goto(new URL('catalog.html', siteUrl).href);
  const directory = page.getByRole('navigation', {name: '3D 小遊戲'});
  await expect(directory.getByRole('link')).toHaveCount(9);
  await directory.locator('summary').press('Enter');
  await expect(directory.getByRole('link')).toHaveCount(37);
  const links = await directory.getByRole('link').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href')));
  expect([...links].sort()).toEqual([...expected.keys()].sort());
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

for (const industry of industries.filter(({id}) => !standalone.has(id))) {
  test(industry.name + ' 3D 遊戲可試錯、修正同 2D 續玩', async ({page, siteUrl}) => {
    const {loadIndustryGame, industryGameFamilies} = await import('../../modules/industry-game-registry.mjs');
    const family = Object.keys(industryGameFamilies).find(name => industryGameFamilies[name].includes(industry.id));
    const record = await loadIndustryGame(industry.id);
    const {fail, pass} = scenarioActions(family, record);
    const errors = [];
    const sceneRequests = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => {
      if (/-scene\.mjs|three-r183/.test(request.url())) sceneRequests.push(request.url());
    });
    await page.emulateMedia({reducedMotion: 'reduce'});
    await page.goto(new URL(entryFor(industry) + '#' + record.id, siteUrl).href);
    const game = page.locator('#' + record.id);
    const start = game.getByRole('button', {name: '開始 3D 試玩'});
    await expect(start).toBeVisible();
    await expect(page.locator('#step-nav [aria-current="step"]')).toHaveAttribute('data-step', String(record.step));
    expect(sceneRequests).toHaveLength(0);
    await start.press('Enter');
    await expect(game).toHaveAttribute('data-render-mode', '3d');
    const canvas = game.locator('canvas');
    await expect(canvas).toBeVisible();
    expect(sceneRequests.some(url => url.includes('-scene.mjs'))).toBe(true);
    const initial = await canvas.screenshot();
    const attr = 'data-' + family + '-result';
    for (const {type, value} of fail) await press(game, type, value);
    await expect(game).toHaveAttribute(attr, 'fail');
    await expect(game.locator('.mini-game-status')).not.toBeEmpty();
    for (const {type, value} of pass) await press(game, type, value);
    await expect(game).toHaveAttribute(attr, 'pass');
    expect((await canvas.screenshot()).equals(initial)).toBe(false);
    await game.getByRole('button', {name: '切換至 2D'}).press('Enter');
    await expect(game).toHaveAttribute('data-render-mode', '2d');
    await expect(game).toHaveAttribute(attr, 'pass');
    await expect(game.locator('.mini-game-diagram > svg')).toBeVisible();
    await game.getByRole('button', {name: '重新開始'}).press('Enter');
    await expect(game).toHaveAttribute(attr, 'ready');
    await page.setViewportSize({width: 320, height: 790});
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect(errors).toEqual([]);
  });
}

test.describe('直接觸控新場景', () => {
  test.use({hasTouch: true, reducedMotion: 'reduce'});

  test('風洞、電力調度、課室和帳目可用模型直接操作', async ({page, siteUrl}) => {
    async function open(path, id) {
      await page.goto(new URL(path + '#' + id, siteUrl).href);
      const game = page.locator('#' + id);
      await game.getByRole('button', {name: '開始 3D 試玩'}).tap();
      await expect(game).toHaveAttribute('data-render-mode', '3d');
      return game;
    }

    async function tap(game, x, y) {
      const canvas = game.locator('canvas');
      await canvas.scrollIntoViewIfNeeded();
      const box = await canvas.boundingBox();
      await page.touchscreen.tap(box.x + x * box.width, box.y + y * box.height);
    }

    const machine = await open('aerospace/index.html', 'aerospace-machine-game');
    await tap(machine, .23, .618);
    await expect(machine.locator('button[data-value="angle:mid"]')).toHaveAttribute('aria-pressed', 'true');

    const grid = await open('electricity/index.html', 'electricity-flow-game');
    await tap(grid, .1827, .4038);
    await expect(grid.locator('button[data-value="wind:normal"]')).toHaveAttribute('aria-pressed', 'true');

    const layout = await open('education/index.html', 'education-layout-game');
    await tap(layout, .097, .583);
    await expect(layout).toHaveAttribute('data-layout-selected', 'a');

    const accounting = await open('accounting/index.html', 'accounting-case-game');
    await tap(accounting, .177, .565);
    await expect(accounting.locator('button[data-action="select"][data-value="0"]')).toHaveAttribute('aria-pressed', 'true');
    await tap(accounting, .276, .205);
    await expect(accounting.locator('[data-case-positions]')).toContainText('A：金額相符');
  });
});
