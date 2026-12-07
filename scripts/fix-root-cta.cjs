const fs = require('node:fs');
const path = require('node:path');
const file = path.resolve(__dirname, '..', 'index.html');
let html = fs.readFileSync(file, 'utf8');
html = html.replace('開始製作晶片 <span aria-hidden="true">↗</span>', '開始製作晶片 <span aria-hidden="true">↓</span>');
fs.writeFileSync(file, html);
console.log('已將頁內主 CTA 箭頭改為向下。');
