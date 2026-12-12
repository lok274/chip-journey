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
  const id = sector?.id || 'chip';
  const preview = window.InlineIndustryDiagram?.create({
    model:window.IndustryDiagrams?.[id],
    solar:id === 'solar',
    illustration(step, node) {
      const custom = window.DiagramCoreArt?.[id]?.[node];
      if (custom) return '<svg viewBox="0 0 120 75" aria-hidden="true">' + custom + '</svg>';
      return window.SectorVisuals.picture(sector.steps[step], true, false);
    },
    openLab(index) {
      ReadingMap.open('lab');
      find('step-nav').querySelector('[data-step="' + index + '"]')?.click();
    }
  });
  if (preview) map.querySelector('.reading-map-grid').before(preview);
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
