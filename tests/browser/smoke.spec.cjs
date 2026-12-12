const {test, expect} = require('@playwright/test');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const industries = require('../../data/industries.json');

const pageUrl = (id, chapter = 'lab') => {
  const url = pathToFileURL(path.resolve(__dirname, '../..', id === 'chip' ? 'chip.html' : `${id}/index.html`));
  url.hash = chapter;
  return url.href;
};

test('37 個入門頁在手機寬度不裁切操作', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const {id} of industries) {
    await test.step(id, async () => {
      await page.goto(pageUrl(id, ''));
      await expect(page.locator('#reading-map')).toBeVisible();
      await expect(page.locator('#lab')).toBeHidden();
      const diagram = page.locator('.inline-diagram');
      const kind = await diagram.getAttribute('data-kind');
      expect(['flow','cycle','branch']).toContain(kind);
      const nodes = diagram.locator('[data-diagram-node]');
      const count = await nodes.count();
      expect([3, 4]).toContain(count);
      await nodes.nth(kind === 'branch' ? 2 : 0).click();
      await expect(diagram.locator('.inline-diagram-wire.has-flow').first()).toBeAttached();
      await expect(page.locator('#lab')).toBeHidden();
      const buttons = page.locator(id === 'chip' ? '.exploded-layer' : '.sector-overview-option');
      await expect(buttons).toHaveCount(4);
      if (id === 'chip') await page.waitForTimeout(300);
      const layout = await page.evaluate(selector => {
        const boxes = [...document.querySelectorAll(selector)].map(el => el.getBoundingClientRect());
        return {
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
          boxes: boxes.map(box => ({left:box.left, right:box.right, top:box.top, bottom:box.bottom, height:box.height}))
        };
      }, id === 'chip' ? '.exploded-layer' : '.sector-overview-option');
      expect(layout.overflow, `${id}: page overflows horizontally`).toBe(false);
      for (const box of layout.boxes) expect(box.height, `${id}: touch target too short`).toBeGreaterThanOrEqual(44);
      for (let i = 0; i < layout.boxes.length; i++) for (let j = i + 1; j < layout.boxes.length; j++) {
        const a = layout.boxes[i], b = layout.boxes[j];
        expect(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top, `${id}: touch targets overlap`).toBe(true);
      }
    });
  }
});

test('鍵盤完成手動操作後焦點移到可用按鈕', async ({page}) => {
  await page.goto(pageUrl('renewable'));
  await page.locator('[data-practice-item="0"]').press('Enter');
  const target = page.locator('[data-practice-drop="0"]');
  await expect(target).toBeFocused();
  await target.press('Enter');
  await expect(page.locator('[data-practice-reset]')).toBeFocused();
  await expect(page.locator('#progress-text')).toContainText('1 /');
});

test('36 個行業的特色情境可點圖操作、可解釋且手機不裁切', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const {id} of industries.filter(item => item.id !== 'chip')) {
    await test.step(id, async () => {
      await page.goto(pageUrl(id));
      const scene = await page.evaluate(() => window.SectorInteractions.scenes[window.SECTOR_DATA.id]);
      await page.locator(`[data-step="${scene.at}"]`).click();
      const lab = page.locator('#micro-lab');
      await expect(lab).toHaveAttribute('data-mode', scene.mode);
      if (scene.mode === 'assembly') {
        const parts = lab.locator('button[data-sim-graphic="part"]');
        await expect(parts).toHaveCount(3);
        await parts.nth(0).click();
        await parts.nth(1).click();
        await expect(page.locator('#progress-text')).toContainText('0 /');
        await parts.nth(2).click();
      } else if (scene.mode === 'sequence') {
        const nodes = lab.locator('button[data-sim-graphic="order"]');
        await nodes.nth(0).click();
        await nodes.nth(1).click();
        await expect(page.locator('#progress-text')).toContainText('0 /');
        await lab.locator('[data-sim-check]').click();
      } else if (scene.mode === 'tune') {
        await lab.locator('button[data-sim-graphic="tune"][data-sim-tune="2"]').click();
      } else {
        const choice = lab.locator('button[data-sim-graphic="choice"][data-sim-choice="1"]');
        await choice.focus();
        await choice.press('Enter');
        await expect(choice).toBeFocused();
      }
      await expect(page.locator('#progress-text')).toContainText('1 /');
      await expect(lab.locator('.sector-sim-result')).not.toContainText('選擇或調整後');
      const layout = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        gap: document.querySelector('.visual-caption').getBoundingClientRect().top - document.querySelector('#micro-lab .micro-note').getBoundingClientRect().bottom,
        animation: getComputedStyle(document.querySelector('.sector-sim-marker')).animationName
      }));
      expect(layout.overflow, `${id}: horizontal overflow`).toBe(false);
      expect(layout.gap, `${id}: caption overlap`).toBeGreaterThanOrEqual(8);
      expect(layout.animation, `${id}: reduced motion`).toBe('none');
    });
  }
});

