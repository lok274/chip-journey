const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const manifest = require('../data/industries.json');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const pages = ['index.html', ...manifest.filter(item => item.id !== 'chip').map(item => path.join(item.id, 'index.html'))];

assert.equal(pages.length, 37, '應有 37 個互動入口頁');
for (const page of pages) {
  const html = read(page);
  assert.ok(html.includes('<section class="hero" id="top">') && html.includes('id="learning-path"'), `${page}: 應保留 Hero 與學習路線`);
  assert.match(html, /id="studio-search"[\s\S]*?aria-hidden="true">⌕/, `${page}: 搜尋圖示應標示為裝飾`);
  assert.match(html, /class="quiz-symbol" aria-hidden="true"/, `${page}: 測驗圖示應標示為裝飾`);
}

const theme = read('studio-theme.css');
assert.match(read('studio-play.js'), /hero\.before\(path\)/, '精簡學習路線應在 Hero 前');
assert.match(read('studio-play.css'), /\.hero-art > \.exploded-view \{ width: 100%; max-width: 100%/, '首屏拆解圖應填滿畫布');
assert.match(read('studio-play.css'), /\.visual-caption \{ position: relative; left: 0; right: 0; width: 100%/, '畫布標註不得向右偏出');
assert.match(theme, /\.quiz-card-question[^}]*\{[^}]*color:\s*var\(--studio-text\)/, '淺色主題應為測驗題目設定文字色');
assert.match(theme, /\.lab-main[^}]*min-width:\s*0/, 'lab-main 應可縮小');
assert.match(theme, /\.process-content[^}]*min-width:\s*0/, 'process-content 應可縮小');
assert.match(theme, /\.process-detail[^}]*min-width:\s*0/, 'process-detail 應可縮小');
assert.match(theme, /\.step-nav\s*\{[^}]*overflow-x:\s*auto/, '只有步驟列負責水平捲動');
assert.match(theme, /\.lab-tabs\s*\{[^}]*overflow:\s*hidden/, '分頁不應把父容器撐出畫面');
assert.match(theme, /html\[data-theme=dark\] \.visual-stage/, '深色模式應有深色實驗室畫布');
assert.match(theme, /\.industry-grid, \.knowledge-grid\s*\{[^}]*align-items:\s*start/, '卡片 Grid 不應強制等高');
assert.match(theme, /\.studio-sidebar-body::-webkit-scrollbar\s*\{[^}]*width:\s*7px/, '側欄應使用細捲軸');
assert.ok(theme.lastIndexOf('.studio-progress { display: none; }') > theme.lastIndexOf('.studio-progress { display: inline-flex; }'), '手機頁首不可被進度點撐闊');
assert.match(theme, /\.studio-search span:not\(\[aria-hidden\]\), \.studio-theme-toggle span \{ display: none; \}/, '手機搜尋按鈕應保留圖示');
assert.match(theme, /--studio-focus:\s*#2563eb/, '淺色焦點色應使用品牌藍');
assert.match(theme, /\.final-quiz\s*\{\s*position:\s*sticky|\.final-quiz \{ position: sticky/, '桌面測驗卡應可固定閱讀');
assert.match(read('industry-ui.js'), /coverage-grid[\s\S]*Array\.from\(\{ length: 10 \}/, '半導體產業卡應有 10 格工序覆蓋條');
assert.match(read('quiz-ui.js'), /quiz-progress-dots/, '測驗應顯示題號狀態點');
assert.match(read('app.js'), /renderMicroLab|quick-next|term-popover/, '半導體實驗室應有微互動、下一步及術語提示');
assert.match(read('sector-app.js'), /coverage-grid|term-popover/, '跨行業頁應沿用覆蓋條及術語提示');

assert.doesNotMatch(read('upgrades.css'), /outline:\s*3px solid #ffbb4f/, '搜尋欄不應使用低對比橙色焦點框');
assert.doesNotMatch(read('quiz-ui.css'), /outline:\s*3px solid #ffbb4f/, '測驗選項不應使用低對比橙色焦點框');
assert.doesNotMatch(read('app.js'), /操作完成！.*summary/, '半導體完成回饋不應重複步驟摘要');
assert.doesNotMatch(read('sector-app.js'), /操作完成！.*summary/, '行業完成回饋不應重複步驟摘要');
assert.match(read('index.html'), /開始製作晶片\s*<span aria-hidden="true">↓<\/span>/, '頁內主 CTA 應使用向下箭頭');
console.log('通過：37 個入口頁的首屏層級、手機寬度、對比度、焦點樣式、深色畫布與裝飾性符號檢查。');
