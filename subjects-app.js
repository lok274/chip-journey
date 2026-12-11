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
      intro.append(element('p', '選擇程度和學科，查看知識點、例題及練習。'));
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
        if (references) overview.append(link('繼續學習與參考資料', '#subject-references-heading', 'subject-map-references'));
        content.append(overview);
      }
      const views = [];
      for (const [index, item] of lessons.entries()) {
        const card = element('article', null, 'subject-card');
        card.id = `subject-${index + 1}`;
        card.append(element('h2', item.subject));
        card.append(element('h3', item.lesson.topic));
        const points = element('ul', null, 'subject-points');
        for (const point of (item.lesson.knowledgePoints || [])) points.append(element('li', point));
        card.append(points);
        card.append(element('h4', '先理解'));
        card.append(element('p', item.lesson.explanation));
        card.append(element('h4', '行業怎樣用'));
        card.append(element('p', item.lesson.application));
        const example = element('div', null, 'subject-example');
        example.append(element('h4', '一步一步看例子'));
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
