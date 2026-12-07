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
    .replace(/<div class="concept-icon chip-icon">✳<\/div>/g, '<div class="concept-icon chip-icon" aria-hidden="true">✳</div>')
    .replace(/<div class="lab-note"><span>✳<\/span>/g, '<div class="lab-note"><span aria-hidden="true">✳</span>')
    .replace(/<div class="industry-callout"><span>✳<\/span>/g, '<div class="industry-callout"><span aria-hidden="true">✳</span>');
  fs.writeFileSync(file, html);
}
console.log(`已補充 ${files.length} 個入口頁面的裝飾性圖示標記。`);
