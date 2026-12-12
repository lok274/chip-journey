const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const manifest = require(path.join(root, 'data/industries.json'));
const levels = [
  ['basic', '中學入門'],
  ['intermediate', '中學應用'],
  ['advanced', '中學進階'],
  ['university', '大學概念入門'],
  ['professional', '專業實務入門']
];
const context = {window:{}};
for (const file of ['data/subjects-tech.js','data/subjects-industry.js','data/subjects-services.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'), context, {filename:file});
}
vm.runInNewContext(fs.readFileSync(path.join(root,'data/subjects-extra.js'),'utf8'), context, {filename:'data/subjects-extra.js'});
for (const file of ['data/subject-visuals-tech.js','data/subject-visuals-services.js','data/subject-visuals-public.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'), context, {filename:file});
}
vm.runInNewContext(fs.readFileSync(path.join(root,'data/subject-videos.js'),'utf8'), context, {filename:'data/subject-videos.js'});

const subjects = context.window.IndustrySubjects;
const visuals = context.window.SubjectVisuals;
const existing = context.window.SubjectVideos;
const existingLessons = new Set(Object.entries(existing).map(([id, video]) => `${id}:${video.level}:${video.subjectIndex}`));
const videoRoot = path.join(root, 'media/subject-videos');
const srcRoot = path.join(videoRoot, 'src');
const mediaUrl = id => `media/subject-videos/${id}`;

function speechText(value) {
  return String(value || '')
    .replace(/[“”「」『』]/g, '')
    .replace(/×/g, '乘')
    .replace(/÷/g, '除以')
    .replace(/→/g, '到')
    .replace(/[=＝]/g, '等於')
    .replace(/%/g, '百分比')
    .replace(/°C/gi, '度攝氏')
    .replace(/°F/gi, '度華氏')
    .replace(/≤/g, '小於或等於')
    .replace(/≥/g, '大於或等於')
    .replace(/\s+/g, ' ')
    .trim();
}

function shorten(value, maximum) {
  const text = speechText(value);
  if (text.length <= maximum) return text;
  const candidate = text.slice(0, maximum);
  const boundary = Math.max(...['。','！','？','；','，'].map(mark => candidate.lastIndexOf(mark)));
  return boundary >= maximum * .55 ? candidate.slice(0, boundary + 1) : `${candidate.trim()}……`;
}

function lessonKey(id, level, subjectIndex) {
  return `${id}:${level}:${subjectIndex}`;
}

function wavDuration(filePath) {
  const audio=fs.readFileSync(filePath);
  if (audio.toString('ascii',0,4)!=='RIFF' || audio.toString('ascii',8,12)!=='WAVE') throw new Error(`Invalid WAV ${filePath}`);
  const byteRate=audio.readUInt32LE(28);
  for(let offset=12;offset+8<=audio.length;){
    const chunk=audio.toString('ascii',offset,offset+4);
    const size=audio.readUInt32LE(offset+4);
    if(chunk==='data') return size/byteRate;
    offset+=8+size+(size%2);
  }
  throw new Error(`Missing WAV data chunk ${filePath}`);
}

function buildManifest() {
  const industries = new Map(manifest.map(industry => [industry.id, industry]));
  const records = {};
  for (const [industryId, data] of Object.entries(subjects)) {
    const industry = industries.get(industryId);
    if (!industry) throw new Error(`Unknown industry ${industryId}`);
    data.subjects.forEach((subject, subjectIndex) => {
      for (const [level, levelLabel] of levels) {
        const key = lessonKey(industryId, level, subjectIndex);
        if (existingLessons.has(key)) continue;
        const lesson = subject.levels[level];
        const visual = visuals[industryId]?.[level]?.[subjectIndex];
        if (!lesson || !visual?.labels?.length || !visual.caption) throw new Error(`Missing content for ${key}`);
        const id = `lesson-${industryId}-${level}-${subjectIndex}`;
        const knowledgePoint = lesson.knowledgePoints?.[0] || lesson.explanation;
        const segments = [
          shorten(`今節介紹「${lesson.topic}」，留意圖中的概念關係。`, 52),
          shorten(`核心概念：${knowledgePoint}`, 59),
          shorten(`圖解重點：${visual.caption}`, 62),
          shorten(`在${industry.name}，${lesson.application}`, 62)
        ];
        records[id] = {
          id, industryId, industry:industry.name, level, levelLabel,
          subjectIndex, subject:subject.subject, title:lesson.topic,
          kind:visual.kind, labels:visual.labels, caption:visual.caption,
          values:visual.values || [], unit:visual.unit || '', segments,
          focus:`透過圖解理解「${lesson.topic}」，並留意${visual.labels.join('、')}之間的關係。`,
          before:lesson.question,
          after:'看完後，試用影片中的圖解關係回答剛才的問題。'
        };
      }
    });
  }
  if (Object.keys(records).length !== 518) throw new Error(`Expected 518 new clips, got ${Object.keys(records).length}`);
  fs.mkdirSync(srcRoot, {recursive:true});
  const output = path.join(srcRoot, 'extended-lessons.json');
  fs.writeFileSync(output, `${JSON.stringify(records,null,2)}\n`);
  console.log(`Wrote ${Object.keys(records).length} original-video scripts: ${path.relative(root,output)}`);
}

function buildRecords() {
  const manifestPath = path.join(srcRoot, 'extended-lessons.json');
  const lessonData = JSON.parse(fs.readFileSync(manifestPath,'utf8'));
  const records = {};
  for (const [id, lesson] of Object.entries(lessonData)) {
    for (const extension of ['.mp4','.jpg','.vtt','.txt']) {
      if (!fs.existsSync(path.join(videoRoot, `${id}${extension}`))) throw new Error(`Missing generated asset ${id}${extension}`);
    }
    const seconds = wavDuration(path.join(srcRoot,'audio',`${id}-complete.wav`));
    const key = lessonKey(lesson.industryId,lesson.level,lesson.subjectIndex);
    records[key] = {
      type:'local', level:lesson.level, industryId:lesson.industryId,
      subjectIndex:lesson.subjectIndex, title:`${lesson.title}：圖解介紹`,
      publisher:'Industry Studio 原創', language:'粵語',
      duration:`${Math.round(seconds)} 秒`,
      captionsLabel:'繁體中文字幕；另有同步字幕軌和文字稿',
      verifiedOn:'2026-12-12', focus:lesson.focus,
      before:lesson.before, after:lesson.after,
      burnedCaptions:true,
      src:mediaUrl(`${id}.mp4`), poster:mediaUrl(`${id}.jpg`),
      captions:mediaUrl(`${id}.vtt`),
      transcript:fs.readFileSync(path.join(videoRoot,`${id}.txt`),'utf8').trim()
    };
  }
  const output = path.join(root,'data/subject-videos-extended.js');
  fs.writeFileSync(output, `window.SubjectVideosByLesson = ${JSON.stringify(records,null,2)};\n`);
  console.log(`Wrote ${Object.keys(records).length} lesson-video records: ${path.relative(root,output)}`);
}

if (process.argv.includes('--records')) buildRecords();
else buildManifest();
