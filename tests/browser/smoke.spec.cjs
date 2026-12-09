const {test, expect} = require('@playwright/test');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const industries = require('../../data/industries.json');

const pageUrl = id => pathToFileURL(path.resolve(__dirname, '../..', id === 'chip' ? 'chip.html' : `${id}/index.html`)).href;

test('37 個入門頁在手機寬度不裁切操作', async ({page}) => {
  for (const {id} of industries) {
    await test.step(id, async () => {
      await page.goto(pageUrl(id));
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

test('鍵盤操作結果後仍留在按鈕上', async ({page}) => {
  await page.goto(pageUrl('renewable'));
  const result = page.locator('[data-sector-view="after"]');
  await result.focus();
  await page.keyboard.press('Enter');
  await expect(result).toBeFocused();
  await expect(page.locator('#progress-text')).toContainText('1 /');
});

test('跳到最後一題不能略過其餘題目完成測驗', async ({page}) => {
  await page.goto(pageUrl('renewable'));
  await page.locator('.quiz-progress-dot').last().click();
  await page.locator('input[name="final-quiz-answer"]').first().check();
  await page.locator('[data-quiz-action="next"]').click();
  await expect(page.locator('#quiz-score')).toBeEmpty();
  await expect(page.locator('.quiz-progress-top')).toContainText('第 1 / 6 題');
});
