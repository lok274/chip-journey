(() => {
  const button = document.getElementById('catalog-theme');
  const system = window.matchMedia?.('(prefers-color-scheme: dark)');
  let preference;
  try { preference = localStorage.getItem('chip-journey-theme'); } catch {}
  if (preference !== 'dark' && preference !== 'light') preference = null;
  function apply(mode) {
    document.documentElement.dataset.theme = mode;
    button.textContent = mode === 'dark' ? '☀ 淺色模式' : '☾ 深色模式';
    button.setAttribute('aria-label', mode === 'dark' ? '切換至淺色模式' : '切換至深色模式');
    button.setAttribute('aria-pressed', String(mode === 'dark'));
  }
  button.addEventListener('click', () => {
    preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(preference);
    try { localStorage.setItem('chip-journey-theme', preference); } catch {}
  });
  system?.addEventListener?.('change', event => { if (!preference) apply(event.matches ? 'dark' : 'light'); });
  apply(preference || (system?.matches ? 'dark' : 'light'));
})();
