const assert = require('node:assert/strict');
const fs = require('node:fs');
const {runInNewContext} = require('node:vm');
const industries = require('../data/industries.json');

const cases = new Map();
const filenames = ['core','technical','services','public'].map(group => `data/challenges-${group}.js`);
for (const file of filenames) {
  const window = {};
  runInNewContext(fs.readFileSync(file, 'utf8'), {window}, {filename:file});
  for (const [id, rows] of Object.entries(window.IndustryChallenges)) {
    assert.ok(!cases.has(id), `${id}: 重複挑戰資料`);
    cases.set(id, {file, rows});
  }
}
assert.equal(cases.size, industries.length);
let steps = 0;
for (const {id} of industries) {
  const window = {};
  const lessonFile = id === 'chip' ? 'lessons.js' : `${id}/data.js`;
  runInNewContext(fs.readFileSync(lessonFile, 'utf8'), {window}, {filename:lessonFile});
  const lessons = id === 'chip' ? window.CHIP_LESSONS : window.SECTOR_DATA.steps;
  const challenge = cases.get(id);
  assert.equal(challenge.rows.length, lessons.length, `${id}: 每個工序須有挑戰`);
  const titles = new Set();
  challenge.rows.forEach((row, index) => {
    const title = `${id} ${index + 1} ${lessons[index].title}`;
    assert.ok(Array.isArray(row), title);
    assert.equal(row.length, 6, title);
    for (const value of row) assert.ok(typeof value === 'string' && value && value.trim() === value && !/[<>]/.test(value), title);
    assert.notEqual(row[2], row[4], title);
    assert.notEqual(row[1], row[3], title);
    assert.ok(!titles.has(row[0]), title);
    titles.add(row[0]);
    steps++;
  });
  const html = fs.readFileSync(id === 'chip' ? 'chip.html' : `${id}/index.html`, 'utf8');
  assert.ok(html.includes(challenge.file + '?v=challenge-mode-20261212'), `${id}: 正常入口載入所需挑戰`);
  assert.equal((html.match(/data\/challenges-[\w-]+\.js/g) || []).length, 1, `${id}: 只載入所需資料組`);
}
assert.equal(steps, 228);
console.log(`通過：${cases.size} 個行業共 ${steps} 個挑戰，工序、資料格式及實際入口一致。`);
