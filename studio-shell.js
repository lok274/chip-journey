(() => {
  const menu = document.getElementById('studio-menu');
  const sidebar = document.getElementById('studio-sidebar');
  const backdrop = document.getElementById('studio-backdrop');
  const closeButton = document.getElementById('studio-close');
  const themeButton = document.getElementById('studio-theme');
  const searchButton = document.getElementById('studio-search');
  const progress = document.getElementById('studio-progress');
  const heroProgress = document.getElementById('studio-hero-progress');
  const heroBar = document.getElementById('studio-hero-bar');
  const mobile = window.matchMedia?.('(max-width: 900px)');
  let open = false;
  window.StudioTheme.mount(themeButton, theme => {
    themeButton.innerHTML = theme === 'dark' ? '<b aria-hidden="true">☀</b> <span class="studio-theme-label">淺色模式</span>' : '<b aria-hidden="true">☾</b> <span class="studio-theme-label">深色模式</span>';
  });

  function syncMenu() {
    const isMobile = mobile ? mobile.matches : window.innerWidth <= 900;
    if (!isMobile) open = false;
    sidebar.classList.toggle('is-open', open);
    sidebar.inert = isMobile && !open;
    if (isMobile && !open) sidebar.setAttribute('aria-hidden', 'true');
    else sidebar.removeAttribute('aria-hidden');
    backdrop.hidden = !open;
    menu.setAttribute('aria-expanded', String(open));
  }

  function closeMenu(restoreFocus = true) {
    if (!open) return;
    open = false;
    syncMenu();
    if (restoreFocus) menu.focus();
  }

  menu.addEventListener('click', () => {
    if (open) { closeMenu(); return; }
    open = true;
    syncMenu();
    (closeButton || sidebar.querySelector('a, button'))?.focus();
  });
  closeButton?.addEventListener('click', () => closeMenu());
  backdrop.addEventListener('click', () => closeMenu());
  sidebar.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open) closeMenu();
  });
  if (mobile?.addEventListener) mobile.addEventListener('change', syncMenu);
  else window.addEventListener('resize', syncMenu);

  searchButton.addEventListener('click', () => {
    const input = document.getElementById('glossary-search');
    if (!input) return;
    input.scrollIntoView?.({ block: 'center' });
    input.focus({ preventScroll: true });
  });
  window.addEventListener('chip-progress', event => {
    const { completed, total } = event.detail || {};
    if (!Number.isFinite(completed) || !Number.isFinite(total) || total < 1) return;
    const value = Math.max(0, Math.min(completed, total));
    progress.textContent = `已完成 ${value} / ${total} 步驟`;
    heroProgress.textContent = `${value} / ${total}`;
    heroBar.max = total;
    heroBar.value = value;
  });

  syncMenu();
})();