test('特色實驗由操作觸發動畫，完成後保留解說', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(pageUrl('solar'));
  await page.locator('[data-step="4"]').click();
  await page.locator('[data-sim-choice="0"]').click();
  const stage = page.locator('.sector-sim-stage');
  const marker = page.locator('.sector-sim-marker');
  expect(await marker.evaluate(element => element.getAnimations().length)).toBeGreaterThan(0);
  await expect(page.locator('#progress-text')).toContainText('1 / 6');
  await page.waitForTimeout(1300);
  await expect(page.locator('.sector-sim-result')).toContainText('逆變器');
  await page.locator('[data-sim-reset]').click();
  await expect(page.locator('#progress-text')).toContainText('1 / 6');
  await page.locator('[data-sim-choice="1"]').click();
  await expect(stage).toHaveAttribute('data-bypass', 'true');
  await expect(stage.locator('[data-sim-node="1"]')).not.toHaveClass(/is-chosen/);
});

test('排序情境重排後保持鍵盤焦點', async ({page}) => {
  await page.goto(pageUrl('biopharma'));
  await page.locator('[data-step="2"]').click();
  const down = page.locator('[data-sim-move="1:1"]');
  await down.focus();
  await down.press('Enter');
  await expect(down).toBeFocused();
  await down.press('Enter');
  await expect(page.locator('[data-sim-move="1:-1"]')).toBeFocused();
  await expect(page.locator('#progress-text')).toContainText('0 / 6');
});

test('跳到最後一題不能略過其餘題目完成測驗', async ({page}) => {
  await page.goto(pageUrl('renewable', 'quiz'));
  await page.locator('.quiz-progress-dot').last().click();
  await page.locator('input[name="final-quiz-answer"]').first().check();
  await page.locator('[data-quiz-action="next"]').click();
  await expect(page.locator('#quiz-score')).toBeEmpty();
  await expect(page.locator('.quiz-progress-top')).toContainText('第 1 / 6 題');
});

test('手機可用鍵盤完成光刻四階段，顯影後才記錄完成', async ({page}) => {
  await page.goto(pageUrl('chip'));
  await page.locator('[data-step="2"]').click();
  const lab = page.locator('#micro-lab');
  await expect(lab).toHaveAttribute('data-stage', 'uncoated');
  await lab.locator('[data-micro-action="develop"]').click();
  await expect(lab.locator('output')).toContainText('請先完成對準及曝光');
  const slider = lab.locator('input[type=range]');
  await slider.focus();
  for (let i = 0; i < 6; i++) await slider.press('ArrowLeft');
  await expect(slider).toHaveAttribute('aria-valuetext', '對位偏移 0 格');
  await lab.locator('[data-micro-action="coat"]').click();
  await lab.locator('[data-micro-action="expose"]').click();
  await expect(lab).toHaveAttribute('data-stage', 'exposed');
  await expect(page.locator('#progress-text')).toContainText('0 / 10');
  const develop = lab.locator('[data-micro-action="develop"]');
  await develop.click();
  await expect(lab).toHaveAttribute('data-stage', 'developed');
  await expect(page.locator('#progress-text')).toContainText('1 / 10');
  await expect(develop).toBeFocused();
  await expect(lab.locator('.litho-resist-pattern')).toHaveCSS('opacity', '1');
  const noteGap = await page.evaluate(() => document.querySelector('.visual-caption').getBoundingClientRect().top - document.querySelector('.micro-note').getBoundingClientRect().bottom);
  expect(noteGap).toBeGreaterThanOrEqual(8);
  await page.locator('#studio-theme').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(overflow).toBe(false);
  await lab.locator('[data-micro-action="reset"]').click();
  await expect(lab).toHaveAttribute('data-stage', 'uncoated');
  await expect(page.locator('#progress-text')).toContainText('1 / 10');
  await page.emulateMedia({reducedMotion:'reduce'});
  await lab.locator('[data-micro-action="replay"]').click();
  await expect(lab).toHaveAttribute('data-stage', 'developed');
  await expect(page.locator('#progress-text')).toContainText('1 / 10');
});

