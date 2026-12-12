(() => {
  const content = document.getElementById('subject-content');
  const params = new URLSearchParams(window.location.search);
  const industryId = params.get('industry');
  const levels = [
    {id:'basic', label:'中學入門', suffix:''},
    {id:'intermediate', label:'中學應用', suffix:'development.html?v=companies-20261203'},
    {id:'advanced', label:'中學進階', suffix:'deep.html?v=deep-20261203'},
    {id:'university', label:'大學概念入門', suffix:'deep.html?v=deep-20261203'},
    {id:'professional', label:'專業實務入門', suffix:'deep.html?v=deep-20261203'}
  ];
  const selected = levels.find(level => level.id === params.get('level')) || levels[0];
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const link = (text, href, className) => {
    const node = element('a', text, className);
    node.href = href;
    return node;
  };
  const sketches = {
    circuit: '<path class="subject-art-panel" d="M20 19h99v38H20z"/><path d="M30 38h19l6-8 7 16 8-16 7 16 6-8h28M111 38v12H30V38"/><circle class="subject-art-accent" cx="30" cy="38" r="4"/><circle class="subject-art-accent" cx="111" cy="38" r="4"/>',
    solar: '<circle class="subject-art-accent" cx="30" cy="22" r="9"/><path d="M30 6v4M15 22h4m24 0h5M18 10l4 4m16 1 4-4"/><path class="subject-art-panel" d="M55 20h53l13 27H41z"/><path d="M50 33h64M73 20l-5 27m22-27 5 27m-14 0v10m-11 0h22M121 48l5 8h9m-4-4 4 4-4 4"/>',
    motion: '<path class="subject-art-panel" d="m33 41 23-14h31l18 14v9H33z"/><circle class="subject-art-surface" cx="50" cy="49" r="7"/><circle class="subject-art-surface" cx="92" cy="49" r="7"/><path d="M18 30h19m-23 7h12M58 22h38m-6-5 6 5-6 5m22 18h14m-5-4 5 4-5 4" class="subject-art-soft"/>',
    space: '<circle class="subject-art-panel" cx="57" cy="37" r="19"/><path d="M38 37h38M57 18c-15 13-15 26 0 38m0-38c15 13 15 26 0 38"/><path class="subject-art-soft" d="M78 51c18-5 30-15 27-26-4-13-36-17-63-7-18 6-29 16-27 24"/><path class="subject-art-panel" d="M99 14h14v15H99zm-13 4h13v7H86zm27 0h13v7h-13z"/>',
    signal: '<path class="subject-art-panel" d="M17 19h106v38H17z"/><path d="M27 44h86M36 27v23m11-6 11-11 12 17 13-22 9 14h14"/><circle class="subject-art-accent" cx="83" cy="28" r="3"/>',
    location: '<path class="subject-art-panel" d="m15 51 15-29 21 18 21-22 17 24 13-9 23 18z"/><path d="M15 57h110m-105-3 19-8 17 7 15-8 17 7 20-8"/><path class="subject-art-surface" d="M92 17a10 10 0 0 1 20 0c0 7-10 16-10 16s-10-9-10-16Z"/><circle class="subject-art-accent" cx="102" cy="17" r="3"/>',
    math: '<path class="subject-art-panel" d="M21 18h63v39H21z"/><path d="M21 31h63M21 44h63M42 18v39m21-39v39m36-23h19m-9-9v18m-10 8h19"/>',
    stats: '<path d="M24 13v44h94"/><path class="subject-art-panel" d="M36 45h13v12H36zm19-13h13v25H55zm19-10h13v35H74z"/><path class="subject-art-accent" d="M93 37h13v20H93z"/><path d="m36 33 24-10 20-7 21 10" class="subject-art-soft"/>',
    chemistry: '<path class="subject-art-panel" d="M30 14h26m-7 0v17l15 22c2 3 0 6-4 6H26c-4 0-6-3-4-6l15-22V14Z"/><path d="M28 47h30m36-16 13-10 14 15m-14-15-2 28"/><circle class="subject-art-accent" cx="94" cy="31" r="4"/><circle class="subject-art-accent" cx="107" cy="21" r="4"/><circle class="subject-art-accent" cx="121" cy="36" r="4"/><circle class="subject-art-accent" cx="105" cy="49" r="4"/><circle class="subject-art-accent" cx="45" cy="51" r="2"/>',
    battery: '<rect class="subject-art-panel" x="28" y="23" width="85" height="29" rx="4"/><path d="M113 31h5v13h-5m-67-7h11m-5-5v10m42-5h11M73 27 65 39h10l-6 12 15-17H74l5-7"/>',
    life: '<path class="subject-art-panel" d="M70 18c-8-8-20-8-29 0-8 7-8 20 0 29l29 14 29-14c8-9 8-22 0-29-9-8-21-8-29 0Z"/><path d="M34 36h21l6-9 7 18 6-14 5 5h26" class="subject-art-soft"/><circle class="subject-art-accent" cx="70" cy="46" r="2"/>',
    software: '<rect class="subject-art-panel" x="23" y="15" width="94" height="40" rx="5"/><path d="M23 25h94m-65 9-9 6 9 6m34-12 9 6-9 6m-17-14-5 16M60 60h20m-10-5v5"/><path d="M30 20h2m4 0h2m4 0h2" class="subject-art-soft"/>',
    business: '<rect class="subject-art-panel" x="28" y="13" width="51" height="46" rx="4"/><path d="M37 22h32m-32 8h32m-32 8h12m4 0h16m-32 8h12m4 0h16"/><ellipse class="subject-art-surface" cx="101" cy="48" rx="16" ry="6"/><path d="M85 48v7c0 3 7 6 16 6s16-3 16-6v-7m-32-6c0 3 7 6 16 6s16-3 16-6"/><ellipse class="subject-art-accent" cx="101" cy="41" rx="16" ry="6"/>',
    law: '<path class="subject-art-panel" d="M63 52h14l5 5H58z"/><path d="M70 12v40M46 22h48M54 22l-12 19h24L54 22Zm32 0L74 41h24L86 22Z"/><path d="M42 41c3 7 20 7 24 0m8 0c3 7 20 7 24 0"/><circle class="subject-art-accent" cx="70" cy="13" r="5"/>',
    language: '<path class="subject-art-panel" d="M26 18h59a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H55l-17 9v-9H26a5 5 0 0 1-5-5V23a5 5 0 0 1 5-5Z"/><path d="M35 30h41m-41 9h29"/><path d="M96 29h16a5 5 0 0 1 5 5v19a5 5 0 0 1-5 5h-7l-11 6v-6h-9" class="subject-art-soft"/>',
    design: '<rect class="subject-art-panel" x="27" y="15" width="86" height="45" rx="4"/><path d="M39 49V26h20m-20 23c18 0 24-20 44-20m0 0v22h18m-50 8V49m43 9v-8"/><circle class="subject-art-accent" cx="83" cy="29" r="4"/><circle class="subject-art-accent" cx="39" cy="49" r="4"/>',
    workflow: '<rect class="subject-art-panel" x="18" y="24" width="28" height="22" rx="4"/><rect class="subject-art-panel" x="56" y="24" width="28" height="22" rx="4"/><rect class="subject-art-panel" x="94" y="24" width="28" height="22" rx="4"/><path d="M46 35h10m-4-4 4 4-4 4m32-4h10m-4-4 4 4-4 4M26 35h12m26 0h12m26 0h12"/>'
  };
  function sketchFor(subject, topic) {
    if (subject === '物理' && ['solar', 'renewable'].includes(industryId)) return 'solar';
    if (subject === '物理' && industryId === 'aerospace') return 'space';
    if (subject === '物理' && ['networks', 'sensors'].includes(industryId)) return 'signal';
    if (subject === '物理' && industryId === 'ev') return /充電|能源|耗電/.test(topic) ? 'battery' : 'motion';
    if (subject === '物理' && /力學|運動|摩擦|牽引|傳動|扭矩|力矩/.test(topic)) return 'motion';
    if (subject.includes('化學') && (industryId === 'ev' || /電池|充電|電化學/.test(topic))) return 'battery';
    if (subject.includes('地理') || /環境|能源/.test(subject)) return 'location';
    if (/統計|數據/.test(subject) || (subject === '數學' && /分布|平均|波動|誤差|抽樣|變異|統計/.test(topic))) return 'stats';
    if (subject === '數學') return 'math';
    if (subject === '物理') return 'circuit';
    if (subject.includes('化學')) return 'chemistry';
    if (/生物|心理/.test(subject)) return 'life';
    if (subject === '資訊科技') return 'software';
    if (/法律|法規|倫理|公民|政策/.test(subject)) return 'law';
    if (/語文|溝通|傳意/.test(subject)) return 'language';
    if (/設計|視覺/.test(subject)) return 'design';
    if (/經濟|商業|會計|營銷/.test(subject)) return 'business';
    return 'workflow';
  }
  function schematic(body, viewBox = '0 0 140 72') {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'subject-schematic');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.innerHTML = body;
    return svg;
  }
  function workedVisual(topic) {
    if (industryId === 'solar' && topic === '光與能量') {
      return [schematic(sketches.solar), '陽光照在光伏板上，部分光能轉成電能。'];
    }
    if (industryId === 'solar' && topic === '乘法與累計') {
      const panels = Array.from({length:12}, (_, index) => {
        const x = 19 + index % 4 * 27;
        const y = 9 + Math.floor(index / 4) * 19;
        return `<g transform="translate(${x} ${y})"><rect class="subject-art-panel" width="20" height="14" rx="2"/><path class="subject-panel-cells" d="M0 7h20M7 0v14m6-14v14"/></g>`;
      }).join('');
      return [schematic(panels), '每排 4 塊，3 排共有 12 塊光伏板。'];
    }
    if (industryId === 'chip' && topic === '導體與絕緣體') {
      const circuits = '<path d="M14 44V25h43m14 0h27v19H14m107 0V25h43m14 0h27v19h-84"/><path class="subject-art-soft" d="M15 45h82m25 0h82"/><path d="M57 25h14m93 0h4m6 0h4"/><circle class="subject-art-accent" cx="36" cy="25" r="4"/><circle class="subject-art-accent" cx="41" cy="25" r="4"/><circle class="subject-art-accent" cx="75" cy="25" r="4"/><path class="subject-art-panel" d="M53 18h21v14H53zm106 0h23v14h-23z"/><path d="M56 25h15m91 0h5m7 0h5"/><path d="m168 21 6 8m0-8-6 8"/>';
      return [schematic(circuits, '0 0 220 63'), '左邊的導體讓電荷較容易通過。右邊的絕緣體較難讓電荷通過。'];
    }
    if (industryId === 'ev' && topic === '電池中的離子') {
      const paths = '<path d="M38 41V15h144v26m-82-31 7 5-7 5"/><rect class="subject-art-panel" x="27" y="37" width="166" height="37" rx="7"/><path d="M45 44v24m130-24v24m-94-11h59m-7-5 7 5-7 5M31 56h8m143 0h8m-4-4v8"/><circle class="subject-art-accent" cx="72" cy="57" r="4"/><circle class="subject-art-accent" cx="149" cy="57" r="4"/>';
      return [schematic(paths, '0 0 220 83'), '放電時，電子走上方的外部電路，鋰離子走電池內部。兩者都由負極移向正極。'];
    }
    return null;
  }

  function renderDeepDive(record, professionalTopic, subjectId) {
    const details = element('details', null, 'subject-deep-dive');
    details.append(element('summary', `再深入一步：${record.title}`));
    const content = element('div', null, 'subject-deep-dive-content');
    const goal = element('p', null, 'subject-deep-dive-goal');
    goal.append(element('strong', '本節目標：'), document.createTextNode(record.goal));
    content.append(goal);
    content.append(element('h4', '核心推理'));
    const steps = element('ol');
    for (const step of record.steps) {
      const item = element('li');
      item.append(element('strong', `${step.label}：`), document.createTextNode(step.text));
      steps.append(item);
    }
    content.append(steps);
    const model = element('figure', null, 'subject-deep-dive-model');
    model.append(element('figcaption', record.model.label));
    model.append(element('p', record.model.expression, 'subject-deep-dive-formula'));
    model.append(element('p', record.model.explanation));
    content.append(model);
    const application = element('p', null, 'subject-deep-dive-application');
    application.append(element('strong', '實務應用：'), document.createTextNode(record.application));
    content.append(application);
    const misconception = element('p', null, 'subject-deep-dive-misconception');
    misconception.append(element('strong', '常見誤解：'), document.createTextNode(record.misconception.claim + ' ' + record.misconception.correction));
    content.append(misconception);
    content.append(element('h4', '換個情境試一試'));
    content.append(element('p', record.question));
    const answer = element('details', null, 'subject-deep-dive-answer');
    answer.append(element('summary', '查看答案與推理'));
    answer.append(element('p', record.answer));
    content.append(answer);
    content.append(element('h4', '參考資料'));
    const sources = element('ul', null, 'subject-deep-dive-sources');
    for (const source of record.sources) {
      const item = element('li');
      const anchor = link(source.label, source.url);
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      item.append(anchor);
      sources.append(item);
    }
    content.append(sources);
    if (professionalTopic) {
      const target = new URLSearchParams({industry:industryId, level:'professional'});
      content.append(link(`接續專業實務：${professionalTopic}`, `subjects.html?${target}#${subjectId}`, 'subject-deep-dive-next'));
    }
    details.append(content);
    return details;
  }

  async function render() {
    try {
      const response = await fetch('data/industries.json?v=home-20261207');
      if (!response.ok) throw new Error('manifest unavailable');
      const industries = await response.json();
      const industry = industries.find(item => item.id === industryId);
      const data = window.IndustrySubjects && window.IndustrySubjects[industryId];
      if (!industry || !data || !Array.isArray(data.subjects)) throw new Error('unknown industry');
      const lessons = data.subjects.map(subject => ({subject:subject.subject, lesson:subject.levels && subject.levels[selected.id]}));
      if (lessons.some(item => !item.lesson)) throw new Error('missing level');
      document.title = `${industry.name}的學科知識｜Industry Studio`;
      content.replaceChildren();
      const intro = element('section', null, 'subject-intro');
      intro.append(element('h1', `${industry.name}：學科知識`));
      const levelIntro = {
        university: '選一門學科。睇完基本概念，可以展開「再深入一步」，用例題練習點樣作判斷。',
        professional: '選一門學科，展開「真實案例與決策」。讀完案例，試揀一個做法，再睇判斷解析。'
      };
      intro.append(element('p', levelIntro[selected.id] || '選擇程度和學科，先睇圖理解關係，再看行業應用、影片和練習。'));
      const experiment = selected.id === 'basic' ? window.SubjectExperiments?.[industryId] : null;
      const experimentProgress = window.SubjectExperimentUI?.progress;
      let stampCount;
      let resetStamps;
      if (experimentProgress) {
        const stampSummary = element('div', null, 'subject-stamp-summary');
        stampCount = element('p');
        resetStamps = element('button', '清除已收集印章');
        resetStamps.type = 'button';
        resetStamps.hidden = !experimentProgress.count();
        resetStamps.addEventListener('click', () => {
          if (window.confirm('清除呢個瀏覽器已收集嘅全部學科探索印章？行業學習進度唔會改變。') && !experimentProgress.clear()) {
            window.alert('瀏覽器暫時無法確認已儲存的印章已清除；重新開頁後可能再次出現。');
          }
        });
        stampSummary.append(stampCount, resetStamps);
        intro.append(stampSummary);
      }
      content.append(intro);
      const navigation = element('nav', null, 'subject-levels');
      navigation.setAttribute('aria-label', '選擇學科學習程度');
      for (const level of levels) {
        const target = new URLSearchParams({industry:industry.id, level:level.id});
        const option = link(level.label, `subjects.html?${target}`);
        if (level.id === selected.id) option.setAttribute('aria-current', 'page');
        navigation.append(option);
      }
      content.append(navigation);
      const references = document.querySelector('.subject-references');
      const overview = window.ReadingMap?.create({
        title: `${selected.label}的學科`,
        groups: lessons.map((item, index) => ({links:[{
          id: `subject-${index + 1}`, label:item.subject, description:item.lesson.topic
        }]}))
      });
      if (overview) {
        overview.classList.add('subject-overview');
        for (const [index, item] of lessons.entries()) {
          const anchor = overview.querySelector(`a[href="#subject-${index + 1}"]`);
          const visual = element('div', null, 'subject-thumbnail');
          visual.append(schematic(sketches[sketchFor(item.subject, item.lesson.topic)]));
          anchor?.prepend(visual);
        }
        if (references) overview.append(link('繼續學習與參考資料', '#subject-references-heading', 'subject-map-references'));
        content.append(overview);
      }
      const stampBadges = lessons.map((item, index) => {
        const anchor = overview?.querySelector(`a[href="#subject-${index + 1}"]`);
        if (!anchor) return null;
        const badge = element('span', null, 'subject-stamp-badge');
        anchor.append(badge);
        return badge;
      });
      if (experimentProgress) {
        const updateStamps = () => {
          stampCount.textContent = `學科探索印章：已收集 ${experimentProgress.count()} / ${experimentProgress.total()}`;
          for (const [index, badge] of stampBadges.entries()) {
            if (!badge) continue;
            const id = `${industryId}:${selected.id}:${index}`;
            badge.textContent = experimentProgress.has(id) ? '✓ 已收集印章' : (selected.id === 'basic' && window.SubjectExperiments?.[industryId]?.subjectIndex === index ? '✦ 圖上實驗' : '✦ 互動圖解');
          }
          resetStamps.hidden = !experimentProgress.count();
        };
        document.addEventListener('subject-experiment-progress-change', updateStamps);
        updateStamps();
      }
      const views = [];
      for (const [index, item] of lessons.entries()) {
        const card = element('article', null, 'subject-card');
        card.id = `subject-${index + 1}`;
        card.append(element('h2', item.subject));
        card.append(element('h3', item.lesson.topic));
        const visualData = window.SubjectVisuals?.[industryId]?.[selected.id]?.[index];
        const concept = window.SubjectMedia?.diagram(item.lesson.topic, visualData);
        const stampId = `${industryId}:${selected.id}:${index}`;
        if (concept && experiment?.subjectIndex === index && experiment.topic === item.lesson.topic) {
          window.SubjectExperimentUI?.enhance(concept, {industryId, record:experiment, visual:visualData, stampId});
        } else if (concept) {
          window.SubjectExplorationUI?.enhance(concept, {industryId, level:selected.id, subjectIndex:index, stampId, topic:item.lesson.topic, visual:visualData});
        }
        if (concept) card.append(concept);
        const points = element('ul', null, 'subject-points');
        for (const point of (item.lesson.knowledgePoints || [])) points.append(element('li', point));
        card.append(element('h4', '先理解'));
        card.append(element('p', item.lesson.explanation));
        card.append(points);
        card.append(element('h4', '行業怎樣用'));
        card.append(element('p', item.lesson.application));
        const deepDive = window.SubjectDeepDives?.[`${industryId}:${selected.id}:${index}`];
        if (deepDive) card.append(renderDeepDive(deepDive, data.subjects[index].levels.professional?.topic, card.id));
        const professionalCase = window.SubjectProfessionalCases?.[`${industryId}:${selected.id}:${index}`];
        const casePanel = professionalCase && window.SubjectProfessional?.render(professionalCase, card.id);
        if (casePanel) card.append(casePanel);
        const videoRecord = window.SubjectMedia?.videoFor(industryId, selected.id, index);
        if (videoRecord) {
          const video = window.SubjectMedia?.video(videoRecord, visualData);
          if (video) card.append(video);
        }
        const example = element('div', null, 'subject-example');
        example.append(element('h4', '一步一步看例子'));
        const visual = workedVisual(item.lesson.topic);
        if (visual) {
          const [image, caption] = visual;
          const figure = element('figure', null, 'subject-example-figure');
          figure.append(image, element('figcaption', caption));
          example.append(figure);
        }
        example.append(element('p', item.lesson.example));
        card.append(example);
        const exercise = element('div', null, 'subject-exercise');
        exercise.append(element('h4', '試一試'));
        exercise.append(element('p', item.lesson.question));
        const details = element('details');
        details.append(element('summary', `查看「${item.subject}：${item.lesson.topic}」的答案及解說`));
        details.append(element('p', item.lesson.answer));
        exercise.append(details);
        card.append(exercise);
        views.push({id:card.id, label:item.subject, element:card});
        content.append(card);
      }
      if (references) {
        references.querySelector('h2').after(element('p', '學科例題和練習使用教學假設。五個程度可自由選擇。實際執業要求因職業及地區而異，查看答案也不計入行業測驗進度。', 'subject-note'));
        views.push({id:'subject-references-heading', label:'繼續學習', element:references});
        content.append(references);
      }
      content.append(link('← 返回此行業教材', selected.id === 'basic' ? (industry.entry || industry.path) : industry.path + selected.suffix, 'subject-return'));
      const cases = element('p');
      cases.append(link('查看此行業七個觀察角度的真實案例 →', industry.path + 'development.html#industry-angles', 'subject-return'));
      content.append(cases);
      if (overview) window.ReadingMap.mount({overview, views});
    } catch (error) {
      content.replaceChildren(element('h1', '未能載入學科教材'), element('p', '請從行業教材重新進入，或稍後再試。'), link('返回行業目錄', 'catalog.html', 'subject-return'));
    }
  }
  render();
})();
