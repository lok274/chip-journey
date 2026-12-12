(() => {
  const {ReadingMap} = window;
  const find = id => document.getElementById(id);
  const hero = find('top');
  const knowledge = find('knowledge');
  const quiz = find('quiz');
  if (!ReadingMap || !hero || !knowledge || !quiz) return;

  const lessons = [
    {id:'start', label:'核心概念', description:'先認識基本原理'},
    {id:'lab', label:'互動實驗', description:'操作圖解，觀察變化'},
    {id:'industry', label:'分工與職業', description:'誰負責哪一環'},
    {id:'knowledge', label:'術語表'},
    {id:'quiz', label:'挑戰與測驗'},
    {id:'sources', label:'延伸閱讀'}
  ];
  if (lessons.some(item => !find(item.id))) return;

  const quizPanel = document.createElement('section');
  quizPanel.className = 'knowledge section reading-quiz-section';
  quizPanel.setAttribute('aria-label', '看圖挑戰與測驗');
  const grid = document.createElement('div');
  grid.className = 'knowledge-grid';
  grid.append(quiz);
  quizPanel.append(grid);
  knowledge.after(quizPanel);
  const glossaryHeading = knowledge.querySelector('h2');
  if (glossaryHeading) glossaryHeading.textContent = '常用術語';
  knowledge.querySelector('.knowledge-head > p')?.remove();

  const map = ReadingMap.create({
    title:'選擇學習主題',
    groups:lessons.map(item => ({links:[item]}))
  });
  const sector = window.SECTOR_DATA;
  const chipPreview = [
    [0, '切出晶圓', '<ellipse cx="60" cy="36" rx="43" ry="23" fill="var(--stage-wafer)" stroke="var(--stage-stroke)" stroke-width="2"/><path d="M21 30h78M23 42h74M39 17v35m20-39v46m21-41v35" fill="none" stroke="var(--stage-bg)" stroke-width="2"/>'],
    [2, '光刻轉印', '<path d="M20 15h80" stroke="var(--stage-stroke)" stroke-width="8"/><path d="M34 25v19m26-19v19m26-19v19" stroke="var(--stage-uv)" stroke-width="5" stroke-linecap="round"/><path d="M17 51h86v12H17z" fill="var(--stage-wafer)"/><path d="M17 46h19v5H17zm36 0h15v5H53zm32 0h18v5H85z" fill="var(--stage-photoresist)"/>'],
    [8, '封裝晶粒', '<path d="M29 21h62v43H29z" fill="var(--stage-stroke)"/><rect x="41" y="30" width="38" height="25" rx="4" fill="var(--stage-accent)"/><path d="M17 29h12m-12 9h12m-12 9h12m-12 9h12m62-27h12m-12 9h12m-12 9h12m-12 9h12" stroke="var(--stage-copper)" stroke-width="4"/>']
  ];
  const samplesBySector = {
    solar:[3, 4, 5],
    ev:[4, 5, 6],
    renewable:[0, 1, 2],
    finance:[0, 2, 4]
  };
  const sampleIndices = sector && (samplesBySector[sector.id] || [0, Math.floor((sector.steps.length - 1) / 2), sector.steps.length - 1]);
  const pictures = sector
    ? sampleIndices.map(index => [index, sector.steps[index].visual.after, window.SectorVisuals.picture(sector.steps[index], true, false)])
    : chipPreview.map(([index, title, art]) => [index, title, '<svg viewBox="0 0 120 75" aria-hidden="true">' + art + '</svg>']);
  const isFlow = !sector || sector.flowMode !== 'topics';
  const preview = document.createElement('figure');
  preview.className = 'reading-preview';
  const strip = document.createElement(isFlow ? 'ol' : 'ul');
  strip.className = 'reading-preview-strip' + (isFlow ? ' reading-preview-flow' : '');
  strip.setAttribute('role', 'list');
  const caption = document.createElement('figcaption');
  caption.textContent = (isFlow ? '流程節錄' : '行業怎樣運作') + ' · 選圖開啟實驗';
  for (const [index, title, picture] of pictures) {
    const item = document.createElement('li');
    const entry = document.createElement('a');
    entry.href = '#lab';
    entry.className = 'reading-preview-step';
    entry.innerHTML = picture;
    const label = document.createElement('span');
    label.textContent = title;
    entry.append(label);
    entry.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      ReadingMap.open('lab');
      find('step-nav').querySelector('[data-step="' + index + '"]')?.click();
    });
    item.append(entry);
    strip.append(item);
  }
  preview.append(caption, strip);
  map.querySelector('.reading-map-grid').before(preview);
  const pageTitle = document.createElement('h1');
  pageTitle.className = 'reading-page-title';
  pageTitle.textContent = window.SECTOR_DATA?.name || '半導體與晶片';
  const heroTitle = hero.querySelector('h1');
  if (heroTitle) {
    const subtitle = document.createElement('h2');
    subtitle.className = 'reading-hero-title';
    subtitle.replaceChildren(...heroTitle.childNodes);
    heroTitle.replaceWith(subtitle);
  }
  const heroWrap = document.createElement('div');
  heroWrap.id = map.id;
  heroWrap.className = 'reading-landing';
  map.removeAttribute('id');
  const navigation = document.createElement('nav');
  hero.before(pageTitle, navigation, heroWrap);
  heroWrap.append(map, hero);

  document.querySelector('#studio-sidebar .studio-nav a[href="#start"]')?.insertAdjacentHTML(
    'beforebegin', '<a href="#reading-map">學習圖解</a>'
  );
  document.querySelector('#studio-sidebar .studio-nav a[href="#knowledge"]')?.insertAdjacentHTML(
    'afterend', '<a href="#quiz">看圖挑戰與測驗</a>'
  );

  document.addEventListener('reading-viewchange', event => {
    if (event.detail.id !== 'lab') return;
    const nav = find('step-nav');
    const selected = nav.querySelector('[aria-current="step"]');
    if (!selected || nav.scrollWidth <= nav.clientWidth) return;
    const row = nav.getBoundingClientRect();
    const item = selected.getBoundingClientRect();
    if (item.left < row.left) nav.scrollLeft += item.left - row.left;
    else if (item.right > row.right) nav.scrollLeft += item.right - row.right;
  });
  ReadingMap.mount({
    navigation,
    overview:heroWrap,
    views:lessons.map(item => ({...item, element:item.id === 'quiz' ? quizPanel : find(item.id)}))
  });
})();
