(() => {
  const root = document.getElementById('learning-path');
  const progress = window.IndustryProgress;
  if (!root || !progress) return;
  const id = root.dataset.industry;
  const current = root.dataset.level;
  const levels = [
    { id:'basic', label:'初階：認識基礎', description:'辨認概念、角色與常用術語', href:id === 'chip' ? 'chip.html' : './' },
    { id:'intermediate', label:'中階：分析行業', description:'比較分工、案例與選擇', href:'development.html?v=companies-20261203' },
    { id:'advanced', label:'高階：綜合應用', description:'運用原理，分析風險與取捨', href:'deep.html?v=deep-20261203' }
  ];
  root.innerHTML = `<nav class="learning-path" aria-label="行業學習路線">
    <div class="learning-path-head"><div><span class="learning-path-kicker">LEARNING PATH · 學習層級</span><p class="learning-path-title">選擇適合你的程度</p></div><div><label for="learning-path-progress" id="learning-path-label">已完成 0 / 3 層</label><progress id="learning-path-progress" value="0" max="3"></progress></div></div>
    <ol class="learning-path-levels">${levels.map(level => `<li><a href="${level.href}"${level.id === current ? ' aria-current="page"' : ''}><strong>${level.label}</strong><span>${level.description}</span><small data-level-status="${level.id}">未完成</small></a></li>`).join('')}</ol>
    <a class="learning-path-subjects" href="${id === 'chip' ? '' : '../'}subjects.html?industry=${encodeURIComponent(id)}&amp;level=${encodeURIComponent(current)}">探索相關學科知識 →</a>
    <div class="learning-path-actions"><button type="button" id="learning-path-clear" hidden>清除本機所有行業進度</button><p id="learning-path-message" role="status"></p></div>
  </nav>`;
  const clearButton = root.querySelector('#learning-path-clear');
  const footer = document.querySelector('footer');
  if (footer) {
    const tools = document.createElement('div');
    tools.className = 'footer-progress-tools';
    tools.append(clearButton);
    footer.append(tools);
  }

  function update() {
    const state = progress.get(id);
    let count = 0;
    for (const level of levels) {
      const completed = state[level.id];
      if (completed) count++;
      root.querySelector(`[data-level-status="${level.id}"]`).textContent = completed ? '✓ 已完成' : '未完成';
    }
    root.querySelector('#learning-path-progress').value = count;
    root.querySelector('#learning-path-label').textContent = `已完成 ${count} / 3 層`;
    const hasAny = typeof progress.hasAny === 'function'
      ? progress.hasAny()
      : count > 0;
    clearButton.hidden = !hasAny;
    root.querySelector('#learning-path-message').textContent = progress.isPersistent() ? '' : '瀏覽器儲存不可用；本頁進度在離開後不能保存。';
  }
  clearButton.addEventListener('click', () => {
    if (!window.confirm('清除這個瀏覽器內所有行業的學習進度？此操作無法復原。')) return;
    const saved = progress.clear();
    root.querySelector('#learning-path-message').textContent = saved ? '已清除這個瀏覽器的所有行業進度。' : '未能保存清除操作；重新開啟後可能仍顯示原有進度。';
  });
  document.addEventListener('industry-progress-change', update);
  update();
})();
