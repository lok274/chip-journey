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
})();
