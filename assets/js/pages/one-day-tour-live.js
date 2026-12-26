(() => {
  'use strict';
  const API = 'https://bali-trans-api-production.up.railway.app/api/v1/catalog/products?commercial_group=day_tour&limit=100';
  const card = [...document.querySelectorAll('.tc-card')].find(node =>
    node.querySelector('a[href="./bedugul-tour.html"]')
  );
  if (!card) return;
  card.hidden = true;
  const count = document.getElementById('tc-result-count');
  if (count) count.textContent = document.querySelectorAll('.tc-card:not([hidden])').length + ' pilihan';
  fetch(API, { headers: { Accept: 'application/json' }, cache: 'no-store' })
    .then(response => response.ok ? response.json() : Promise.reject(new Error('Katalog tidak tersedia')))
    .then(data => {
      const product = (Array.isArray(data.items) ? data.items : []).find(item => item.slug === 'bedugul-tour-bali');
      if (!product) return;
      const title = card.querySelector('h3');
      const summary = card.querySelector('.tc-card-body p');
      const image = card.querySelector('.tc-photo img');
      if (title) title.textContent = product.name || title.textContent;
      if (summary && product.summary) summary.textContent = product.summary;
      const content = product.content && typeof product.content === 'object' ? product.content : {};
      if (image && content.image_url) {
        image.src = content.image_url;
        image.alt = content.image_alt || product.name || 'Bedugul Tour Bali';
      }
      card.dataset.cmsStatus = 'published';
      card.dataset.packageSlug = product.slug;
      card.hidden = false;
      const count = document.getElementById('tc-result-count');
      if (count) count.textContent = document.querySelectorAll('.tc-card:not([hidden])').length + ' pilihan';
    })
    .catch(error => console.warn('Published One Day Tour catalogue is temporarily unavailable.', error));
})();
