const { test, expect } = require('./local-site.cjs');

test.use({ launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } });

test('封裝遊戲按需載入 3D，旋轉及組裝不改變教材進度', async ({ page, siteUrl }) => {
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  await page.goto(new URL('chip.html#packaging-game', siteUrl).href);
  await expect(page.locator('#step-nav [aria-current="step"]')).toHaveAttribute('data-step', '8');
  const game = page.locator('#packaging-game');
  const launch = game.getByRole('button', { name: '開始 3D 試玩' });
  await expect(launch).toBeVisible();
  expect(requests.some(url => url.includes('chip-packaging-scene.mjs') || url.includes('three-r183'))).toBe(false);

  await launch.click();
  await expect(game).toHaveAttribute('data-render-mode', '3d');
  const canvas = game.locator('canvas');
  await expect(canvas).toBeVisible();
  const image = await canvas.screenshot();
  await game.getByRole('button', { name: '向右轉' }).press('Enter');
  expect((await canvas.screenshot()).equals(image)).toBe(false);

  const placeDie = game.getByRole('button', { name: '裝上晶粒' });
  const makeConnections = game.getByRole('button', { name: '建立電連接' });
  const addCover = game.getByRole('button', { name: '蓋上保護外殼' });
  const status = game.locator('.packaging-status');
  await addCover.click();
  await expect(status).toContainText('先完成「晶粒」');
  await placeDie.press('Enter');
  await expect(placeDie).toBeFocused();
  await game.getByRole('button', { name: '檢查封裝' }).click();
  await expect(status).toContainText('還欠「電連接」');
  await makeConnections.click();
  await addCover.click();
  await game.getByRole('button', { name: '檢查封裝' }).click();
  await expect(status).toContainText('封裝完成');
  await expect(page.locator('#progress-text')).toContainText('0 / 10');

  await game.getByRole('button', { name: '收起遊戲' }).click();
  await expect(launch).toBeFocused();
  await expect(canvas).toBeHidden();
  await launch.click();
  await expect(status).toContainText('3 / 3');
  await game.getByRole('button', { name: '重新開始' }).click();
  await expect(status).toContainText('0 / 3');
  await expect(game).toHaveAttribute('data-render-mode', '3d');
  await placeDie.click();
  await canvas.evaluate(element => {
    element.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext();
  });
  await expect(game).toHaveAttribute('data-render-mode', '2d');
  await expect(status).toContainText('1 / 3');
  await expect(game.locator('.packaging-2d [data-art-part="0"]')).toHaveClass('is-placed');
  await page.locator('#step-nav [data-step="9"]').click();
  await expect(game).toBeHidden();
  await expect(game).toHaveAttribute('data-render-mode', 'closed');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('沒有 WebGL 2 時用 2D 圖解完成同一個封裝遊戲', async ({ page, siteUrl }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === 'webgl2' ? null : getContext.call(this, type, ...args);
    };
  });
  await page.goto(new URL('chip.html#packaging-game', siteUrl).href);
  const game = page.locator('#packaging-game');
  await game.getByRole('button', { name: '開始 3D 試玩' }).click();
  await expect(game).toHaveAttribute('data-render-mode', '2d');
  await expect(game.locator('.packaging-2d')).toBeVisible();
  await expect(game.locator('canvas')).toBeHidden();
  for (const name of ['裝上晶粒', '建立電連接', '蓋上保護外殼']) {
    await game.getByRole('button', { name }).click();
  }
  await game.getByRole('button', { name: '檢查封裝' }).click();
  await expect(game.locator('.packaging-status')).toContainText('封裝完成');
  await expect(game.locator('.packaging-2d .is-placed')).toHaveCount(3);
});
