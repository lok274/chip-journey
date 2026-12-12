const {test, expect} = require('./local-site.cjs');

const lessonUrl = (siteUrl, industry, subject = 1) => new URL(`subjects.html?industry=${industry}&level=basic#subject-${subject}`, siteUrl).href;

test('預測、切換條件、解釋和印章可重玩與清除', async ({page, siteUrl}) => {
  await page.goto(lessonUrl(siteUrl, 'solar'));
  const stage = page.locator('#subject-1 .subject-experiment-stage');
  await expect(stage).toBeVisible();
  await expect(stage.locator('.subject-experiment-controls')).toBeHidden();
  await stage.locator('.subject-experiment-prediction input').first().check();
  await stage.getByRole('button', {name:'記低預測，開始實驗'}).click();
  await expect(stage.locator('.subject-experiment-controls')).toBeVisible();
  await stage.locator('.subject-experiment-action').first().press('Enter');
  await expect(stage).toHaveAttribute('data-flow-strength', 'normal');
  await expect(stage.locator('.subject-experiment-reason')).toBeHidden();
  await stage.locator('.subject-experiment-action').last().click();
  await expect(stage).toHaveAttribute('data-flow-strength', 'weak');
  await expect(stage.locator('.subject-experiment-reason')).toBeVisible();
  const correct = await page.evaluate(() => window.SubjectExperiments.solar.reason.correct);
  await stage.locator(`.subject-experiment-reason input[value="${correct === 0 ? 1 : 0}"]`).check();
  await stage.getByRole('button', {name:'解釋原因，領取印章'}).click();
  await expect(stage.locator('.subject-experiment-completion')).toBeHidden();
  await stage.locator(`.subject-experiment-reason input[value="${correct}"]`).check();
  await stage.getByRole('button', {name:'解釋原因，領取印章'}).click();
  await expect(stage.locator('.subject-experiment-completion')).toBeVisible();
  await expect(page.locator('.subject-stamp-summary')).toContainText('1 / 555');
  await stage.getByRole('button', {name:'重新探索'}).click();
  await expect(stage.locator('.subject-experiment-prediction')).toBeVisible();
  await expect(stage.locator('.subject-experiment-completion')).toBeVisible();
  await stage.locator('.subject-experiment-prediction input').first().check();
  await stage.getByRole('button', {name:'記低預測，開始實驗'}).click();
  await stage.locator('.subject-experiment-action').first().click();
  await stage.locator('.subject-experiment-action').last().click();
  await expect(stage.locator('.subject-experiment-reason')).toBeVisible();
  await page.reload();
  await expect(page.locator('.subject-stamp-summary')).toContainText('1 / 555');
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', {name:'清除已收集印章'}).click();
  await expect(page.locator('.subject-stamp-summary')).toContainText('0 / 555');
  await expect(page.locator('.subject-experiment-completion')).toBeHidden();
});

test('各行業按學科課題展示一幅實驗，關鍵圖形跟操作改變', async ({page, siteUrl}) => {
  for (const [industry, subject, scene] of [
    ['aerospace', 1, '.scene-forces'], ['media', 3, '.scene-media'],
    ['advertising', 3, '.scene-advertising'], ['medical-devices', 1, '.scene-thermometer'],
    ['accounting', 2, '.scene-balance']
  ]) {
    await page.goto(lessonUrl(siteUrl, industry, subject));
    const stage = page.locator(`#subject-${subject} .subject-experiment-stage`);
    await expect(page.locator('.subject-experiment-stage')).toHaveCount(1);
    await stage.locator('.subject-experiment-prediction input').first().check();
    await stage.getByRole('button', {name:'記低預測，開始實驗'}).click();
    if (await stage.locator('.subject-experiment-action').count()) await stage.locator('.subject-experiment-action').first().click();
    else await stage.locator('.subject-experiment-controls fieldset input').first().check();
    await expect(stage.locator(scene)).toBeVisible();
  }
  await page.goto(lessonUrl(siteUrl, 'ev', 2));
  const ev = page.locator('#subject-2 .subject-experiment-stage');
  await ev.locator('.subject-experiment-prediction input').first().check();
  await ev.getByRole('button', {name:'記低預測，開始實驗'}).click();
  await ev.locator('.subject-experiment-action').first().click();
  await expect(ev.locator('.subject-experiment-token')).toHaveCount(2);
  await expect(ev.locator('.subject-experiment-line.lane-1')).not.toHaveCount(0);
});

test('手機切換學科再放大視窗後，圖形與 token 仍對齊', async ({page, siteUrl}) => {
  await page.goto(lessonUrl(siteUrl, 'solar'));
  const stage = page.locator('#subject-1 .subject-experiment-stage');
  await stage.locator('.subject-experiment-prediction input').first().check();
  await stage.getByRole('button', {name:'記低預測，開始實驗'}).click();
  await stage.locator('.subject-experiment-action').first().click();
  await expect(stage.locator('.subject-experiment-line')).not.toHaveCount(0);
  const beforeResize = await stage.locator('.subject-experiment-lines').getAttribute('viewBox');
  await page.locator('.reading-map-toolbar select').selectOption('subject-2');
  await expect(stage.locator('.subject-experiment-token')).toHaveCount(0);
  await expect(page.locator('#subject-2 .subject-exploration .subject-concept-diagram[role="group"]')).toBeVisible();
  await page.setViewportSize({width:1200,height:844});
  await page.locator('.reading-map-toolbar select').selectOption('subject-1');
  await expect(stage).toBeVisible();
  await expect(stage.locator('.subject-experiment-token')).toHaveCount(1);
  const box = await stage.locator('.subject-experiment-graphic').boundingBox();
  await expect.poll(async () => {
    const viewBox = await stage.locator('.subject-experiment-lines').getAttribute('viewBox');
    return Number(viewBox.split(' ')[2]);
  }).toBeCloseTo(box.width, 0);
  await expect(stage.locator('.subject-experiment-lines')).not.toHaveAttribute('viewBox', beforeResize);
  await page.setViewportSize({width:390,height:844});
  await expect.poll(async () => {
    const viewBox = await stage.locator('.subject-experiment-lines').getAttribute('viewBox');
    const width = await stage.locator('.subject-experiment-graphic').evaluate(node => node.getBoundingClientRect().width);
    return Math.abs(Number(viewBox.split(' ')[2]) - width);
  }).toBeLessThan(1);
  await page.locator('#catalog-theme').click();
  const colors = await stage.locator('.subject-experiment-node').first().evaluate(node => {
    const style = getComputedStyle(node);
    return [style.color, style.backgroundColor];
  });
  expect(colors[0]).not.toBe(colors[1]);
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(390);
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(390);
});
