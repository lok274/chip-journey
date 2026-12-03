window.StudioTheme = {
  mount(button, render) {
    const system = window.matchMedia?.('(prefers-color-scheme: dark)');
    let preference = null;
    try {
      const saved = localStorage.getItem('chip-journey-theme');
      if (saved === 'light' || saved === 'dark') preference = saved;
    } catch { /* Storage may be unavailable. */ }

    function apply(mode) {
      document.documentElement.dataset.theme = mode;
      render(mode);
      button.setAttribute('aria-label', mode === 'dark' ? '切換至淺色模式' : '切換至深色模式');
      button.setAttribute('aria-pressed', String(mode === 'dark'));
    }

    button.addEventListener('click', () => {
      preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(preference);
      try { localStorage.setItem('chip-journey-theme', preference); } catch { /* Session remains usable. */ }
    });
    system?.addEventListener?.('change', event => { if (!preference) apply(event.matches ? 'dark' : 'light'); });
    apply(preference || (system?.matches ? 'dark' : 'light'));
  }
};
