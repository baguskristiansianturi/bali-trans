/* Destination Hub — catalog view, separate from editorial article detail. */
(function () {
  'use strict';

  let destinationMasterPromise = null;
  const publishedStatus = 'PUBLISHED';
  const categoryLabels = {
    beach: 'Pantai',
    temple: 'Pura',
    waterfall: 'Air Terjun',
    'rice-terrace': 'Sawah',
    village: 'Desa',
    forest: 'Hutan',
    cliff: 'Tebing',
    'hill-viewpoint': 'Bukit & Pemandangan',
    lake: 'Danau',
    mountain: 'Gunung',
    'garden-park': 'Taman',
    market: 'Pasar',
    'museum-library': 'Museum & Perpustakaan',
    vihara: 'Vihara',
    monument: 'Monumen',
    'palace-water-palace': 'Istana & Taman Air',
    'hot-spring': 'Pemandian Air Panas',
    'gate-landmark': 'Landmark',
    'national-park': 'Taman Nasional',
    mangrove: 'Mangrove',
    bridge: 'Jembatan',
    'farm-plantation': 'Perkebunan',
    'hidden-gem': 'Hidden Gem'
  };

  function escapeDestinationText(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character]));
  }

  function getDestinationMaster() {
    if (!destinationMasterPromise) {
      destinationMasterPromise = fetch('./content/bali-master-data.json')
        .then(response => {
          if (!response.ok) throw new Error('Destination master data could not be loaded.');
          return response.json();
        })
        .catch(error => {
          destinationMasterPromise = null;
          throw error;
        });
    }
    return destinationMasterPromise;
  }

  function getPublishedDestinationEntries(master) {
    const records = Array.isArray(master.destinations) ? master.destinations : [];
    const articles = Array.isArray(BALI_BLOGS) ? BALI_BLOGS : [];
    return articles
      .filter(article => article.publicationStatus === publishedStatus && article.relatedDestinationId)
      .map(article => {
        const destination = records.find(record => record.id === article.relatedDestinationId);
        if (!destination || destination.record_kind !== 'place') return null;
        const category = (master.destination_categories || []).find(item => item.id === destination.primary_category_id);
        const region = (master.editorial_regions || []).find(item => item.id === destination.region_id);
        const adminArea = (master.administrative_areas || []).find(item => item.id === destination.admin_area_id);
        const locationKey = destination.subregion || (adminArea && adminArea.name) || (region && region.name) || 'Bali';
        const locationLabel = locationKey.split('&')[0].trim();
        const locationMeta = [adminArea && adminArea.name, region && region.name].filter(Boolean).join(' · ');
        return {
          article,
          destination,
          category,
          region,
          adminArea,
          locationKey,
          locationLabel,
          locationMeta,
          masterIndex: records.indexOf(destination)
        };
      })
      .filter(Boolean);
  }

  function renderDestinationHubView() {
    return `
      <div class="destination-hub">
        <div class="destination-hub__intro destination-hub__container">
          <nav class="destination-hub__breadcrumb" aria-label="Breadcrumb">
            <a href="./index.html">Beranda</a><span aria-hidden="true">/</span><span aria-current="page">Destinasi</span>
          </nav>
          <header class="destination-hub__heading">
            <p class="destination-hub__kicker">JELAJAHI PULAU DEWATA</p>
            <h1>Jelajahi Destinasi Bali</h1>
            <p class="destination-hub__description">Temukan beragam tempat menarik di Bali. Pilih kawasan yang ingin dijelajahi, lalu saring berdasarkan jenis destinasi seperti pantai, gunung, sawah, dan lainnya.</p>
            <div class="destination-hub__search"><label class="destination-hub__search-label" for="destinationHubSearch">Cari destinasi di Bali</label><div class="destination-hub__search-field"><i class="fas fa-search" aria-hidden="true"></i><input id="destinationHubSearch" type="search" placeholder="Cari pantai, gunung, tempat tersembunyi…" autocomplete="off"><button type="button" id="destinationHubSearchClear" aria-label="Hapus pencarian" hidden>×</button></div></div>
          </header>
        </div>

        <div class="destination-hub__filter-wrap">
          <section class="destination-hub__filter-section destination-hub__container" aria-labelledby="destinationHubLocationTitle">
            <div class="destination-hub__filter-heading">
              <div><p class="destination-hub__kicker">JENIS DESTINASI</p><h2 id="destinationHubCategoryTitle">Jelajahi berdasarkan kategori</h2><p>Pantai, gunung, hidden gem, dan ragam tempat lainnya.</p></div>
              <div class="destination-hub__carousel-controls">
                <button type="button" data-destination-scroll="destinationHubLocations" data-direction="-1" aria-label="Geser lokasi ke kiri"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>
                <button type="button" data-destination-scroll="destinationHubLocations" data-direction="1" aria-label="Geser lokasi ke kanan"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>
              </div>
            </div>
            <div class="destination-hub__location-track" id="destinationHubLocations" aria-label="Lokasi destinasi">
              <span class="destination-hub__filter-loading">Memuat lokasi…</span>
            </div>
          </section>

          <section class="destination-hub__filter-section destination-hub__container destination-hub__filter-section--categories" aria-labelledby="destinationHubCategoryTitle">
            <div class="destination-hub__filter-heading">
              <div><p class="destination-hub__kicker">LOKASI</p><h2 id="destinationHubLocationTitle">Pilih kawasan</h2><p>Saring destinasi berdasarkan area di Bali.</p></div>
              <div class="destination-hub__carousel-controls">
                <button type="button" data-destination-scroll="destinationHubCategories" data-direction="-1" aria-label="Geser kategori ke kiri"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>
                <button type="button" data-destination-scroll="destinationHubCategories" data-direction="1" aria-label="Geser kategori ke kanan"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>
              </div>
            </div>
            <nav class="destination-hub__category-track" id="destinationHubCategories" aria-label="Carousel kategori destinasi">
              <span class="destination-hub__filter-loading">Memuat kategori…</span>
            </nav>
          </section>
        </div>

        <main class="destination-hub__container destination-hub__main">
          <section class="destination-hub__results" aria-labelledby="destinationHubResultsTitle">
            <div class="destination-hub__section-heading">
              <div><p class="destination-hub__kicker">KOLEKSI DESTINASI</p><h2 id="destinationHubResultsTitle">Semua destinasi Bali</h2></div>
              <span class="destination-hub__result-count" id="destinationHubResultCount">— cerita</span>
            </div>
            <div id="destinationHubCards" aria-live="polite">
              <div class="destination-hub__loading"><span class="destination-hub__spinner"></span><p>Menyiapkan koleksi destinasi…</p></div>
            </div>
          </section>
          <section class="destination-hub__editorial" aria-labelledby="destinationHubEditorialTitle">
            <p class="destination-hub__kicker">CERITA DARI PULAU DEWATA</p>
            <h2 id="destinationHubEditorialTitle">Bali dan ragam pesonanya</h2>
            <p>Bali menyimpan bentang alam dan kehidupan budaya yang beragam. Garis pantai bertemu kawasan perbukitan, sawah dan desa, sementara pura serta tempat bersejarah tetap menjadi bagian dari kehidupan masyarakat setempat.</p>
            <p>Setiap kawasan memiliki suasana dan cerita yang berbeda. Jelajahi pilihan destinasi berdasarkan lokasi dan jenis tempat untuk menemukan sisi Bali yang ingin Anda kenal lebih dekat.</p>
          </section>
        </main>
      </div>`;
  }

  function renderDestinationCard(entry) {
    const article = entry.article;
    const destination = entry.destination;
    const category = categoryLabels[destination.primary_category_id] || (entry.category && entry.category.name) || 'Destinasi';
    const image = article.image || '';
    const title = article.title || destination.name;
    const description = article.snippet || article.description || 'Kenali destinasi ini dan temukan cerita menarik dari kawasan sekitarnya.';
    const href = article.url || ('?page=blog-read&item=' + encodeURIComponent(article.id));
    const location = entry.locationLabel || destination.name;
    return `
      <a class="destination-hub__card" href="${escapeDestinationText(href)}" aria-label="Baca artikel ${escapeDestinationText(title)}">
        <div class="destination-hub__card-image">
          <img src="${escapeDestinationText(image)}" alt="${escapeDestinationText(article.imageAlt || title)}" loading="lazy" decoding="async" width="800" height="560">
          <span class="destination-hub__image-label destination-hub__image-label--region">${escapeDestinationText(location)}</span>
          <span class="destination-hub__image-label destination-hub__image-label--category">${escapeDestinationText(category)}</span>
        </div>
        <div class="destination-hub__card-copy">
          <p class="destination-hub__card-location">${escapeDestinationText(entry.locationMeta || 'Bali')}</p>
          <h3>${escapeDestinationText(title)}</h3>
          <p class="destination-hub__card-description">${escapeDestinationText(description)}</p>
          <span class="destination-hub__card-link">Baca cerita <span aria-hidden="true">→</span></span>
        </div>
      </a>`;
  }

  function renderDestinationEmptyState(categoryName, locationName) {
    const parts = [];
    if (categoryName) parts.push(categoryName.toLowerCase());
    if (locationName) parts.push('di ' + locationName);
    const selected = parts.length ? ' untuk ' + parts.join(' ') : '';
    return `
      <div class="destination-hub__empty">
        <div class="destination-hub__empty-mark" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M7 36.5 18.5 13l8 15 5-8 9.5 16.5H7Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="34" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/></svg></div>
        <h3>Belum ada cerita destinasi</h3>
        <p>Belum ada artikel yang diterbitkan${escapeDestinationText(selected)}. Cerita baru akan muncul di sini setelah dipublikasikan.</p>
      </div>`;
  }

  function initDestinationHub(initialFilter) {
    const root = document.querySelector('.destination-hub');
    if (!root) return;
    const locationTrack = root.querySelector('#destinationHubLocations');
    const categoryTrack = root.querySelector('#destinationHubCategories');
    const cards = root.querySelector('#destinationHubCards');
    const count = root.querySelector('#destinationHubResultCount');
    const title = root.querySelector('#destinationHubResultsTitle');
    const params = new URLSearchParams(window.location.search);\n    const searchInput = root.querySelector('#destinationHubSearch');\n    const searchClear = root.querySelector('#destinationHubSearchClear');

    getDestinationMaster().then(master => {
      if (!root.isConnected) return;
      const entries = getPublishedDestinationEntries(master);
      const categories = (master.destination_categories || []).filter(category => category.id !== 'other-review').map(category => ({...category, displayName: categoryLabels[category.id] || category.name}));\n      if (entries.some(entry => (entry.article.tags || entry.destination.characteristic_tags || []).includes('hidden-gem'))) categories.push({id:'hidden-gem',name:'Hidden Gem',displayName:'Hidden Gem'});
      const locations = [...new Map(entries.map(entry => [entry.locationKey, entry])).values()]
        .map(entry => ({
          id: entry.locationKey,
          label: entry.locationLabel,
          meta: entry.locationMeta,
          image: entry.article.image || '',
          count: entries.filter(item => item.locationKey === entry.locationKey).length
        }));

      const requestedCategory = initialFilter || params.get('item') || params.get('kategori') || 'all';
      let selectedCategory = categories.some(category => category.id === requestedCategory) ? requestedCategory : 'all';
      let selectedLocation = locations.some(location => location.id === params.get('lokasi')) ? params.get('lokasi') : 'all';\n      let searchTerm = '';

      function categoryCount(categoryId) {
        return entries.filter(entry =>
          (selectedLocation === 'all' || entry.locationKey === selectedLocation) &&
          (categoryId === 'all' || (categoryId === 'hidden-gem' ? (entry.article.tags || entry.destination.characteristic_tags || []).includes('hidden-gem') : entry.destination.primary_category_id === categoryId))
        ).length;
      }

      function locationCount(locationId) {
        return entries.filter(entry =>
          (locationId === 'all' || entry.locationKey === locationId) &&
          (selectedCategory === 'all' || (selectedCategory === 'hidden-gem' ? (entry.article.tags || entry.destination.characteristic_tags || []).includes('hidden-gem') : entry.destination.primary_category_id === selectedCategory))
        ).length;
      }

      function paintLocations() {
        const allCount = locationCount('all');
        const allSelected = selectedLocation === 'all';
        const allCard = `
          <button type="button" class="destination-hub__location-card destination-hub__location-card--all${allSelected ? ' is-active' : ''}" data-destination-location="all" aria-pressed="${allSelected}">
            <span class="destination-hub__location-copy"><small>SELURUH BALI</small><strong>Semua lokasi</strong><em>${allCount} cerita</em></span>
          </button>`;
        const cardsHtml = locations.map(location => {
          const selected = selectedLocation === location.id;
          const currentCount = locationCount(location.id);
          return `
            <button type="button" class="destination-hub__location-card${selected ? ' is-active' : ''}" data-destination-location="${escapeDestinationText(location.id)}" aria-pressed="${selected}">
              ${location.image ? '<img src="' + escapeDestinationText(location.image) + '" alt="" loading="lazy" decoding="async">' : ''}
              <span class="destination-hub__location-copy"><small>${escapeDestinationText(location.meta || 'BALI')}</small><strong>${escapeDestinationText(location.label)}</strong><em>${currentCount} cerita</em></span>
            </button>`;
        }).join('');
        locationTrack.innerHTML = allCard + cardsHtml;
      }

      function paintCategories() {
        const allSelected = selectedCategory === 'all';
        const allButton = `
          <button type="button" class="destination-hub__category-chip${allSelected ? ' is-active' : ''}" data-destination-category="all" aria-pressed="${allSelected}">
            <span>Semua jenis</span><small>${categoryCount('all')} cerita</small>
          </button>`;
        const categoryButtons = categories.map(category => {
          const selected = selectedCategory === category.id;
          const label = category.displayName || categoryLabels[category.id] || category.name;
          return `
            <button type="button" class="destination-hub__category-chip${selected ? ' is-active' : ''}" data-destination-category="${escapeDestinationText(category.id)}" aria-pressed="${selected}">
              <span>${escapeDestinationText(label)}</span><small>${categoryCount(category.id)} cerita</small>
            </button>`;
        }).join('');
        categoryTrack.innerHTML = allButton + categoryButtons;
      }

      function paintResults() {
        const visible = entries.filter(entry =>
          (selectedLocation === 'all' || entry.locationKey === selectedLocation) &&
          (selectedCategory === 'all' || entry.destination.primary_category_id === selectedCategory)
        );
        const selectedCategoryData = categories.find(category => category.id === selectedCategory);
        const selectedCategoryLabel = selectedCategory === 'all' ? '' : (categoryLabels[selectedCategory] || (selectedCategoryData && (selectedCategoryData.displayName || selectedCategoryData.name)) || '');
        const selectedLocationData = locations.find(location => location.id === selectedLocation);
        const selectedLocationLabel = selectedLocationData ? selectedLocationData.label : '';
        const heading = [];
        if (selectedCategoryLabel) heading.push(selectedCategoryLabel);
        if (selectedLocationLabel) heading.push(selectedLocationLabel);
        title.textContent = heading.length ? heading.join(' · ') : 'Semua destinasi Bali';
        count.textContent = visible.length + ' cerita';
        cards.innerHTML = visible.length
          ? '<div class="destination-hub__grid">' + visible.map(renderDestinationCard).join('') + '</div>'
          : renderDestinationEmptyState(selectedCategoryLabel, selectedLocationLabel);
      }

      function updateAddress() {
        const next = new URL(window.location.href);
        next.searchParams.set('page', 'destinations');
        if (selectedCategory === 'all') next.searchParams.delete('item');
        else next.searchParams.set('item', selectedCategory);
        if (selectedLocation === 'all') next.searchParams.delete('lokasi');
        else next.searchParams.set('lokasi', selectedLocation);
        window.history.replaceState(window.history.state, '', next.pathname + next.search + next.hash);
      }

      function paintAll() {
        paintLocations();
        paintCategories();
        paintResults();
      }

      paintAll();

      if (searchInput) searchInput.addEventListener('input', () => {\n        searchTerm = searchInput.value.trim().toLowerCase();\n        if (searchClear) searchClear.hidden = !searchInput.value;\n        paintResults();\n      });\n      if (searchClear) searchClear.addEventListener('click', () => { searchInput.value = ''; searchTerm = ''; searchClear.hidden = true; paintResults(); searchInput.focus(); });\n\n      locationTrack.addEventListener('click', event => {
        const button = event.target.closest('[data-destination-location]');
        if (!button) return;
        selectedLocation = button.getAttribute('data-destination-location');
        paintAll();
        updateAddress();
      });

      categoryTrack.addEventListener('click', event => {
        const button = event.target.closest('[data-destination-category]');
        if (!button) return;
        selectedCategory = button.getAttribute('data-destination-category');
        paintAll();
        updateAddress();
      });

      root.querySelectorAll('[data-destination-scroll]').forEach(button => {
        button.addEventListener('click', () => {
          const track = root.querySelector('#' + button.dataset.destinationScroll);
          if (!track) return;
          track.scrollBy({ left: Number(button.dataset.direction || 1) * Math.max(220, track.clientWidth * 0.75), behavior: 'smooth' });
        });
      });
    }).catch(() => {
      if (!root.isConnected) return;
      locationTrack.innerHTML = '<span class="destination-hub__filter-loading">Lokasi belum dapat dimuat.</span>';
      categoryTrack.innerHTML = '<span class="destination-hub__filter-loading">Kategori belum dapat dimuat.</span>';
      cards.innerHTML = '<div class="destination-hub__empty"><h3>Koleksi destinasi belum dapat dimuat</h3><p>Silakan muat ulang halaman beberapa saat lagi.</p></div>';
      count.textContent = '— cerita';
    });
  }

  window.renderDestinationHubView = renderDestinationHubView;
  window.initDestinationHub = initDestinationHub;
})();