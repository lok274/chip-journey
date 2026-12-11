(() => {
  const overviewId = 'reading-map';
  let activeMap;

  function link(id, label, description) {
    const anchor = document.createElement('a');
    anchor.href = '#' + encodeURIComponent(id);
    anchor.className = 'reading-map-link';
    const name = document.createElement('strong');
    name.textContent = label;
    anchor.append(name);
    if (description) {
      const summary = document.createElement('span');
      summary.textContent = description;
      anchor.append(summary);
    }
    return anchor;
  }

  function create({title, groups}) {
    const section = document.createElement('section');
    section.id = overviewId;
    section.className = 'reading-map';
    const heading = document.createElement('h2');
    heading.id = 'reading-map-title';
    heading.textContent = title;
    section.setAttribute('aria-labelledby', heading.id);
    const grid = document.createElement('ul');
    grid.className = 'reading-map-grid';
    grid.setAttribute('role', 'list');
    for (const {label, links} of groups) {
      const node = document.createElement('li');
      if (links.length === 1) {
        const [entry] = links;
        node.append(link(entry.id, entry.label, entry.description));
      } else {
        const group = document.createElement('details');
        group.className = 'reading-map-group';
        group.name = 'reading-map-topics';
        const summary = document.createElement('summary');
        summary.textContent = label;
        group.append(summary);
        for (const entry of links) group.append(link(entry.id, entry.label, entry.description));
        node.append(group);
      }
      grid.append(node);
    }
    section.append(heading, grid);
    return section;
  }

  function idFromHash(hash) {
    try { return decodeURIComponent(hash.slice(1)); }
    catch { return ''; }
  }

  function mount({navigation, overview, views}) {
    if (!overview || !views.length) return;
    const panels = [{id:overview.id, element:overview}, ...views];
    const choices = new Map(panels.map(view => [view.id, view]));
    let current;
    let lastHash;

    if (!navigation) {
      navigation = document.createElement('nav');
      overview.before(navigation);
    }
    navigation.classList.add('reading-map-toolbar');
    navigation.setAttribute('aria-label', '章節導覽');
    const back = link(overview.id, '返回圖解');
    const label = document.createElement('label');
    label.append('切換章節');
    const select = document.createElement('select');
    for (const view of views) {
      const option = document.createElement('option');
      option.value = view.id;
      option.textContent = view.label || view.title || view.element.querySelector('h2, h3')?.textContent || view.id;
      select.append(option);
    }
    label.append(select);
    navigation.append(back, label);
    for (const {element} of panels) element.dataset.readingPanel = '';
    for (const {element} of views) {
      const returnRow = document.createElement('p');
      returnRow.className = 'reading-map-end';
      returnRow.append(link(overview.id, '返回圖解'));
      element.append(returnRow);
    }

    function resolve(id) {
      const target = document.getElementById(id);
      const view = choices.get(id) || panels.find(panel =>
        panel.aliases?.includes(id) || (target && panel.element.contains(target)));
      return view && {view, target:target || view.element};
    }

    function reveal({view, target}, {focus = false, scroll = false} = {}) {
      const changed = current !== view.id;
      for (const panel of panels) panel.element.hidden = panel !== view;
      navigation.hidden = view.element === overview;
      select.value = view.id;
      current = view.id;
      document.documentElement.dataset.readingView = current;

      for (const anchor of document.querySelectorAll('a[href^="#"]')) {
        const destination = idFromHash(anchor.getAttribute('href'));
        const route = resolve(destination);
        if (!route) continue;
        if (route.view !== view) anchor.removeAttribute('aria-current');
        else anchor.setAttribute('aria-current', 'location');
      }
      if (changed) document.dispatchEvent(new CustomEvent('reading-viewchange', {detail:{id:view.id, element:view.element, target}}));

      if (scroll && target.isConnected) {
        let parent = target.parentElement;
        while (parent && parent !== view.element) {
          if (parent.tagName === 'DETAILS') parent.open = true;
          parent = parent.parentElement;
        }
        target.scrollIntoView?.({block:'start', behavior:'instant'});
      }
      if (focus && target.isConnected) {
        const focusTarget = target.matches('section, div, article, main')
          ? ([...target.querySelectorAll('h1, h2, h3')].find(item => !item.closest('[hidden]')) || target)
          : target;
        if (!focusTarget.hasAttribute('tabindex') && !focusTarget.matches('a[href], button, input, select, textarea')) {
          focusTarget.tabIndex = -1;
        }
        focusTarget.focus({preventScroll:true});
      }
    }

    function sync(initial = false) {
      const hash = location.hash;
      if (!initial && hash === lastHash) return;
      lastHash = hash;
      const id = idFromHash(hash);
      const match = resolve(id);
      if (match) reveal(match, {focus:!initial, scroll:true});
      else if (!id || !document.getElementById(id) || !current) {
        reveal({view:panels[0], target:overview}, {focus:!initial, scroll:!initial});
      }
    }

    function open(id, {focus = true, scroll = true} = {}) {
      const match = resolve(id);
      if (!match) return false;
      const hash = '#' + encodeURIComponent(id);
      if (location.hash !== hash) location.hash = hash;
      lastHash = hash;
      reveal(match, {focus, scroll});
      return true;
    }

    document.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest('a[href^="#"]:not([target])');
      if (anchor && open(idFromHash(anchor.getAttribute('href')))) event.preventDefault();
    });
    select.addEventListener('change', () => open(select.value));
    window.addEventListener('hashchange', () => sync());
    activeMap = {open};
    sync(true);
    return activeMap;
  }

  window.ReadingMap = {create, mount, open:(...args) => activeMap?.open(...args) || false};
})();
