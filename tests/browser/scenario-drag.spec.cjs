const {test, expect} = require('./local-site.cjs');

test.beforeEach(async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
});

async function openScenario(page, siteUrl, id, step) {
  await page.goto(`${siteUrl}${id}/#lab`);
  await page.locator(`[data-step="${step}"]`).click();
  const stage = page.locator('.sector-sim-stage');
  await stage.scrollIntoViewIfNeeded();
  return stage;
}

async function centre(locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error('The operation target has no visible bounds.');
  return {x:box.x + box.width / 2, y:box.y + box.height / 2};
}

async function mouseDrag(page, source, destination) {
  const from = await centre(source);
  const to = await centre(destination);
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, {steps:7});
  await expect(page.locator('.sector-sim-drag-ghost')).toBeVisible();
  await page.mouse.up();
  await expect(page.locator('.sector-sim-drag-ghost')).toHaveCount(0);
}

test.describe('觸控組裝', () => {
  test.use({hasTouch:true});

  test('拖動零件跟手，板外與次序錯誤的放置不算完成', async ({page, siteUrl}) => {
    const stage = await openScenario(page, siteUrl, 'electronics', 3);
    const client = await page.context().newCDPSession(page);
    const parts = stage.locator('[data-sim-part]');
    const placed = stage.locator('[data-sim-piece][visibility="visible"]');
    const placement = await centre(stage.locator('[data-sim-placement]'));

    async function touchDrag(source, to) {
      const start = await centre(source);
      await client.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[start]});
      for (const progress of [.25, .56, 1]) {
        const point = {x:start.x + (to.x - start.x) * progress, y:start.y + (to.y - start.y) * progress};
        await client.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[point]});
      }
      const ghost = page.locator('.sector-sim-drag-ghost');
      await expect(ghost).toBeVisible();
      await expect.poll(async () => {
        const position = await centre(ghost);
        return Math.hypot(position.x - to.x, position.y - to.y);
      }).toBeLessThan(2);
      await client.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]});
      await expect(page.locator('.sector-sim-drag-ghost')).toHaveCount(0);
    }

    const bounds = await stage.boundingBox();
    await touchDrag(parts.nth(0), {x:bounds.x + 3, y:placement.y});
    await expect(placed).toHaveCount(0);
    await expect(page.locator('.sector-sim-result')).toContainText('返回起點');
    await touchDrag(parts.nth(1), placement);
    await expect(placed).toHaveCount(0);
    await expect(page.locator('.sector-sim-result')).toContainText('先放入');

    await touchDrag(parts.nth(0), placement);
    await expect(placed).toHaveCount(1);
    await touchDrag(parts.nth(1), placement);
    await expect(placed).toHaveCount(2);
    await expect(page.locator('#progress-text')).toContainText('已操作 0 /');
    await parts.nth(2).press('Enter');
    await expect(placed).toHaveCount(3);
    await expect(page.locator('#progress-text')).toContainText('已操作 1 /');
  });
});

test('拖動圖卡交換位置後可檢查次序', async ({page, siteUrl}) => {
  const stage = await openScenario(page, siteUrl, 'construction', 3);
  const cards = stage.locator('[data-sim-order-node]');
  const first = await cards.nth(0).textContent();
  const second = await cards.nth(1).textContent();
  await cards.nth(0).evaluate(node => { node.dataset.testOriginal = 'true'; });
  await mouseDrag(page, cards.nth(0), cards.nth(1));
  await expect(cards.nth(0)).toHaveText(second);
  await expect(cards.nth(1)).toHaveText(first);
  await expect(cards.nth(1)).toHaveAttribute('data-test-original', 'true');
  await expect(page.locator('#progress-text')).toContainText('已操作 0 /');
  await page.locator('[data-sim-check]').click();
  await expect(page.locator('#progress-text')).toContainText('已操作 1 /');
});

test('把資料封包拖入路線，看到擁塞時停在中途', async ({page, siteUrl}) => {
  const stage = await openScenario(page, siteUrl, 'networks', 2);
  const blockedRoute = stage.locator('[data-sim-choice="1"]');
  await mouseDrag(page, stage.locator('[data-sim-dispatch]'), blockedRoute);
  await expect(stage).toHaveAttribute('data-route-status', 'held');
  await expect(blockedRoute).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.sector-sim-result')).toContainText('延遲');
});
