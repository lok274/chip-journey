const {test, expect} = require('./local-site.cjs');

test('專業案例可用鍵盤作答、改選，換科後各自獨立', async ({page, siteUrl}) => {
  await page.setViewportSize({width:320,height:800});
  await page.goto(new URL('subjects.html?industry=chip&level=professional#subject-1', siteUrl).href);
  const panel = page.locator('#subject-1 .subject-professional');
  await panel.locator('summary').press('Enter');
  const submit = panel.getByRole('button', {name:'查看判斷解析'});
  const feedback = panel.getByRole('status');
  const radios = panel.getByRole('radio');
  await submit.press('Enter');
  await expect(feedback).toBeEmpty();
  await radios.nth(0).press('Space');
  await submit.press('Enter');
  await expect(feedback).toContainText('另一個合理估計已跨越門檻');
  await radios.nth(0).press('ArrowDown');
  await expect(radios.nth(1)).toBeChecked();
  await expect(feedback).toBeEmpty();
  await submit.press('Enter');
  await expect(feedback).toContainText('下一步');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.locator('#catalog-theme').click();
  await expect(feedback).toContainText('下一步');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.locator('.reading-map-toolbar select').selectOption('subject-2');
  const nextPanel = page.locator('#subject-2 .subject-professional');
  await nextPanel.locator('summary').press('Enter');
  await expect(nextPanel.getByRole('radio', {checked:true})).toHaveCount(0);
  await expect(nextPanel.getByRole('status')).toBeEmpty();
});

test('五個程度的課節都有可讀圖解，手機切換學科沒有水平裁切', async ({page, siteUrl}) => {
  for (const level of ['basic','intermediate','advanced','university','professional']) {
    await page.goto(new URL(`subjects.html?industry=solar&level=${level}#subject-1`, siteUrl).href);
    await expect(page.locator('#subject-1')).toBeVisible();
    if (level === 'basic') await expect(page.locator('#subject-1 .subject-experiment-stage')).toBeVisible();
    else await expect(page.locator('#subject-1 .subject-exploration .subject-concept-diagram[role="group"]')).toHaveAttribute('aria-label', /.+互動圖解/);
    await expect(page.locator('#subject-1 .subject-concept-caption')).toContainText('讀圖重點');
    expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(390);
    await page.locator('.reading-map-toolbar select').selectOption('subject-2');
    await expect(page.locator('#subject-2')).toBeVisible();
    await expect(page.locator('#subject-1')).toBeHidden();
    expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(390);
  }
});

test('深色模式的圖解文字及線條仍可辨識', async ({page, siteUrl}) => {
  await page.goto(new URL('subjects.html?industry=chip&level=basic#subject-1', siteUrl).href);
  await page.locator('#catalog-theme').click();
  const colors = await page.locator('#subject-1 .subject-experiment-node').first().evaluate(node => {
    const style = getComputedStyle(node);
    return {text:style.color,border:style.borderTopColor,background:style.backgroundColor};
  });
  expect(colors.text).not.toBe(colors.background);
  expect(colors.border).not.toBe(colors.background);
});

test('原創影片按播放才載入，有繁體字幕與文字稿；換學科便停止', async ({page, siteUrl}) => {
  const mediaRequests = [];
  page.on('request', request => { if (request.url().endsWith('/solar.mp4')) mediaRequests.push(request.url()); });
  await page.goto(new URL('subjects.html?industry=solar&level=basic#subject-1', siteUrl).href);
  await expect(page.locator('#subject-1 .subject-video')).toBeVisible();
  expect(mediaRequests).toHaveLength(0);
  await expect(page.locator('#subject-1 .subject-video-transcript')).toContainText('光伏電池');
  await page.getByRole('button', {name:/播放影片：光能/}).click();
  await expect(page.locator('#subject-1 video')).toBeVisible();
  await expect(page.locator('#subject-1 video track[kind="captions"][srclang="zh-Hant"]')).toHaveCount(1);
  await expect.poll(() => mediaRequests.length).toBeGreaterThan(0);
  await page.locator('.reading-map-toolbar select').selectOption('subject-2');
  await expect(page.locator('#subject-1 video')).toHaveCount(0);
  await expect(page.locator('#subject-1 .subject-video-play')).not.toHaveAttribute('hidden', '');
});

test('大學程度的新影片亦提供字幕、逐字稿並按播放載入', async ({page, siteUrl}) => {
  const mediaRequests=[];
  page.on('request',request=>{if(request.url().endsWith('/lesson-chip-university-0.mp4'))mediaRequests.push(request.url());});
  await page.goto(new URL('subjects.html?industry=chip&level=university#subject-1',siteUrl).href);
  const section=page.locator('#subject-1 .subject-video');
  await expect(section).toBeVisible();
  expect(mediaRequests).toHaveLength(0);
  await expect(section.locator('.subject-video-transcript')).toContainText('核心概念');
  await section.getByRole('button',{name:/播放影片/}).click();
  await expect(section.locator('video track[kind="captions"][srclang="zh-Hant"]')).toHaveCount(1);
  await expect.poll(()=>mediaRequests.length).toBeGreaterThan(0);
});

test('外部影片按播放才建立播放器，並保留原片連結', async ({page, siteUrl}) => {
  const thirdPartyRequests = [];
  await page.route('https://www.youtube-nocookie.com/**', async route => {
    thirdPartyRequests.push(route.request().url());
    await route.fulfill({status:200,contentType:'text/html',body:'<!doctype html><title>video test</title>'});
  });
  await page.goto(new URL('subjects.html?industry=networks&level=basic#subject-3', siteUrl).href);
  const section = page.locator('#subject-3 .subject-video');
  await expect(section).toBeVisible();
  expect(thirdPartyRequests).toHaveLength(0);
  await expect(section.getByRole('link', {name:'在原網站開啟影片'})).toHaveAttribute('href',/^https:\/\/www\.youtube\.com\/watch/);
  await section.getByRole('button', {name:/播放影片/}).press('Enter');
  await expect(section.locator('iframe')).toHaveAttribute('src',/youtube-nocookie\.com\/embed/);
  await expect.poll(() => thirdPartyRequests.length).toBeGreaterThan(0);
  await page.locator('.reading-map-toolbar select').selectOption('subject-1');
  await expect(section.locator('iframe')).toHaveCount(0);
});
