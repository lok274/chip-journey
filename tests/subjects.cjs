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
for (const file of ['data/subject-visuals-tech.js','data/subject-visuals-services.js','data/subject-visuals-public.js']) {
  vm.runInNewContext(fs.readFileSync(file,'utf8'), context, {filename:file});
}
vm.runInNewContext(fs.readFileSync('data/subject-videos.js','utf8'), context, {filename:'data/subject-videos.js'});
vm.runInNewContext(fs.readFileSync('data/subject-videos-extended.js','utf8'), context, {filename:'data/subject-videos-extended.js'});
for (const file of ['data/subject-experiments-tech.js','data/subject-experiments-services.js','data/subject-experiments-public.js']) {
  vm.runInNewContext(fs.readFileSync(file,'utf8'), context, {filename:file});
}
const subjects = context.window.IndustrySubjects;
const visuals = context.window.SubjectVisuals;
const videos = context.window.SubjectVideos;
const extendedVideos = context.window.SubjectVideosByLesson;
const experiments = context.window.SubjectExperiments;
const videoTopics = {
  software:'指令與順序', cybersecurity:'帳戶與驗證', networks:'資料與封包', fintech:'付款流程',
  chip:'導體與絕緣體', electronics:'電路與電流', robotics:'輸入、處理與輸出', aerospace:'力的方向',
  materials:'材料與成分', sensors:'量度與感測', chemicals:'物質與混合物', solar:'光與能量',
  renewable:'能量轉換', electricity:'功率與電能', environment:'污染物與濃度', water:'水循環',
  waste:'有機物與分解', 'agriculture-food':'植物生長', ev:'電池中的離子', logistics:'位置與路線',
  construction:'力與支撐', property:'土地與用途', biopharma:'細胞與蛋白質',
  'medical-devices':'量度與單位', education:'注意與記憶', healthcare:'器官與系統', sports:'肌肉與運動',
  tourism:'搜尋與預訂', 'food-service':'微生物與食物', retail:'需求與選擇', fashion:'纖維與布料',
  media:'檔案與格式', advertising:'構圖與層次', finance:'百分率與利息', legal:'事實與意見',
  accounting:'資產與負債', insurance:'風險分擔'
};
assert.deepEqual(Object.keys(subjects).sort(), manifest.map(item => item.id).sort());
assert.deepEqual(Object.keys(visuals).sort(), manifest.map(item => item.id).sort());
assert.deepEqual(Object.keys(videos).sort(), manifest.map(item => item.id).sort());
assert.equal(Object.keys(extendedVideos).length,518,'應有 518 節新增原創影片');
assert.deepEqual(Object.keys(experiments).sort(), manifest.map(item => item.id).sort());
assert.equal(Object.values(videos).filter(record => record.type === 'local').length,7);
for (const [industry, topic] of Object.entries(videoTopics)) {
  const record = videos[industry];
  assert.equal(record.level,'basic',`${industry}: 影片不在中學入門`);
  assert.equal(subjects[industry].subjects[record.subjectIndex]?.levels.basic.topic,topic,`${industry}: 影片課題配對錯誤`);
  for (const field of ['title','publisher','language','captionsLabel','focus','before','after','verifiedOn']) {
    assert.ok(typeof record[field] === 'string' && record[field].trim(),`${industry}: 影片缺少 ${field}`);
  }
  if (record.type === 'local') {
    for (const field of ['src','poster','captions']) assert.ok(fs.existsSync(record[field]),`${industry}: 缺少原創片 ${field}`);
    assert.ok(fs.readFileSync(record.captions,'utf8').startsWith('WEBVTT'),`${industry}: 字幕格式錯誤`);
    assert.ok(record.transcript?.length >= 40,`${industry}: 缺少文字稿`);
  } else {
    assert.match(record.url,/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}/,`${industry}: 外部片不是已核對的 YouTube 連結`);
    assert.ok(record.guide?.length >= 10,`${industry}: 英語片欠缺繁體中文導讀`);
  }
}
function lessonVideo(industryId, level, subjectIndex) {
  return extendedVideos[`${industryId}:${level}:${subjectIndex}`]
    || (videos[industryId]?.level === level && videos[industryId]?.subjectIndex === subjectIndex ? videos[industryId] : null);
}
let lessonVideoCount=0;
for(const industry of manifest) for(const [subjectIndex,subject] of subjects[industry.id].subjects.entries()) for(const level of levels) {
  const record=lessonVideo(industry.id,level,subjectIndex);
  const lesson=subject.levels[level];
  assert.ok(record,`${industry.id}/${level}/${subjectIndex}: 缺少影片介紹`);
  assert.equal(record.level,level,`${industry.id}/${level}/${subjectIndex}: 影片程度不符`);
  assert.equal(record.subjectIndex,subjectIndex,`${industry.id}/${level}/${subjectIndex}: 影片學科不符`);
  for(const field of ['title','publisher','language','captionsLabel','focus','before','after','verifiedOn']) assert.ok(record[field]?.trim(),`${industry.id}/${level}/${subjectIndex}: 影片缺少 ${field}`);
  if(record.type==='local') {
    for(const field of ['src','poster','captions']) assert.ok(fs.existsSync(record[field]),`${industry.id}/${level}/${subjectIndex}: 缺少 ${field}`);
    assert.ok(record.duration?.trim(),`${industry.id}/${level}/${subjectIndex}: 缺少片長`);
    assert.ok(fs.readFileSync(record.captions,'utf8').startsWith('WEBVTT'),`${industry.id}/${level}/${subjectIndex}: 字幕格式錯誤`);
    assert.ok(record.transcript?.length>=40,`${industry.id}/${level}/${subjectIndex}: 缺少影片逐字稿`);
  } else assert.match(record.url,/^https:\/\//,`${industry.id}/${level}/${subjectIndex}: 外部影片缺少來源網址`);
  lessonVideoCount++;
}
assert.equal(lessonVideoCount,555,'每節只能對應一段影片介紹');
for (const industry of manifest) {
  const id = industry.id, experiment = experiments[id], lesson = subjects[id].subjects[experiment.subjectIndex]?.levels.basic;
  const visual = visuals[id].basic[experiment.subjectIndex];
  assert.equal(experiment.subjectIndex, videos[id].subjectIndex, `${id}: 實驗與影片不在同一課`);
  assert.equal(experiment.topic, lesson?.topic, `${id}: 實驗課題不符`);
  assert.ok(['sequence','toggle','route','compare','calculator','classify'].includes(experiment.mode), `${id}: 未知互動類型`);
  for (const field of ['setup','token','caveat']) assert.ok(experiment[field]?.trim(), `${id}: 缺少 ${field}`);
  assert.match(experiment.sourceUrl, /^https:\/\//, `${id}: 缺少 HTTPS 概念來源`);
  for (const phase of ['prediction','reason']) {
    assert.ok(experiment[phase]?.question?.trim(), `${id}: 缺少 ${phase} 問題`);
    assert.ok(experiment[phase]?.hint?.trim(), `${id}: 缺少 ${phase} 提示`);
    assert.ok(experiment[phase]?.options?.length >= 2, `${id}: 缺少 ${phase} 選項`);
    assert.ok(experiment[phase].options.every(option => option.trim()), `${id}: ${phase} 空選項`);
    assert.ok(experiment[phase].correct >= 0 && experiment[phase].correct < experiment[phase].options.length, `${id}: ${phase} 正解索引錯誤`);
  }
  assert.ok(experiment.reason.explanation?.trim(), `${id}: 缺少概念解說`);
  assert.ok(experiment.actions?.length >= 2, `${id}: 需要至少兩種條件`);
  if (experiment.controlGroups?.length) {
    assert.equal(experiment.controlGroups.reduce((total, group) => total * group.options.length, 1), experiment.actions.length, `${id}: 控制組合與結果數不符`);
  }
  for (const action of experiment.actions) {
    assert.ok(action.label?.trim() && action.result?.trim(), `${id}: 缺少操作或結果`);
    const routes = action.routes || [action.route];
    assert.ok(routes.every(route => Array.isArray(route) && route.length && route.every(index => Number.isInteger(index) && index >= 0 && index < visual.labels.length)), `${id}: 圖上路線索引錯誤`);
    assert.ok(!action.blocked || action.blocked.every(index => Number.isInteger(index) && index >= 0 && index < visual.labels.length), `${id}: 阻斷索引錯誤`);
    assert.ok(!action.nodeLabels || action.nodeLabels.length === visual.labels.length, `${id}: 節點標籤數量錯誤`);
  }
  assert.ok(new Set(experiment.actions.map(action => action.result)).size >= 2, `${id}: 兩種操作沒有不同結果`);
}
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
      const diagram = visuals[industry.id]?.[level]?.[data.subjects.indexOf(item)];
      assert.ok(diagram && ['flow','compare','cycle','parts','bars'].includes(diagram.kind),`${industry.id}/${level}: 缺少貼題圖解`);
      assert.ok(Array.isArray(diagram.labels) && diagram.labels.length >= 2 && diagram.labels.length <= 4 && diagram.labels.every(label => typeof label === 'string' && label.trim()),`${industry.id}/${level}: 圖中標籤不足`);
      assert.ok(typeof diagram.caption === 'string' && diagram.caption.trim().length >= 8,`${industry.id}/${level}: 缺少讀圖重點`);
      if (diagram.kind === 'bars') {
        assert.ok(Array.isArray(diagram.values) && diagram.values.length === diagram.labels.length && diagram.values.every(value => Number.isFinite(value) && value >= 0),`${industry.id}/${level}: 數值圖欠缺數值`);
        assert.ok(typeof diagram.unit === 'string' && diagram.unit && /假設/.test(diagram.caption),`${industry.id}/${level}: 數值圖欠缺單位或示例假設`);
      }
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
const subjectMedia = fs.readFileSync('modules/subject-media.js','utf8');
const subjectExperiments = fs.readFileSync('modules/subject-experiments.js','utf8');
const subjectExploration = fs.readFileSync('modules/subject-exploration.js','utf8');
const subjectProfessional = fs.readFileSync('modules/subject-professional.js','utf8');
const learningPath = fs.readFileSync('learning-path.js','utf8');
const parser = new JSDOM(page);
const parsedPage = parser.window.document;
const pageScripts = [...parsedPage.querySelectorAll('script[src]')].map(el => el.getAttribute('src').split('?')[0]);
for (const el of parsedPage.querySelectorAll('script[src],link[rel="stylesheet"]')) {
  const asset=(el.getAttribute('src') || el.getAttribute('href')).split('?')[0];
  assert.ok(fs.existsSync(asset),`學科頁缺少資源：${asset}`);
}
for (const asset of ['data/subjects-tech.js','data/subjects-industry.js','data/subjects-services.js','data/subjects-extra.js','data/subject-visuals-tech.js','data/subject-visuals-services.js','data/subject-visuals-public.js','data/subject-videos.js','data/subject-videos-extended.js','data/subject-experiments-tech.js','data/subject-experiments-services.js','data/subject-experiments-public.js','modules/subject-media.js','modules/subject-experiments.js','modules/subject-exploration.js']) {
  assert.ok(pageScripts.indexOf(asset) >= 0 && pageScripts.indexOf(asset) < pageScripts.indexOf('subjects-app.js'), `學科資料載入次序不正確：${asset}`);
}
for (const file of pageScripts.slice(0, pageScripts.indexOf('subjects-app.js'))) {
  if (file.startsWith('data/subject-deep-dives') || file.startsWith('data/subject-professional-')) {
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), context, {filename:file});
  }
}
const deepDives = context.window.SubjectDeepDives;
const universityLessons = manifest.flatMap(({id}) => subjects[id].subjects.map((_, index) => `${id}:university:${index}`));
assert.deepEqual(Object.keys(deepDives).sort(), universityLessons.sort(), '每節大學課程須有一個進階單元');
const professionalCases = context.window.SubjectProfessionalCases;
const professionalLessons = manifest.flatMap(({id}) => subjects[id].subjects.map((_, index) => `${id}:professional:${index}`));
assert.deepEqual(Object.keys(professionalCases).sort(), professionalLessons.sort(), '每節專業實務須有案例和決策練習');
parser.window.close();
async function view(industry, level, failFetch = false) {
  const dom = new JSDOM(page,{url:`https://example.org/chip-journey/subjects.html?industry=${industry}&level=${level}`,runScripts:'outside-only'});
  dom.window.IndustrySubjects = subjects;
  dom.window.SubjectVisuals = visuals;
  dom.window.SubjectVideos = videos;
  dom.window.SubjectVideosByLesson = extendedVideos;
  dom.window.SubjectExperiments = experiments;
  dom.window.SubjectDeepDives = deepDives;
  dom.window.SubjectProfessionalCases = professionalCases;
  dom.window.fetch = async () => failFetch ? {ok:false} : {ok:true,json:async () => manifest};
  dom.window.eval(readingMap);
  dom.window.eval(subjectMedia);
  dom.window.eval(subjectExperiments);
  dom.window.eval(subjectExploration);
  dom.window.eval(subjectProfessional);
  dom.window.eval(app);
  await new Promise(resolve => setImmediate(resolve));
  return dom;
}

