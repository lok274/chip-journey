const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');

const manifest = require('../data/industries.json');
const levels = ['basic','intermediate','advanced','university','professional'];
const fields = ['topic','explanation','application','example','question','answer'];
const context = { window:{} };
for (const file of ['data/subjects-tech.js','data/subjects-industry.js','data/subjects-services.js']) {
  vm.runInNewContext(fs.readFileSync(file,'utf8'), context, {filename:file});
}
vm.runInNewContext(fs.readFileSync('data/subjects-extra.js','utf8'), context, {filename:'data/subjects-extra.js'});
const subjects = context.window.IndustrySubjects;
assert.deepEqual(Object.keys(subjects).sort(), manifest.map(item => item.id).sort());
for (const industry of manifest) {
  const data = subjects[industry.id];
  assert.equal(data.subjects.length,3,`${industry.id}: 每個行業需要三科`);
  assert.equal(new Set(data.subjects.map(item => item.subject)).size,3,`${industry.id}: 科目重複`);
  for (const item of data.subjects) {
    assert.ok(item.subject && item.subject.trim(),`${industry.id}: 缺少學科`);
    assert.deepEqual(Object.keys(item.levels).sort(), [...levels].sort(),`${industry.id}: 學習層級不完整`);
    assert.equal(new Set(levels.map(level => item.levels[level].topic)).size,5,`${industry.id}: 層級主題重複`);
    for (const level of levels) {
      const lesson = item.levels[level];
      for (const field of fields) assert.ok(typeof lesson[field] === 'string' && lesson[field].trim().length >= (field === 'topic' ? 2 : 10),`${industry.id}/${item.subject}/${level}: 缺少 ${field}`);
      assert.ok(Array.isArray(lesson.knowledgePoints) && lesson.knowledgePoints.length >= 3 && lesson.knowledgePoints.every(point => point.trim()),`${industry.id}/${item.subject}/${level}: 知識點不足`);
      assert.notEqual(lesson.example,lesson.question,`${industry.id}/${level}: 練習與例子重複`);
      assert.notEqual(lesson.answer,lesson.question,`${industry.id}/${level}: 練習缺少解答`);
    }
  }
}

const page = fs.readFileSync('subjects.html','utf8');
const app = fs.readFileSync('subjects-app.js','utf8');
const readingMap = fs.readFileSync('modules/reading-map.js','utf8');
const learningPath = fs.readFileSync('learning-path.js','utf8');
const parser = new JSDOM(page);
const parsedPage = parser.window.document;
const pageScripts = [...parsedPage.querySelectorAll('script[src]')].map(el => el.getAttribute('src').split('?')[0]);
for (const el of parsedPage.querySelectorAll('script[src],link[rel="stylesheet"]')) {
  const asset=(el.getAttribute('src') || el.getAttribute('href')).split('?')[0];
  assert.ok(fs.existsSync(asset),`學科頁缺少資源：${asset}`);
}
for (const asset of ['data/subjects-tech.js','data/subjects-industry.js','data/subjects-services.js','data/subjects-extra.js']) {
  assert.ok(pageScripts.indexOf(asset) >= 0 && pageScripts.indexOf(asset) < pageScripts.indexOf('subjects-app.js'), `學科資料載入次序不正確：${asset}`);
}
parser.window.close();
async function view(industry, level, failFetch = false) {
  const dom = new JSDOM(page,{url:`https://example.org/chip-journey/subjects.html?industry=${industry}&level=${level}`,runScripts:'outside-only'});
  dom.window.IndustrySubjects = subjects;
  dom.window.fetch = async () => failFetch ? {ok:false} : {ok:true,json:async () => manifest};
  dom.window.eval(readingMap);
  dom.window.eval(app);
  await new Promise(resolve => setImmediate(resolve));
  return dom;
}

