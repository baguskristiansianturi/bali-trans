(() => {
  'use strict';

  const API = 'https://bali-trans-api-production.up.railway.app/api/v1/packages';
  const SLUG = 'bedugul-tour-bali';
  const text = (node, value) => { if (node && value != null) node.textContent = String(value); };
  const element = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value != null) node.textContent = String(value);
    return node;
  };
  const money = value => new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0
  }).format(Number(value || 0));

  function updateMetadata(pkg) {
    if (pkg.seoTitle) document.title = pkg.seoTitle;
    if (pkg.seoDescription) {
      const description = document.querySelector('meta[name="description"]');
      const ogDescription = document.querySelector('meta[property="og:description"]');
      const twitterDescription = document.querySelector('meta[name="twitter:description"]');
      [description, ogDescription, twitterDescription].forEach(node => {
        if (node) node.setAttribute('content', pkg.seoDescription);
      });
    }
    if (pkg.seoTitle) {
      ['meta[property="og:title"]', 'meta[name="twitter:title"]'].forEach(selector => {
        const node = document.querySelector(selector);
        if (node) node.setAttribute('content', pkg.seoTitle);
      });
    }
    if (pkg.imageUrl) {
      ['meta[property="og:image"]', 'meta[name="twitter:image"]'].forEach(selector => {
        const node = document.querySelector(selector);
        if (node) node.setAttribute('content', pkg.imageUrl);
      });
    }
  }

  function updateDescription(pkg) {
    const title = document.querySelector('#bedugul-title');
    text(title, pkg.name);
    const heroCopy = document.querySelector('.dolphin-hero-content > p:not(.dolphin-hero-subtitle)');
    text(heroCopy, pkg.summary);
    const description = document.querySelector('.dolphin-description-copy');
    if (description && pkg.description) {
      description.querySelectorAll('p').forEach(node => node.remove());
      String(pkg.description).split(/\n\s*\n/).filter(Boolean).forEach(paragraph => {
        description.append(element('p', '', paragraph.trim()));
      });
    }
    if (pkg.imageUrl) {
      const image = document.querySelector('.dolphin-description-media img');
      if (image) {
        image.src = pkg.imageUrl;
        image.alt = pkg.imageAlt || pkg.name;
      }
    }
  }

  function updatePrices(pkg) {
    const grid = document.querySelector('.bedugul-plan-grid');
    if (!grid || !Array.isArray(pkg.prices) || !pkg.prices.length) return;
    grid.replaceChildren();
    pkg.prices.forEach((price, index) => {
      const card = element('article', 'dolphin-package-card');
      const body = element('div', 'dolphin-package-card-body');
      const heading = element('div', 'bedugul-package-heading');
      heading.append(element('span', 'dolphin-package-tag', 'PAKET ' + String(index + 1).padStart(2, '0')));
      heading.append(element('h3', '', price.label || 'Pilihan paket'));
      heading.append(element('p', '', 'Pilihan layanan Bedugul Tour Bali.'));
      const priceBox = element('div', 'bedugul-package-price');
      priceBox.append(element('small', '', 'Harga'));
      priceBox.append(element('strong', '', money(price.amount)));
      priceBox.append(element('span', '', '/ ' + (price.unit || 'paket')));
      const groups = element('div', 'bedugul-package-inclusions');
      const included = element('div', 'bedugul-inclusion-group');
      included.append(element('h4', '', 'Termasuk'));
      const includedList = element('ul', 'dolphin-inclusion-list');
      (Array.isArray(price.included) ? price.included : []).forEach(item => includedList.append(element('li', 'is-included', item)));
      if (!includedList.children.length) includedList.append(element('li', 'is-included', 'Rincian dikonfirmasi sebelum pemesanan.'));
      included.append(includedList);
      const excluded = element('div', 'bedugul-inclusion-group');
      excluded.append(element('h4', '', 'Tidak termasuk'));
      const excludedList = element('ul', 'dolphin-inclusion-list');
      (Array.isArray(price.excluded) ? price.excluded : []).forEach(item => excludedList.append(element('li', 'is-excluded', item)));
      if (!excludedList.children.length) excludedList.append(element('li', 'is-excluded', 'Biaya di luar rincian paket.'));
      excluded.append(excludedList);
      groups.append(included, excluded);
      const cta = element('a', 'dolphin-primary-cta bedugul-package-cta', 'Tanyakan ' + (price.label || 'Paket'));
      cta.href = 'https://wa.me/628218187917?text=' + encodeURIComponent('Halo Bali Trans, saya ingin menanyakan ' + (price.label || 'paket') + ' ' + pkg.name + '.');
      body.append(heading, priceBox, groups, cta);
      card.append(body);
      grid.append(card);
    });
  }

  function updateItinerary(pkg) {
    const timeline = document.querySelector('.dolphin-timeline');
    if (!timeline || !Array.isArray(pkg.itinerary) || !pkg.itinerary.length) return;
    const note = timeline.querySelector('.dolphin-itinerary-note');
    timeline.querySelectorAll('.dolphin-timeline-item').forEach(node => node.remove());
    pkg.itinerary.forEach((stop, index) => {
      const item = element('article', 'dolphin-timeline-item');
      item.append(element('span', 'dolphin-timeline-number', index + 1));
      item.append(element('div', 'dolphin-timeline-time', stop.time || ''));
      const copy = element('div', 'dolphin-timeline-copy');
      copy.append(element('h3', '', stop.title || 'Lokasi perjalanan'));
      if (stop.note) copy.append(element('p', '', stop.note));
      item.append(copy);
      timeline.insertBefore(item, note || null);
    });
  }

  function updateFAQs(pkg) {
    const grid = document.querySelector('.dolphin-faq-grid');
    if (!grid || !Array.isArray(pkg.faqs)) return;
    grid.replaceChildren();
    pkg.faqs.forEach(faq => {
      const details = element('details');
      details.append(element('summary', '', faq.question || 'Pertanyaan'));
      details.append(element('p', '', faq.answer || ''));
      grid.append(details);
    });
  }

  function applyPackage(pkg) {
    if (!pkg || pkg.status !== 'published') return;
    updateMetadata(pkg);
    updateDescription(pkg);
    updatePrices(pkg);
    updateItinerary(pkg);
    updateFAQs(pkg);
    document.documentElement.dataset.cmsPackage = 'published';
  }

  async function load() {
    try {
      const response = await fetch(API + '/' + encodeURIComponent(SLUG), {
        headers: { Accept: 'application/json' },
        cache: 'no-store'
      });
      if (!response.ok) return;
      applyPackage(await response.json());
    } catch (error) {
      console.warn('Bali Trans published Bedugul data is temporarily unavailable.', error);
    }
  }

  load();
})();
