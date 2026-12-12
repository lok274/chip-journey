const {test, expect} = require('@playwright/test');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const industries = require('../../data/industries.json');
test.describe.configure({mode:'parallel'});

function labUrl(id) {
  const page = id === 'chip' ? 'chip.html' : `${id}/index.html`;
  const url = pathToFileURL(path.resolve(__dirname, '../..', page));
  url.hash = 'lab';
  return url.href;
}

const sectors = industries.filter(({id}) => id !== 'chip');
const midpoint = Math.ceil(sectors.length / 2);
for (const [shard, group] of [sectors.slice(0, midpoint), sectors.slice(midpoint)].entries()) {
  test(`手機可以逐步點圖，觀察圖中變化及記錄進度（第 ${shard + 1} 組）`, async ({page}) => {
    await page.emulateMedia({reducedMotion:'reduce'});
    for (const {id} of group) {
      await test.step(id, async () => {
        await page.goto(labUrl(id), {waitUntil:'domcontentloaded'});
        const {count, featured} = await page.evaluate(() => ({
          count: window.SECTOR_DATA.steps.length,
          featured: window.SectorInteractions.scenes[window.SECTOR_DATA.id].at
        }));
        const lab = page.locator('#micro-lab');
        const graphic = lab.getByRole('button').and(lab.locator('[data-sector-operate]'));
        const drawing = graphic.locator('svg [data-scene]');
        const progress = page.locator('#progress-text');
        let completed = 0;
        for (let index = 0; index < count; index++) {
          if (index === featured) continue;
          const step = page.locator(`#step-nav [data-step="${index}"]`);
          await step.click();
          await expect(lab).toHaveAttribute('data-view', 'before');
          await expect(step).toHaveAttribute('aria-label', /未完成/);
          const before = await drawing.innerHTML();
          const beforeLabel = await lab.locator('.sector-view-label').textContent();
          const bounds = await graphic.boundingBox();
          expect(bounds.height).toBeGreaterThanOrEqual(44);
          expect(bounds.x).toBeGreaterThanOrEqual(0);
          expect(bounds.x + bounds.width).toBeLessThanOrEqual(391);

          await graphic.click();
          await expect(lab).toHaveAttribute('data-view', 'after');
          expect(await drawing.innerHTML(), `${id}, step ${index + 1}`).not.toBe(before);
          expect(await lab.locator('.sector-view-label').textContent()).not.toBe(beforeLabel);
          await expect(step).toHaveAttribute('aria-label', /已完成/);
          await expect(progress).toContainText(`已操作 ${++completed} / ${count} 步`);
        }
        expect(completed).toBe(count - 1);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
      });
    }
  });
}

test('鍵盤可直接操作及重播，重播和返回起點不重複記錄進度', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(labUrl('solar'));
  const lab = page.locator('#micro-lab');
  const graphic = lab.locator('[data-sector-operate]');
  const drawing = graphic.locator('svg [data-scene]');
  const before = await drawing.innerHTML();
  await graphic.focus();
  await graphic.press('Enter');
  await expect(graphic).toBeFocused();
  await expect(lab).toHaveAttribute('data-view', 'after');
  const after = await drawing.innerHTML();
  expect(after).not.toBe(before);
  await graphic.press('Space');
  await expect(graphic).toBeFocused();
  await expect(lab).toHaveAttribute('data-view', 'after');
  expect(await drawing.innerHTML()).toBe(after);
  await lab.locator('[data-sector-view="before"]').click();
  await expect(lab).toHaveAttribute('data-view', 'before');
  expect(await drawing.innerHTML()).toBe(before);
  await expect(page.locator('#progress-text')).toContainText('已操作 1 / 6 步');
  const next = page.locator('.visual-stage #quick-next');
  await expect(next).toBeVisible();
  await next.press('Enter');
  await expect(page.locator('#step-nav [data-step="1"]')).toHaveAttribute('aria-current', 'step');
  await expect(graphic).toBeFocused();
  await expect(lab).toHaveAttribute('data-view', 'before');
});

test('圖解播放中切換工序，前一步動畫取消及不算完成', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(labUrl('solar'));
  const lab = page.locator('#micro-lab');
  const playing = await lab.locator('[data-sector-operate]').evaluate(graphic => {
    graphic.click();
    const view = graphic.closest('#micro-lab').dataset.view;
    document.querySelector('#step-nav [data-step="1"]').click();
    return view;
  });
  expect(playing).toBe('playing');
  await expect(page.locator('#step-nav [data-step="1"]')).toHaveAttribute('aria-current', 'step');
  await expect(lab).toHaveAttribute('data-view', 'before');
  await expect(page.locator('#progress-text')).toContainText('已操作 0 / 6 步');
});

test('圖解保留同一幅圖，讓晶圓切離、植物生長和封包移動可逐格觀察', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.clock.install();
  for (const [id, index, objects] of [
    ['solar', 1, '[data-motion-object]'],
    ['agriculture-food', 1, '[data-motion-object]'],
    ['networks', 1, '[data-part]']
  ]) {
    await page.goto(labUrl(id));
    await page.locator(`#step-nav [data-step="${index}"]`).evaluate(button => button.click());
    const graphic = page.locator('[data-sector-operate]');
    const before = await graphic.evaluate((button, selector) => {
      const svg = button.querySelector('svg');
      svg.setAttribute('data-observed-frame', 'same');
      const start = [...svg.querySelectorAll(selector)].map(object => object.outerHTML);
      button.click();
      return start;
    }, objects);
    expect(before.length).toBeGreaterThan(0);
    await page.clock.runFor(590);
    const mid = await graphic.locator('svg[data-observed-frame="same"]').evaluate((svg, selector) =>
      [...svg.querySelectorAll(selector)].map(object => object.outerHTML), objects);
    expect(mid).not.toEqual(before);
    await expect(page.locator('#micro-lab')).toHaveAttribute('data-view', 'playing');
    await expect(page.locator('#progress-text')).toContainText('已操作 0 /');
    await page.clock.runFor(1800);
    await expect(graphic.locator('svg[data-observed-frame="same"]')).toBeVisible();
    await expect(page.locator('#micro-lab')).toHaveAttribute('data-view', 'after');
    await expect(page.locator('#progress-text')).toContainText('已操作 1 /');
  }
});
