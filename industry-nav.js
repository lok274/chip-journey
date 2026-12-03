(() => {
  document.querySelectorAll('.studio-group-toggle').forEach(button => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const expanded = !!panel.querySelector('[aria-current="page"]');
    panel.hidden = !expanded;
    button.setAttribute('aria-expanded', String(expanded));
    button.hidden = false;
    button.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
    });
  });
})();
