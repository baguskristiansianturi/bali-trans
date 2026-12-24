(() => {
  'use strict';
  const API = 'https://bali-trans-api-production.up.railway.app/api/v1/packages';
  const card = [...document.querySelectorAll('.tc-card')].find(node =>
    node.querySelector('a[href="./bedugul-tour.html"]')
  );
  if (!card) return;
  fetch(API, { headers: { Accept: 'application/json' }, cache: 'no-store' })
    .then(response => response.ok ? response.json() : [])
    .then(packages => {
      const pkg = Array.isArray(packages)
        ? packages.find(item => item.slug === 'bedugul-tour-bali' && item.status === 'published')
        : null;
      if (!pkg) return;
      const title = card.querySelector('h3');
      const summary = card.querySelector('.tc-card-body p');
      const image = card.querySelector('.tc-photo img');
      if (title) title.textContent = pkg.name || title.textContent;
      if (summary && pkg.summary) summary.textContent = pkg.summary;
      if (image && pkg.imageUrl) {
        image.src = pkg.imageUrl;
        image.alt = pkg.imageAlt || pkg.name || 'Bedugul Tour Bali';
      }
      card.dataset.cmsStatus = 'published';
      card.dataset.packageSlug = pkg.slug;
    })
    .catch(error => console.warn('Published One Day Tour catalogue is temporarily unavailable.', error));
})();
