const fs = require('node:fs');
const path = require('node:path');
const file = path.resolve(__dirname, '..', 'index.html');
let html = fs.readFileSync(file, 'utf8');
html = html
  .replace('<span class="concept-tag">材料</span>', '<span class="concept-scale">可調控導電性</span><span class="concept-tag">材料</span>')
  .replace('<span class="concept-tag">製作平台</span>', '<span class="concept-scale">直徑可達約 300 mm（示例）</span><span class="concept-tag">製作平台</span>')
  .replace('<span class="concept-tag">電子元件</span>', '<span class="concept-scale">可含數十億個電晶體（視產品而異）</span><span class="concept-tag">電子元件</span>')
  .replace('<div class="journey-line"><span>材料</span><b>', '<div class="journey-line"><span data-flow-step="0" tabindex="0" role="button">材料</span><b>')
  .replace('<span>晶圓</span><b>', '<span data-flow-step="0" tabindex="0" role="button">晶圓</span><b>')
  .replace('<span>製作電路</span><b>', '<span data-flow-step="2" tabindex="0" role="button">製作電路</span><b>')
  .replace('<span>切割與封裝</span><b>', '<span data-flow-step="7" tabindex="0" role="button">切割與封裝</span><b>')
  .replace('<span>晶片</span></div>', '<span data-flow-step="9" tabindex="0" role="button">晶片</span></div>');
fs.writeFileSync(file, html);
console.log('已補充半導體概念尺度及可點擊流程節點。');
