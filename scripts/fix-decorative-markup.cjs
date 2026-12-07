const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const files = [path.join(root, 'index.html')].concat(
  fs.readdirSync(root, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && fs.existsSync(path.join(root, entry.name, 'index.html')))
    .map(entry => path.join(root, entry.name, 'index.html'))
);

for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  html = html
    .replace(/aria-label="開啟學習選單">☰<\/button>/g, 'aria-label="開啟學習選單"><span aria-hidden="true">☰</span></button>')
    .replace(/aria-label="搜尋術語">⌕ <span>/g, 'aria-label="搜尋術語"><span aria-hidden="true">⌕</span> <span>')
    .replace(/aria-label="切換深色模式">☾ <span/g, 'aria-label="切換深色模式"><span aria-hidden="true">☾</span> <span')
    .replace(/<nav class="studio-nav"[\s\S]*?<\/nav>/g, block => block.replace(/<span>(✦|✧)<\/span>/g, '<span aria-hidden="true">$1</span>'))
    .replace(/<span class="quiz-symbol">✦<\/span>/g, '<span class="quiz-symbol" aria-hidden="true">✦</span>')
    .replace(/<span>✦ 適合零基礎學習<\/span>/g, '<span><span aria-hidden="true">✦</span> 適合零基礎學習</span>')
    .replace(/<span>✦ 互動圖解與練習<\/span>/g, '<span><span aria-hidden="true">✦</span> 互動圖解與練習</span>')
    .replace(/<div class="chip-icon">✳<\/div>/g, '<div class="chip-icon" aria-hidden="true">✳</div>');
  fs.writeFileSync(file, html);
}
console.log(`已整理 ${files.length} 個入口頁面的裝飾性符號無障礙標記。`);
