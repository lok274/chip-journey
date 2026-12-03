(() => {
  const button = document.getElementById('catalog-theme');
  window.StudioTheme.mount(button, mode => {
    button.textContent = mode === 'dark' ? '☀ 淺色模式' : '☾ 深色模式';
  });
})();
