const {test, expect} = require('./local-site.cjs');

const selected = page => page.locator('[data-reading-panel]:visible');

test('在太陽能圖上追蹤直流變交流，無日照時路徑停止', async ({page, siteUrl}) => {
  await page.goto(new URL('solar/', siteUrl).href);
  const solar = page.locator('.inline-diagram');
  await expect(solar.locator('.inline-diagram-node svg')).toHaveCount(3);
  await solar.getByRole('button', {name:/太陽能板/}).press('Enter');
  await expect(solar).toHaveAttribute('data-playing', 'true');
  await expect(solar.locator('.inline-diagram-particle')).toHaveAttribute('visibility', 'visible');
  await expect(solar).toHaveAttribute('data-active-node', '1');
  await expect(solar).toHaveAttribute('data-active-node', '2');
  await expect(solar.getByRole('status')).toContainText('交流電經家居配電');
  await expect(page.locator('#lab')).toBeHidden();
  await expect(solar.locator('.inline-diagram-node.is-reached')).toHaveCount(3);
  await solar.getByRole('checkbox', {name:'有日照'}).uncheck();
  await expect(solar.getByRole('status')).toContainText('沒有輸出');
  await expect(solar.locator('.inline-diagram-wire.has-flow')).toHaveCount(0);
  await expect(solar.getByRole('button', {name:/屋企/})).not.toHaveClass(/is-reached/);
  await solar.getByRole('link', {name:'查看實驗詳解'}).click();
  await expect(page.locator('#lab')).toBeVisible();
  await expect(page.locator('#step-nav [aria-current="step"]')).toHaveAttribute('data-step', '3');
});

test('分支只走所選路徑，循環在減少動態效果下仍顯示完整結果', async ({page, siteUrl}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(new URL('finance/', siteUrl).href);
  const graphic = page.locator('.inline-diagram');
  await expect(graphic).toHaveAttribute('data-kind', 'branch');
  await graphic.locator('[data-diagram-node="0"]').click();
  await expect(graphic.getByRole('status')).toContainText('再點一個分支');
  await graphic.locator('[data-diagram-node="3"]').click();
  await expect(graphic).toHaveAttribute('data-playing', 'false');
  await expect(graphic.locator('[data-diagram-node="2"]')).not.toHaveClass(/is-reached/);
  await expect(graphic.locator('[data-diagram-node="3"]')).toHaveClass(/is-reached/);
  await expect(graphic.locator('.inline-diagram-wire.has-flow')).toHaveCount(2);
  await page.goto(new URL('software/', siteUrl).href);
  await expect(graphic).toHaveAttribute('data-kind', 'cycle');
  await graphic.locator('[data-diagram-node="1"]').click();
  await expect(graphic).toHaveAttribute('data-active-node', '1');
  await expect(graphic.getByRole('status')).toContainText('已完成一圈');
  await expect(graphic.locator('.inline-diagram-wire.has-flow')).toHaveCount(await graphic.locator('[data-diagram-node]').count());
});

test('停止圖解播放後可重播，發展里程碑仍可直接開啟', async ({page, siteUrl}) => {
  await page.goto(new URL('solar/', siteUrl).href);
  const graphic = page.locator('.inline-diagram');
  await graphic.locator('[data-diagram-node="0"]').click();
  await graphic.getByRole('button', {name:'停止播放'}).click();
  await expect(graphic).toHaveAttribute('data-playing', 'false');
  await expect(graphic.locator('.inline-diagram-particle')).toHaveAttribute('visibility', 'hidden');
  await graphic.getByRole('button', {name:'重播'}).click();
  await expect(graphic).toHaveAttribute('data-active-node', '2');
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