test('減少動態效果時可立即完成示範，切換工序會停止播放', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(pageUrl('chip'));
  await page.locator('[data-step="2"]').click();
  await page.locator('#action-button').click();
  await expect(page.locator('#micro-lab')).toHaveAttribute('data-stage', 'developed');
  await expect(page.locator('#progress-text')).toContainText('1 / 10');
  await expect(page.locator('.litho-resist-pattern')).toHaveCSS('opacity', '1');
  expect(await page.locator('.litho-diagram').evaluate(el => el.getAnimations().length)).toBe(0);

  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.reload();
  await page.locator('[data-step="2"]').click();
  await page.locator('#action-button').click();
  await page.locator('[data-step="3"]').click();
  await page.waitForTimeout(3800);
  await expect(page.locator('[data-step="3"]')).toHaveAttribute('aria-current', 'step');
  await expect(page.locator('#progress-text')).toContainText('0 / 10');

  await page.locator('[data-step="2"]').click();
  await page.locator('#action-button').click();
  await expect(page.locator('#micro-lab')).toHaveAttribute('data-stage', 'developed', {timeout:5000});
  await expect(page.locator('#progress-text')).toContainText('1 / 10');
});

test('十個晶片工序都可逐階段點圖並顯示可見結果', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(pageUrl('chip'));
  for (let index = 0; index < 10; index++) {
    await page.locator(`[data-step="${index}"]`).click();
    const lab = page.locator('#micro-lab');
    await expect(lab.locator('.micro-phase')).toHaveCount(index === 2 ? 4 : 3);
    const before = await lab.locator('.micro-preview-art').innerHTML();
    const graphic = lab.getByRole('button').and(lab.locator('[data-chip-graphic]'));
    await graphic.focus();
    const presses = index === 2 ? 4 : index === 7 ? 3 : 2;
    for (let press = 1; press <= presses; press++) {
      await graphic.press('Enter');
      if (press < presses) await expect(page.locator('#progress-text')).toContainText(`${index} / 10`);
    }
    await expect(graphic).toBeFocused();
    await expect(page.locator('#progress-text')).toContainText(`${index + 1} / 10`);
    await expect(lab.locator('output')).toHaveAttribute('aria-live', 'polite');
    await expect(lab.locator('.micro-phase.is-done')).toHaveCount(index === 2 ? 4 : 3);
    if (index === 2) await expect(lab.locator('.litho-resist-pattern')).toHaveCSS('opacity', '1');
    else expect(await lab.locator('.micro-preview-art').innerHTML(), `step ${index + 1} must change`).not.toBe(before);
    const gap = await page.evaluate(() => document.querySelector('.visual-caption').getBoundingClientRect().top - document.querySelector('.micro-note').getBoundingClientRect().bottom);
    expect(gap, `step ${index + 1} caption overlaps`).toBeGreaterThanOrEqual(8);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)).toBe(false);
});

test('滑桿可手動完成，播放中轉步會取消動畫', async ({page}) => {
  await page.goto(pageUrl('chip'));
  await page.locator('[data-step="3"]').click();
  const slider = page.locator('#micro-lab input[type=range]');
  await slider.focus();
  await slider.press('End');
  await expect(page.locator('#progress-text')).toContainText('1 / 10');
  await expect(slider).toBeFocused();
  await page.locator('[data-step="0"]').click();
  await page.locator('#action-button').click();
  await expect.poll(async () => Number(await page.locator('#micro-lab input[type=range]').inputValue())).toBeGreaterThan(0);
  await page.locator('[data-step="1"]').click();
  await page.waitForTimeout(3400);
  await expect(page.locator('#progress-text')).toContainText('1 / 10');
  await expect(page.locator('[data-step="0"]')).toHaveAttribute('aria-label', /未完成/);
});