(async () => {
  {
    const dom=new JSDOM(page,{url:'https://example.org/chip-journey/subjects.html?industry=chip&level=professional',runScripts:'outside-only'});
    dom.window.matchMedia=()=>({matches:false,addEventListener(){}});
    dom.window.fetch=async()=>({ok:true,json:async()=>manifest});
    for(const file of pageScripts) dom.window.eval(fs.readFileSync(file,'utf8'));
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(dom.window.document.querySelectorAll('.subject-card').length,3,'學科頁腳本應按 HTML 順序載入');
    dom.window.close();
  }
  for (const industry of manifest) {
    for (const level of levels) {
      const dom = await view(industry.id,level);
      const doc = dom.window.document;
      assert.match(doc.title,new RegExp(industry.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
      assert.equal(doc.querySelectorAll('.subject-card').length,3,`${industry.id}/${level}: 卡片未顯示`);
      assert.deepEqual([...doc.querySelectorAll('#reading-map .reading-map-grid a')].map(link => link.hash), ['#subject-1','#subject-2','#subject-3']);
      assert.equal(doc.querySelectorAll('#reading-map .subject-thumbnail svg[aria-hidden="true"]').length,3,`${industry.id}/${level}: 學科圖解缺失`);
      if (industry.id === 'solar' && level === 'basic') {
        assert.equal(doc.querySelectorAll('#subject-2 .subject-example-figure rect').length,12);
        assert.match(doc.querySelector('#subject-2 figcaption').textContent,/3 排共有 12 塊/);
      }
      assert.equal(doc.querySelector('.subject-levels [aria-current="page"]').textContent.length > 0,true);
      assert.ok(doc.querySelector('.subject-levels [aria-current="page"]').href.includes(`level=${level}`));
      const cards = [...doc.querySelectorAll('.subject-card')];
      cards.forEach((card,index) => {
        const item = subjects[industry.id].subjects[index], lesson = item.levels[level];
        for (const field of fields) assert.ok(card.textContent.includes(lesson[field]),`${industry.id}/${level}: ${field} 沒有呈現`);
        const details = card.querySelector('details');
        assert.equal(details.open,false);
        details.querySelector('summary').click();
        assert.equal(details.open,true);
        assert.ok(details.textContent.includes(lesson.answer));
      });
      const suffix = level === 'basic' ? '' : level === 'intermediate' ? 'development.html?v=companies-20261203' : 'deep.html?v=deep-20261203';
      const returns = [...doc.querySelectorAll('.subject-return')];
      assert.equal(returns[0].href,new URL(level === 'basic' ? (industry.entry || industry.path) : industry.path + suffix,dom.window.location.href).href,`${industry.id}/${level}: 返回行業連結錯誤`);
      assert.equal(returns[1].href,new URL(industry.path + 'development.html#industry-angles',dom.window.location.href).href,`${industry.id}/${level}: 真實案例連結錯誤`);
      dom.window.close();
    }
    const base = industry.id === 'chip' ? '' : `${industry.id}/`;
    for (const [file,level] of [[industry.entry || 'index.html','basic'],['development.html','intermediate'],['deep.html','advanced']]) {
      const html=fs.readFileSync(path.join(base,file),'utf8');
      assert.ok(html.includes('learning-path.js?v='));
      assert.ok(html.includes('learning-path.css?v=subjects-20261203'));
      const dom=new JSDOM(html,{url:`https://example.org/chip-journey/${base}${file}`,runScripts:'outside-only'});
      dom.window.IndustryProgress={get:()=>({}),isPersistent:()=>true,clear:()=>true};
      dom.window.eval(learningPath);
      const url = new URL(dom.window.document.querySelector('.learning-path-subjects').href);
      assert.equal(url.pathname,'/chip-journey/subjects.html');
      assert.equal(url.searchParams.get('industry'),industry.id);
      assert.equal(url.searchParams.get('level'),level);
      dom.window.close();
    }
  }
  for (const [id,fail] of [['no-such-industry',false],['chip',true]]) {
    const dom=await view(id,'basic',fail);
    assert.match(dom.window.document.querySelector('#subject-content').textContent,/未能載入學科教材/);
    assert.equal(dom.window.document.querySelector('#subject-content a').getAttribute('href'),'catalog.html');
    dom.window.close();
  }
  {
    const dom=await view('chip','unknown');
    assert.ok(dom.window.document.querySelector('[aria-current="page"]').href.includes('level=basic'));
    assert.equal(dom.window.document.querySelectorAll('.subject-card').length,3);
    dom.window.close();
  }
  console.log(`通過：${manifest.length} 個行業的三科、五個層級、知識點、例題及答案，以及 111 個教材入口。`);
})().catch(error => { console.error(error); process.exitCode=1; });
