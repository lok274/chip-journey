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
  const tocLinks = [...document.querySelectorAll('.studio-nav a[href^="#"]')];
  const mobile = window.matchMedia?.('(max-width: 900px)');
  let open = false;
  const sidebarBody = sidebar.querySelector('.studio-sidebar-body');
  const labels = sidebarBody.querySelectorAll(':scope > .studio-nav-label');
  const modules = sidebarBody.querySelector(':scope > .studio-modules');
  const toc = sidebarBody.querySelector(':scope > .studio-nav');
  if (labels.length === 2 && modules && toc) {
    const switcher = document.createElement('details');
    switcher.className = 'studio-industry-switcher';
    const currentName = modules.querySelector('[aria-current="page"] strong')?.textContent || '切換行業';
    const summary = document.createElement('summary');
    summary.textContent = `${currentName} ▾`;
    switcher.append(summary);
    switcher.append(labels[0], modules);
    sidebarBody.prepend(labels[1], toc, switcher);
  }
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
    if (window.ReadingMap?.open(input.id)) return;
    input.scrollIntoView?.({ block: 'center' });
    input.focus({ preventScroll: true });
  });
  if ('IntersectionObserver' in window && tocLinks.length) {
    const sections = tocLinks.map(link => document.getElementById(link.getAttribute('href').slice(1))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      if (document.documentElement.dataset.readingView) return;
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      tocLinks.forEach(link => link.removeAttribute('aria-current'));
      const active = tocLinks.find(link => link.getAttribute('href') === `#${visible.target.id}`);
      active?.setAttribute('aria-current', 'location');
    }, { rootMargin: '-84px 0px -55% 0px', threshold: [0, .2, .5] });
    sections.forEach(section => observer.observe(section));
  }
  window.addEventListener('chip-progress', event => {
    const { completed, total } = event.detail || {};
    if (!Number.isFinite(completed) || !Number.isFinite(total) || total < 1) return;
    const value = Math.max(0, Math.min(completed, total));
    progress.textContent = `已完成 ${value} / ${total} 步驟`;
    progress.insertAdjacentHTML('beforeend', `<span class="studio-progress-dots" aria-hidden="true">${Array.from({ length:total }, (_, i) => `<i class="${i < value ? 'is-done' : ''}"></i>`).join('')}</span>`);
    heroProgress.textContent = `${value} / ${total}`;
    heroBar.max = total;
    heroBar.value = value;
    tocLinks.find(link => link.getAttribute('href') === '#lab')?.classList.toggle('is-complete', value === total);
  });

  syncMenu();
})();

window.StudioGlossary = function mountStudioGlossary(items) {
  const popover = document.getElementById('term-popover');
  if (!popover || !Array.isArray(items)) return;
  popover.setAttribute('role', 'tooltip');
  let active = null;
  function hide() {
    if (active) active.removeAttribute('aria-describedby');
    active = null;
    popover.hidden = true;
  }
  function show(term) {
    const item = items.find(entry => entry.term === term.dataset.term);
    if (!item) return;
    if (active && active !== term) active.removeAttribute('aria-describedby');
    active = term;
    term.setAttribute('aria-describedby', 'term-popover');
    popover.textContent = `${item.term}：${item.definition}`;
    popover.hidden = false;
    const rect = term.getBoundingClientRect();
    const left = Math.min(Math.max(16, rect.left), window.innerWidth - popover.offsetWidth - 16);
    const below = rect.bottom + 8;
    popover.style.left = `${Math.max(16, left)}px`;
    popover.style.top = `${below + popover.offsetHeight <= window.innerHeight - 16 ? below : Math.max(16, rect.top - popover.offsetHeight - 8)}px`;
  }
  document.addEventListener('pointerover', event => {
    if (event.pointerType !== 'touch') {
      const term = event.target.closest?.('[data-term]');
      if (term && term !== active) show(term);
    }
  });
  document.addEventListener('pointerout', event => {
    const term = event.target.closest?.('[data-term]');
    if (term && term === active && !term.contains(event.relatedTarget) && document.activeElement !== term) hide();
  });
  document.addEventListener('focusin', event => {
    const term = event.target.closest?.('[data-term]');
    if (term) show(term);
  });
  document.addEventListener('focusout', event => { if (event.target === active) hide(); });
  document.addEventListener('click', event => {
    const term = event.target.closest?.('[data-term]');
    if (term) show(term);
    else hide();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
  window.addEventListener('scroll', hide, { passive:true });
};
