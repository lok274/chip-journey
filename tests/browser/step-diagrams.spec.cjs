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
  test(`手機可在每幅圖操作及記錄進度（第 ${shard + 1} 組）`, async ({page}) => {
    await page.emulateMedia({reducedMotion:'reduce'});
    for (const {id} of group) {
      await test.step(id, async () => {
        await page.goto(labUrl(id), {waitUntil:'domcontentloaded'});
        const {count, featured} = await page.evaluate(() => ({
          count: window.SECTOR_DATA.steps.length,
          featured: window.SectorInteractions.scenes[window.SECTOR_DATA.id].at
        }));
        const lab = page.locator('#micro-lab');
        const graphic = lab.locator('.practice-stage');
        const drawing = graphic.locator('svg [data-scene]');
        const progress = page.locator('#progress-text');
        let completed = 0;
        for (let index = 0; index < count; index++) {
          if (index === featured || (id === 'solar' && index === 3)) continue;
          const step = page.locator(`#step-nav [data-step="${index}"]`);
          await step.click();
          await expect(lab).toHaveAttribute('data-view', 'before');
          await expect(step).toHaveAttribute('aria-label', /未完成/);
          const before = await drawing.innerHTML();
          const beforeLabel = await lab.locator('.sector-view-label').textContent();
          const bounds = await graphic.locator('[data-practice-item]').first().boundingBox();
          expect(bounds.height).toBeGreaterThanOrEqual(44);
          expect(bounds.x).toBeGreaterThanOrEqual(0);
          expect(bounds.x + bounds.width).toBeLessThanOrEqual(391);

          await lab.evaluate(root => {
            for (let i = 0; i < Number(root.dataset.practiceTotal); i++) {
              const item = root.querySelector('[data-practice-item]:not([hidden])');
              const target = root.querySelector(`[data-practice-drop="${item.dataset.practiceGoal}"]:not([hidden])`);
              item.click();
              target.click();
            }
          });
          await expect(lab).toHaveAttribute('data-view', 'after');
          expect(await drawing.innerHTML(), `${id}, step ${index + 1}`).not.toBe(before);
          expect(await lab.locator('.sector-view-label').textContent()).not.toBe(beforeLabel);
          await expect(step).toHaveAttribute('aria-label', /已完成/);
          await expect(progress).toContainText(`已操作 ${++completed} / ${count} 步`);
        }
        expect(completed).toBe(count - (id === 'solar' ? 2 : 1));
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
      });
    }
  });
}

test('鍵盤可以揀物件同目標，完成後下一步保留焦點', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(labUrl('solar'));
  const lab = page.locator('#micro-lab');
  const tool = lab.locator('[data-practice-item="0"]');
  const target = lab.locator('[data-practice-drop="0"]');
  await tool.press('Enter');
  await expect(target).toBeFocused();
  await target.press('Space');
  await expect(lab).toHaveAttribute('data-practice-count','1');
  await expect(page.locator('#progress-text')).toContainText('已操作 0 / 6 步');
  await tool.press('Enter');
  await target.press('Space');
  await expect(lab).toHaveAttribute('data-view', 'after');
  await expect(lab.locator('[data-practice-reset]')).toBeFocused();
  await lab.locator('[data-practice-reset]').press('Enter');
  await expect(lab).toHaveAttribute('data-view', 'before');
  await expect(page.locator('#progress-text')).toContainText('已操作 1 / 6 步');
  const next = page.locator('.visual-stage #quick-next');
  await expect(next).toBeVisible();
  await next.press('Enter');
  await expect(page.locator('#step-nav [data-step="1"]')).toHaveAttribute('aria-current', 'step');
  await expect(tool).toBeFocused();
  await expect(lab).toHaveAttribute('data-view', 'before');
});

test('示範同切換工序不會當成練習完成', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(labUrl('solar'));
  const lab = page.locator('#micro-lab');
  const playing = await lab.locator('[data-practice-demo]').evaluate(button => {
    button.click();
    const view = button.closest('#micro-lab').dataset.view;
    document.querySelector('#step-nav [data-step="1"]').click();
    return view;
  });
  expect(playing).toBe('playing');
  await expect(page.locator('#step-nav [data-step="1"]')).toHaveAttribute('aria-current', 'step');
  await expect(lab).toHaveAttribute('data-view', 'before');
  await expect(page.locator('#progress-text')).toContainText('已操作 0 / 6 步');
});

