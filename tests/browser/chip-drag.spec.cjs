const {test, expect} = require('@playwright/test');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

const url = pathToFileURL(path.resolve(__dirname, '../../chip.html'));
url.hash = 'lab';

async function diagramPoints(page, from, to) {
  const svg = page.locator('.micro-preview-art svg');
  await svg.scrollIntoViewIfNeeded();
  const box = await svg.boundingBox();
  return [from, to].map(([x, y]) => ({
    x:box.x + x * box.width / 360,
    y:box.y + y * box.height / 190
  }));
}

async function drag(page, from, to, during) {
  const [start, end] = await diagramPoints(page, from, to);
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y, {steps:8});
  if (during) await during();
  await page.mouse.up();
}

test.beforeEach(async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(url.href);
});

test('晶圓先拖線鋸切開，再拉出薄片才算完成，薄膜厚度要符合目標', async ({page}) => {
  const lab = page.locator('#micro-lab');
  const progress = page.locator('#progress-text');
  const slider = lab.locator('input[type=range]');
  await drag(page, [210, 44], [210, 158]);
  await expect(slider).toHaveValue('67');
  await expect(progress).toContainText('0 / 10');
  await drag(page, [230, 100], [285, 100], async () => {
    await expect(slider).toHaveValue('95');
    await expect(progress).toContainText('0 / 10');
  });
  await expect(progress).toContainText('1 / 10');
  await page.locator('#step-nav [data-step="1"]').click();
  await drag(page, [180, 30], [180, 115]);
  await expect(lab.locator('output')).toContainText('過厚');
  await expect(progress).toContainText('1 / 10');
  await drag(page, [180, 93], [180, 60]);
  await expect(lab.locator('output')).toContainText('示意最佳區間');
  await expect(progress).toContainText('2 / 10');
});

test('在光刻圖上拖光罩對位，再完成曝光同顯影', async ({page}) => {
  const lab = page.locator('#micro-lab');
  const progress = page.locator('#progress-text');
  await page.locator('#step-nav [data-step="2"]').click();
  await lab.locator('[data-micro-action="coat"]').click();
  await lab.locator('[data-micro-action="expose"]').click();
  await expect(lab.locator('output')).toContainText('把對位偏移調至 0');
  await drag(page, [189, 42], [171, 42]);
  await expect(lab.locator('input[type=range]')).toHaveValue('0');
  await expect(progress).toContainText('0 / 10');
  await lab.locator('[data-micro-action="expose"]').click();
  await expect(lab).toHaveAttribute('data-stage', 'exposed');
  await expect(progress).toContainText('0 / 10');
  await lab.locator('[data-micro-action="develop"]').click();
  await expect(progress).toContainText('1 / 10');
});

test.describe('觸控', () => {
  test.use({hasTouch:true, isMobile:true});

  test('手指拖外殼放下才完成，取消觸控回到原位', async ({page}) => {
    const lab = page.locator('#micro-lab');
    const slider = lab.locator('input[type=range]');
    const progress = page.locator('#progress-text');
    await page.locator('#step-nav [data-step="8"]').click();
    await expect(lab.locator('.micro-preview-art')).toHaveCSS('touch-action', 'none');
    const [start, end] = await diagramPoints(page, [178, 24], [178, 76]);
    const client = await page.context().newCDPSession(page);
    const touch = (type, point) => client.send('Input.dispatchTouchEvent', {type, touchPoints:point ? [point] : []});

    await touch('touchStart', start);
    await touch('touchMove', end);
    await expect(slider).toHaveValue('100');
    await expect(progress).toContainText('0 / 10');
    await touch('touchCancel');
    await expect(slider).toHaveValue('0');
    await expect(progress).toContainText('0 / 10');

    await touch('touchStart', start);
    await touch('touchMove', end);
    await touch('touchEnd');
    await expect(progress).toContainText('1 / 10');
  });
});
