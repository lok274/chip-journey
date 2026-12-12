(() => {
  const data = window.INDUSTRY_DEVELOPMENT;
  const companyData = window.INDUSTRY_COMPANIES;
  const root = document.getElementById('development-content');
  if (!data || !root) return;
  const companies = companyData && companyData.id === data.id && Array.isArray(companyData.companies) ? companyData.companies : [];
  document.title = `${data.name}的發展｜Industry Studio`;
  document.getElementById('dev-industry-name').textContent = data.name;
  const renderer = window.DevelopmentRender.create(data);
  root.innerHTML = renderer.page(companies);
  function showMilestone(i) {
    document.getElementById('dev-milestone-detail').innerHTML = renderer.milestone(i);
    root.querySelectorAll('[data-milestone]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.milestone) === i)));
  }
  root.addEventListener('click', event => {
    const milestone = event.target.closest('[data-milestone]');
    if (milestone) showMilestone(Number(milestone.dataset.milestone));
    const button = event.target.closest('[data-scenario]');
    if (!button) return;
    const i = Number(button.dataset.scenario), scenario = data.scenarios[i];
    button.parentElement.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.getElementById(`dev-impact-${i}`).textContent = button.dataset.choice === 'A' ? scenario.impactA : scenario.impactB;
  });
  const form = document.getElementById('dev-quiz-form');
  form.addEventListener('change', event => {
    const input = event.target;
    if (!input.name.startsWith('dev-question-')) return;
    const i = Number(input.name.slice('dev-question-'.length)), question = data.quiz[i];
    document.getElementById(`dev-feedback-${i}`).textContent = `${Number(input.value) === question.answer ? '答對了！' : '再想想。'} ${question.explanation}`;
    document.getElementById('dev-score').textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = data.quiz.map((_,i) => form.querySelector(`input[name="dev-question-${i}"]:checked`));
    document.getElementById('dev-score').textContent = answers.some(answer => !answer) ? '請先回答所有題目。' : `你答對了 ${answers.filter((answer,i) => Number(answer.value) === data.quiz[i].answer).length} / ${data.quiz.length} 題。`;
    if (answers.every(Boolean)) window.IndustryProgress?.markComplete(data.id, 'intermediate');
  });
  showMilestone(0);

  function mountMap() {
    const map = window.ReadingMap;
    if (!map) return;

    const groups = [
      ['發展與地區', [['dev-history', '行業歷程'], ['dev-world', '世界與香港']]],
      ['產業分工', [['dev-ecosystem', '參與者與分工'], ['perspective-map', '運作地圖'], ['dev-companies', '代表公司']]],
      ['價值與取捨', [['perspective-business', '商業模式'], ['perspective-scenario', '決策情境']]],
      ['觀察角度', [['industry-angles', '七個觀察角度'], ['advanced-angles', '進階觀察'], ['human-perspective', '人的角度']]],
      ['未來與職業', [['dev-future', '挑戰與選擇'], ['dev-careers', '職業與學習']]],
      ['情境練習', [['dev-quiz', '情境練習']]],
      ['資料來源', [['dev-sources', '資料來源']]]
    ].map(([label, chapters]) => ({
      label,
      links: chapters.map(([id, label]) => ({id, label, element:document.getElementById(id)})).filter(view => view.element)
    })).filter(group => group.links.length);
    const overview = map.create({title:'行業發展圖解', groups});
    const timeline = document.createElement('figure');
    timeline.className = 'reading-preview reading-preview-timeline';
    const guide = document.createElement('figcaption');
    guide.textContent = '主要轉折 · 選一個里程碑';
    const ordered = document.createElement('ol');
    ordered.className = 'reading-preview-strip reading-preview-flow';
    ordered.setAttribute('role', 'list');
    const count = data.milestones.length;
    for (const index of new Set([0, Math.floor((count - 1) / 2), count - 1])) {
      const milestone = data.milestones[index];
      if (!milestone) continue;
      const node = document.createElement('li');
      const launch = document.createElement('a');
      launch.href = '#dev-history';
      launch.className = 'reading-preview-step';
      const period = document.createElement('strong');
      period.textContent = milestone.period;
      const title = document.createElement('span');
      title.textContent = milestone.title;
      launch.append(period, title);
      launch.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        showMilestone(index);
        map.open('dev-history');
      });
      node.append(launch);
      ordered.append(node);
    }
    if (ordered.childElementCount) {
      timeline.append(guide, ordered);
      overview.querySelector('.reading-map-grid').before(timeline);
    }
    const navigation = document.createElement('nav');
    const hero = root.querySelector('.dev-hero');
    const oldNav = hero.querySelector('.dev-nav');
    const deepLink = oldNav.querySelector('a[href^="deep.html"]');
    if (deepLink) {
      deepLink.classList.add('dev-return');
      oldNav.after(deepLink);
    }
    oldNav.hidden = true;
    hero.classList.add('dev-hero-compact');
    hero.after(navigation, overview);
    const learningPath = document.getElementById('learning-path');
    if (learningPath) root.after(learningPath);
    map.mount({navigation, overview, views:groups.flatMap(group => group.links)});
  }
  // The optional chapters and shared map load in later deferred scripts.
  if (document.readyState === 'complete') mountMap();
  else document.addEventListener('DOMContentLoaded', mountMap, {once:true});
})();
