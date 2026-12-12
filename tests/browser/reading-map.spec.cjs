const {test, expect} = require('./local-site.cjs');

const selected = page => page.locator('[data-reading-panel]:visible');

test('可用圖像直接開啟工序或發展里程碑', async ({page, siteUrl}) => {
  await page.goto(new URL('solar/', siteUrl).href);
  const solar = page.locator('.reading-preview-strip');
  await expect(solar.locator('svg')).toHaveCount(3);
  await expect(solar).toHaveClass(/reading-preview-flow/);
  await solar.locator('a').nth(1).press('Enter');
  await expect(page.locator('#lab')).toBeVisible();
  await expect(page.locator('#step-nav [aria-current="step"]')).toHaveAttribute('data-step', '4');
  await page.goto(new URL('finance/', siteUrl).href);
  await expect(page.locator('.reading-preview-strip svg')).toHaveCount(3);
  await expect(page.locator('.reading-preview-strip')).not.toHaveClass(/reading-preview-flow/);
  await page.goto(new URL('solar/development.html', siteUrl).href);
  await page.locator('.reading-preview-timeline a').last().click();
  await expect(page.locator('#dev-history')).toBeVisible();
  await expect(page.locator('#dev-history [data-milestone][aria-pressed="true"]')).toHaveText('2018');
});

test('目錄只開一個分類，返回與直接網址定位一致', async ({page, siteUrl}) => {
  await page.goto(new URL('catalog.html', siteUrl).href);
  await expect(selected(page)).toHaveCount(1);
  await expect(page.locator('.catalog-major:visible')).toHaveCount(0);
  await page.locator('#reading-map a[href="#major-engineering"]').press('Enter');
  await expect(selected(page)).toHaveCount(1);
  await expect(page.locator('#major-engineering')).toBeFocused();
  await expect(page.locator('.catalog-major:visible')).toHaveCount(1);
  await page.goBack();
  await expect(page.locator('#reading-map')).toBeVisible();
  await page.goForward();
  await expect(page.locator('#major-engineering')).toBeVisible();
  await page.locator('.reading-map-toolbar select').selectOption('ready-heading');
  await expect(page.locator('.catalog-ready:visible')).toHaveCount(37);
  await page.reload();
  await expect(page.locator('#ready-heading')).toBeVisible();
  await expect(selected(page)).toHaveCount(1);
});

test('術語和測驗分開，切換章節保留答案與術語搜尋', async ({page, siteUrl}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(new URL('chip.html#quiz', siteUrl).href);
  const answer = page.locator('input[name="final-quiz-answer"]').first();
  await answer.check();
  await expect(page.locator('#knowledge')).toBeHidden();
  await page.locator('#studio-search').click();
  const search = page.locator('#glossary-search');
  await expect(search).toBeFocused();
  await expect(page.locator('#quiz')).toBeHidden();
  await search.fill('晶片');
  await page.locator('.reading-map-toolbar select').selectOption('quiz');
  await expect(answer).toBeChecked();
  await page.goBack();
  await expect(search).toHaveValue('晶片');
  await expect(selected(page)).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('舊專題引用、深入圖解與學科程度能直接定位', async ({page, siteUrl}) => {
  await page.goto(new URL('solar/development.html#industry-angles', siteUrl).href);
  await expect(selected(page)).toHaveCount(1);
  await expect(page.locator('#industry-angles')).toBeVisible();
  await expect(page.locator('#dev-history')).toBeHidden();
  await page.locator('.reading-map-toolbar select').selectOption('dev-history');
  const citation = page.locator('#dev-history a[href^="#dev-source-"]').first();
  const citationId = await citation.getAttribute('href');
  await citation.click();
  await expect(page.locator(citationId)).toBeFocused();
  await expect(selected(page)).toHaveCount(1);
  await page.goBack();
  await expect(page.locator('#dev-history')).toBeVisible();
  await page.goto(new URL('solar/deep.html', siteUrl).href);
  await expect(page.locator('#reading-map #deep-diagram')).toBeVisible();
  await expect(page.locator('#deep-section-1')).toBeHidden();
  await page.locator('#reading-map a[href="#deep-section-1"]').click();
  await expect(page.locator('#deep-section-1')).toBeVisible();
  await expect(selected(page)).toHaveCount(1);
  await page.goto(new URL('subjects.html?industry=solar&level=university#subject-2', siteUrl).href);
  await expect(page.locator('#subject-2')).toBeVisible();
  await expect(page.locator('#subject-1')).toBeHidden();
  await expect(page.locator('.subject-levels [aria-current="page"]')).toContainText('大學');
  await page.locator('.reading-map-toolbar a').click();
  await expect(page.locator('#reading-map .reading-map-grid a[href^="#subject-"]')).toHaveCount(3);
});

test('五種頁型在手機的圖解按鈕可用，預設只展示圖解', async ({page, siteUrl}) => {
  for (const route of ['catalog.html', 'solar/', 'solar/development.html', 'solar/deep.html', 'subjects.html?industry=solar&level=basic']) {
    await page.goto(new URL(route, siteUrl).href);
    await expect(page.locator('#reading-map')).toBeVisible();
    await expect(selected(page)).toHaveCount(1);
    const layout = await page.locator('#reading-map').evaluate(map => ({
      fits: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
      targets: [...map.querySelectorAll('.reading-map-grid a, .reading-map-grid summary')].filter(item => item.getClientRects().length)
        .map(item => item.getBoundingClientRect().height)
    }));
    expect(layout.fits, route).toBe(true);
    expect(layout.targets.length, route).toBeGreaterThan(0);
    expect(Math.min(...layout.targets), route).toBeGreaterThanOrEqual(44);
  }
});
