(() => {
  const key = 'chip-journey-level-progress-v1';
  const levels = ['basic', 'intermediate', 'advanced'];
  const validId = id => typeof id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
  let state = Object.create(null);
  let persistent = true;

  function decode(raw) {
    const result = Object.create(null);
    try {
      const saved = JSON.parse(raw);
      if (!saved || saved.version !== 1 || !saved.industries || typeof saved.industries !== 'object' || Array.isArray(saved.industries)) return result;
      for (const [id, value] of Object.entries(saved.industries)) {
        if (!validId(id) || !value || typeof value !== 'object' || Array.isArray(value)) continue;
        const complete = Object.create(null);
        for (const level of levels) if (value[level] === true) complete[level] = true;
        if (Object.keys(complete).length) result[id] = complete;
      }
    } catch { /* Ignore malformed or absent saved progress. */ }
    return result;
  }

  function refresh() {
    if (!persistent) return;
    try { state = decode(localStorage.getItem(key)); }
    catch { persistent = false; }
  }

  function notify() {
    document.dispatchEvent(new CustomEvent('industry-progress-change'));
  }

  refresh();
  window.IndustryProgress = Object.freeze({
    get(id) {
      const record = validId(id) && state[id];
      return Object.fromEntries(levels.map(level => [level, record?.[level] === true]));
    },
    hasAny() {
      return Object.values(state).some(record => levels.some(level => record?.[level] === true));
    },
    markComplete(id, level) {
      if (!validId(id) || !levels.includes(level)) return persistent;
      refresh();
      if (!state[id]) state[id] = Object.create(null);
      state[id][level] = true;
      if (persistent) {
        try { localStorage.setItem(key, JSON.stringify({ version:1, industries:state })); }
        catch { persistent = false; }
      }
      notify();
      return persistent;
    },
    clear() {
      state = Object.create(null);
      if (persistent) {
        try { localStorage.removeItem(key); }
        catch { persistent = false; }
      }
      notify();
      return persistent;
    },
    isPersistent() { return persistent; }
  });

  window.addEventListener('storage', event => {
    if (!persistent || (event.key !== key && event.key !== null)) return;
    state = event.key === null ? Object.create(null) : decode(event.newValue);
    notify();
  });
})();
