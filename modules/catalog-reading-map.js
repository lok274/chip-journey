(() => {
  const overview = document.getElementById('reading-map');
  if (!overview) return;

  const sectionLinks = overview.querySelectorAll('a[href^="#"]');
  const views = Array.from(sectionLinks, link => {
    const id = link.hash.slice(1);
    const heading = document.getElementById(id);
    return {id, label: heading?.textContent, element: heading?.closest('section')};
  }).filter(view => view.element);
  window.ReadingMap?.mount({
    navigation: document.querySelector('.catalog-reading-navigation'),
    overview,
    views
  });
})();