(async () => {
  {
    const dom = new JSDOM(page,{url:'https://example.org/chip-journey/subjects.html?industry=solar&level=basic',runScripts:'outside-only'});
    const storage = dom.window.localStorage;
    const key = 'chip-journey-subject-experiments-v1';
    storage.setItem(key,JSON.stringify({version:1,stamps:{solar:true}}));
    const remove = storage.removeItem.bind(storage);
    let removals = 0;
    const storagePrototype = Object.getPrototypeOf(storage);
    Object.defineProperty(storagePrototype,'setItem',{value:() => {throw new Error('Storage write unavailable');}});
    Object.defineProperty(storagePrototype,'removeItem',{value:id => {removals++; remove(id);}});
    dom.window.IndustrySubjects = subjects;
    dom.window.SubjectExperiments = experiments;
    dom.window.eval(subjectExperiments);
    const progress = dom.window.SubjectExperimentUI.progress;
    assert.equal(progress.count(),1,'已有印章應可讀取');
    progress.mark('chip:basic:0');
    assert.equal(progress.isPersistent(),false,'寫入失敗應標示暫時進度');
    assert.equal(progress.clear(),true,'清除應仍可刪除舊儲存值');
    assert.equal(removals,1,'寫入失敗後仍須呼叫 removeItem');
    assert.equal(storage.getItem(key),null,'舊印章不可在重新載入時復活');
    assert.equal(progress.count(),0);
    dom.window.close();
  }
  {
    const dom=new JSDOM(page,{url:'https://example.org/chip-journey/subjects.html?industry=chip&level=professional',runScripts:'outside-only'});
    dom.window.matchMedia=()=>({matches:false,addEventListener(){}});
    dom.window.fetch=async()=>({ok:true,json:async()=>manifest});
    for(const file of pageScripts) dom.window.eval(fs.readFileSync(file,'utf8'));
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(dom.window.document.querySelectorAll('.subject-card').length,3,'學科頁腳本應按 HTML 順序載入');
    assert.equal(dom.window.document.querySelectorAll('.subject-professional').length,3,'案例資料和決策模組應按 HTML 順序載入');
    dom.window.close();
  }
  for (const industry of manifest) {
    for (const level of levels) {
      const dom = await view(industry.id,level);
      const doc = dom.window.document;
      assert.match(doc.title,new RegExp(industry.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
      assert.equal(doc.querySelectorAll('.subject-card').length,3,`${industry.id}/${level}: 卡片未顯示`);
      assert.equal(doc.querySelectorAll('.subject-concept-figure').length,3,`${industry.id}/${level}: 課節圖解未顯示`);
      assert.equal(doc.querySelectorAll('.subject-experiment-stage').length, level === 'basic' ? 1 : 0, `${industry.id}/${level}: 實驗數量錯誤`);
      assert.equal(doc.querySelectorAll('.subject-video').length,3,`${industry.id}/${level}: 每科應有一段影片介紹`);
      assert.deepEqual([...doc.querySelectorAll('#reading-map .reading-map-grid a')].map(link => link.hash), ['#subject-1','#subject-2','#subject-3']);
      assert.equal(doc.querySelectorAll('#reading-map .subject-thumbnail svg[aria-hidden="true"]').length,3,`${industry.id}/${level}: 學科圖解缺失`);
      if (industry.id === 'solar' && level === 'basic') {
        assert.equal(doc.querySelectorAll('#subject-2 .subject-example-figure rect').length,12);
        assert.match(doc.querySelector('#subject-2 .subject-example-figure figcaption').textContent,/3 排共有 12 塊/);
      }
      assert.equal(doc.querySelector('.subject-levels [aria-current="page"]').textContent.length > 0,true);
      assert.ok(doc.querySelector('.subject-levels [aria-current="page"]').href.includes(`level=${level}`));
      const cards = [...doc.querySelectorAll('.subject-card')];
      cards.forEach((card,index) => {
        const item = subjects[industry.id].subjects[index], lesson = item.levels[level];
        const graphic = card.querySelector('.subject-concept-diagram[role="img"]');
        if (level === 'basic' && index === experiments[industry.id].subjectIndex) {
          const stage = card.querySelector('.subject-experiment-stage');
          assert.ok(stage?.textContent.includes(experiments[industry.id].prediction.question), `${industry.id}: 預測問題未顯示`);
          assert.equal(stage.querySelector('.subject-experiment-controls').hidden, true, `${industry.id}: 未預測便可操作`);
          assert.equal(stage.querySelector('.subject-experiment-source').href, experiments[industry.id].sourceUrl, `${industry.id}: 概念來源連結錯誤`);
        } else {
          const activeGraphic = card.querySelector('.subject-concept-diagram');
          assert.ok(activeGraphic?.getAttribute('aria-label').includes(lesson.topic),`${industry.id}/${level}: 缺少圖解替代文字`);
          assert.ok(['img','group'].includes(activeGraphic.getAttribute('role')),`${industry.id}/${level}: 圖解缺少可及角色`);
          assert.equal(card.querySelectorAll('.subject-exploration').length,1,`${industry.id}/${level}: 缺少圖上互動`);
        }
        assert.ok(card.querySelector('.subject-concept-caption')?.textContent.includes(visuals[industry.id][level][index].caption),`${industry.id}/${level}: 缺少讀圖重點`);
        for (const field of fields) assert.ok(card.textContent.includes(lesson[field]),`${industry.id}/${level}: ${field} 沒有呈現`);
        assert.equal(card.querySelectorAll('.subject-video').length,1,`${industry.id}/${level}/${index}: 缺少課節影片`);
        const deepDive = card.querySelector('.subject-deep-dive:not(.subject-professional)');
        if (level === 'university') {
          const record = deepDives[`${industry.id}:${level}:${index}`];
          assert.ok(deepDive && !deepDive.open, `${industry.id}/${index}: 進階內容應可按需展開`);
          deepDive.querySelector('summary').click();
          assert.equal(deepDive.open, true);
          assert.ok(deepDive.textContent.includes(record.question));
          const answer = deepDive.querySelector('.subject-deep-dive-answer');
          assert.equal(answer.open, false);
          answer.querySelector('summary').click();
          assert.equal(answer.open, true);
          assert.ok(answer.textContent.includes(record.answer));
          const sources = [...deepDive.querySelectorAll('.subject-deep-dive-sources a')];
          assert.ok(sources.length && sources.every(source => source.protocol === 'https:' && source.textContent.trim()));
          const next = deepDive.querySelector('.subject-deep-dive-next');
          assert.ok(next.textContent.includes(item.levels.professional.topic));
          const nextUrl = new URL(next.href);
          assert.equal(nextUrl.searchParams.get('industry'), industry.id);
          assert.equal(nextUrl.searchParams.get('level'), 'professional');
          assert.equal(nextUrl.hash, `#${card.id}`);
        } else {
          assert.equal(deepDive, null);
        }
        const panel = card.querySelector('.subject-professional');
        if (level === 'professional') {
          const {topic, title, caseStudy, steps, decision} = professionalCases[`${industry.id}:${level}:${index}`];
          assert.equal(topic, lesson.topic, `${industry.id}/${index}: 案例未對應課題`);
          assert.ok(title.trim());
          assert.ok(panel && !panel.open);
          panel.querySelector('summary').click();
          assert.equal(panel.open, true);
          assert.match(caseStudy.date, /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/);
          assert.equal(panel.querySelector('time').dateTime, caseStudy.date);
          for (const field of ['title','place','facts','limits']) {
            assert.ok(caseStudy[field]?.trim() && panel.textContent.includes(caseStudy[field]));
          }
          const source = panel.querySelector('.subject-professional-source');
          assert.equal(source.protocol, 'https:');
          assert.equal(source.getAttribute('href'), caseStudy.source.url);
          assert.ok(source.textContent.trim());
          assert.equal(steps.length, 3);
          for (const step of steps) assert.ok(step.label.trim() && step.text.trim() && panel.textContent.includes(step.text));
          const form = panel.querySelector('form');
          assert.ok(decision.prompt.trim() && form.textContent.includes(decision.prompt));
          const radios = [...form.querySelectorAll('input[type="radio"]')];
          assert.equal(decision.choices.length, 3);
          assert.equal(radios.length, 3);
          assert.equal(new Set(decision.choices.map(choice => choice.label)).size, 3);
          assert.ok(Number.isInteger(decision.correctIndex) && decision.choices[decision.correctIndex]);
          assert.ok(decision.takeaway.trim());
          assert.equal(form.checkValidity(), false);
          const feedback = form.querySelector('[role="status"]');
          for (const [option, radio] of radios.entries()) {
            const choice = decision.choices[option];
            assert.ok(choice.label.trim() && choice.feedback.trim());
            radio.click();
            assert.equal(feedback.textContent, '');
            form.querySelector('button[type="submit"]').click();
            assert.ok(feedback.textContent.includes(choice.feedback));
            assert.equal(feedback.textContent.includes(decision.takeaway), option === decision.correctIndex);
          }
        } else {
          assert.equal(panel, null);
        }
        const details = card.querySelector('.subject-exercise details');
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