test('示範保留同一幅圖，亦不會替使用者完成練習', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.clock.install();
  for (const [id, index, objects] of [
    ['solar', 1, '[data-motion-object]'],
    ['agriculture-food', 1, '[data-motion-object]'],
    ['networks', 1, '[data-part]']
  ]) {
    await page.goto(labUrl(id));
    await page.locator(`#step-nav [data-step="${index}"]`).evaluate(button => button.click());
    const graphic = page.locator('.practice-stage');
    const before = await graphic.evaluate((stage, selector) => {
      const svg = stage.querySelector('svg');
      svg.setAttribute('data-observed-frame', 'same');
      const start = [...svg.querySelectorAll(selector)].map(object => object.outerHTML);
      stage.parentElement.querySelector('[data-practice-demo]').click();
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
    await expect(page.locator('#micro-lab')).toHaveAttribute('data-view', 'preview');
    await expect(page.locator('#progress-text')).toContainText('已操作 0 /');
  }
});

async function drag(page, from, to) {
  await from.scrollIntoViewIfNeeded();
  const a = await from.boundingBox(), b = await to.boundingBox();
  await page.mouse.move(a.x+a.width/2, a.y+a.height/2);
  await page.mouse.down();
  await page.mouse.move(b.x+b.width/2, b.y+b.height/2, {steps:10});
  await page.mouse.up();
}

test('親手拖動晶圓工具同封包，錯嘅目標不會計入', async ({page}) => {
  await page.goto(labUrl('solar'));
  await page.locator('#step-nav [data-step="1"]').click();
  const lab = page.locator('#micro-lab');
  const item = lab.locator('[data-practice-item="0"]');
  const goal = lab.locator('[data-practice-drop="0"]');
  const saw = lab.locator('.practice-stage [data-motion-object]').first();
  await item.scrollIntoViewIfNeeded();
  const a = await item.boundingBox(), b = await goal.boundingBox();
  await page.mouse.move(a.x+a.width/2, a.y+a.height/2);
  await page.mouse.down();
  const before = await saw.evaluate(node => node.closest('svg').innerHTML);
  await page.mouse.move((a.x+b.x)/2+a.width/2, (a.y+b.y)/2+a.height/2, {steps:6});
  expect(await saw.evaluate(node => node.closest('svg').innerHTML)).not.toBe(before);
  await page.mouse.move(b.x+b.width/2, b.y+b.height/2);
  await page.mouse.up();
  await expect(lab).toHaveAttribute('data-practice-count','1');
  await expect(page.locator('#progress-text')).toContainText('已操作 0 / 6 步');
  await drag(page,item,goal);
  await expect(lab).toHaveAttribute('data-view','after');
  await page.goto(labUrl('networks'));
  await page.locator('#step-nav [data-step="1"]').click();
  await drag(page,lab.locator('[data-practice-item="0"]'),lab.locator('[data-practice-drop="1"]'));
  await expect(lab).toHaveAttribute('data-practice-count','0');
  await drag(page,lab.locator('[data-practice-item="0"]'),lab.locator('[data-practice-drop="0"]'));
  await expect(lab).toHaveAttribute('data-practice-count','1');
  await expect(lab.locator('[data-practice-item="0"]')).toBeHidden();
  await page.goto(labUrl('waste'));
  await page.locator('#step-nav [data-step="1"]').click();
  const paper = lab.getByRole('button',{name:'紙盒',exact:true}).first();
  await drag(page,paper,lab.getByRole('button',{name:'金屬',exact:true}));
  await expect(lab).toHaveAttribute('data-practice-count','0');
  await drag(page,paper,lab.getByRole('button',{name:'紙材',exact:true}));
  await expect(lab).toHaveAttribute('data-practice-count','1');
});

test('太陽能組件要放齊電池片、順序接線及蓋上保護層先算完成', async ({page}) => {
  await page.goto(labUrl('solar'));
  await page.locator('#step-nav [data-step="3"]').click();
  const lab = page.locator('#micro-lab');
  const cell = i => lab.locator(`[data-solar-cell="${i}"]`);
  const slot = i => lab.locator(`[data-solar-slot="${i}"]`);
  const terminal = i => lab.locator(`[data-solar-terminal="${i}"]`);
  await expect(lab).toHaveAttribute('data-solar-phase','cells');
  await drag(page,cell(0),cell(5));
  await expect(lab).toHaveAttribute('data-solar-placed','0');
  await drag(page,cell(0),slot(0));
  await expect(lab).toHaveAttribute('data-solar-placed','1');
  await page.locator('#step-nav [data-step="2"]').click();
  await page.locator('#step-nav [data-step="3"]').click();
  await expect(lab).toHaveAttribute('data-solar-placed','1');
  for (let i = 1; i < 6; i++) {
    await cell(i).press('Enter');
    await slot(i).press('Space');
  }
  await expect(lab).toHaveAttribute('data-solar-phase','wires');
  await drag(page,terminal(0),terminal(2));
  await expect(lab).toHaveAttribute('data-solar-wires','0');
  await drag(page,terminal(0),terminal(1));
  for (const [from,to] of [[1,2],[2,5],[5,4],[4,3]]) {
    await terminal(from).press('Enter');
    await terminal(to).press('Space');
  }
  await expect(lab).toHaveAttribute('data-solar-phase','cover');
  await expect(page.locator('#progress-text')).toContainText('已操作 0 / 6 步');
  await drag(page,lab.locator('[data-solar-cover]'),lab.locator('[data-solar-cover-target]'));
  await expect(lab).toHaveAttribute('data-solar-phase','done');
  await expect(page.locator('#progress-text')).toContainText('已操作 1 / 6 步');
});
