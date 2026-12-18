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
        const locationKey = destination.locality_name || destination.subregion || (adminArea && adminArea.name) || (region && region.name) || 'Bali';
        const locationLabel = locationKey.split('&')[0].trim();
        const locationMeta = [destination.locality_name, destination.district_name, adminArea && adminArea.name].filter(Boolean).filter((value, index, list) => list.indexOf(value) === index).join(', ') || [adminArea && adminArea.name, region && region.name].filter(Boolean).join(' · ');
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
          <section class="destination-hub__filter-section destination-hub__container destination-hub__location-select-section" aria-label="Pilih lokasi destinasi">
            <div class="destination-hub__location-select-control"><i class="fas fa-map-marker-alt destination-hub__location-pin" aria-hidden="true"></i><div class="destination-hub__location-select-wrap"><span class="destination-hub__location-label"><span class="destination-hub__location-select-value">Memuat lokasi…</span><span class="destination-hub__location-hint" aria-hidden="true">Ubah lokasi</span></span><i class="fas fa-chevron-down" aria-hidden="true"></i><select id="destinationHubLocationSelect" aria-label="Pilih lokasi"><option value="all">Seluruh Bali</option></select></div></div><span class="destination-hub__location-result-count" id="destinationHubLocationResultCount">— destinasi</span>
          </section>
          <p class="destination-hub__location-status" id="destinationHubLocationStatus" role="status" aria-live="polite" hidden></p>

        </div>

        <main class="destination-hub__container destination-hub__main">
          <section class="destination-hub__filter-section destination-hub__filter-section--categories" aria-label="Kategori destinasi">
            <nav class="destination-hub__category-track" id="destinationHubCategories" aria-label="Kategori destinasi"><span class="destination-hub__filter-loading">Memuat kategori…</span></nav>
          </section>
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

  function hasDestinationCoordinates(destination) {
    return Number.isFinite(destination.latitude) && Number.isFinite(destination.longitude) && Math.abs(destination.latitude) <= 90 && Math.abs(destination.longitude) <= 180;
  }

  function distanceInKilometres(from, to) {
    const radians = degrees => degrees * Math.PI / 180;
    const latitudeDelta = radians(to.latitude - from.latitude);
    const longitudeDelta = radians(to.longitude - from.longitude);
    const a = Math.sin(latitudeDelta / 2) ** 2 + Math.cos(radians(from.latitude)) * Math.cos(radians(to.latitude)) * Math.sin(longitudeDelta / 2) ** 2;
    return 6371.0088 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDistance(kilometres) {
    if (kilometres < 1) return Math.round(kilometres * 1000) + ' m';
    return (kilometres >= 100 ? Math.round(kilometres) : kilometres.toFixed(1)) + ' km';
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
          <div class="destination-hub__image-label-group">
            <span class="destination-hub__image-label destination-hub__image-label--region">${escapeDestinationText(location)}</span>
            <span class="destination-hub__image-label destination-hub__image-label--category">${escapeDestinationText(category)}</span>
          </div>
        </div>
        <div class="destination-hub__card-copy">
          <div class="destination-hub__card-location"><span><i class="fas fa-map-marker-alt" aria-hidden="true"></i>${escapeDestinationText(entry.locationMeta || 'Bali')}</span>${entry.distanceKm == null ? '' : '<span class="destination-hub__card-distance" aria-label="Jarak garis lurus ' + escapeDestinationText(formatDistance(entry.distanceKm)) + '">' + escapeDestinationText(formatDistance(entry.distanceKm)) + '</span>'}</div>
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
    const locationSelect = root.querySelector('#destinationHubLocationSelect');
    const locationSelectValue = root.querySelector('.destination-hub__location-select-value');
    const locationResultCount = root.querySelector('#destinationHubLocationResultCount');
    const locationStatus = root.querySelector('#destinationHubLocationStatus');
    const categoryTrack = root.querySelector('#destinationHubCategories');
    const cards = root.querySelector('#destinationHubCards');
    const count = root.querySelector('#destinationHubResultCount');
    const title = root.querySelector('#destinationHubResultsTitle');
    const params = new URLSearchParams(window.location.search);
    const searchInput = root.querySelector('#destinationHubSearch');
    const searchClear = root.querySelector('#destinationHubSearchClear');

    getDestinationMaster().then(master => {
      if (!root.isConnected) return;
      const entries = getPublishedDestinationEntries(master);
      const categories = (master.destination_categories || []).filter(category => category.id !== 'other-review').map(category => ({...category, displayName: categoryLabels[category.id] || category.name}));
      categories.push({id:'hidden-gem',name:'Hidden Gem',displayName:'Hidden Gem'});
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
      const requestedLocation = params.get('lokasi');
      let selectedLocation = requestedLocation === 'near' || locations.some(location => location.id === requestedLocation) ? requestedLocation : 'all';
      let searchTerm = '';
      let userCoordinates = null;
      let locationRequestPending = false;

      function categoryCount(categoryId) {
        return entries.filter(entry =>
          (selectedLocation === 'all' || selectedLocation === 'near' || entry.locationKey === selectedLocation) &&
          (selectedLocation !== 'near' || hasDestinationCoordinates(entry.destination)) &&
          (categoryId === 'all' || (categoryId === 'hidden-gem' ? (entry.article.tags || entry.destination.characteristic_tags || []).includes('hidden-gem') : entry.destination.primary_category_id === categoryId))
        ).length;
      }

      function locationCount(locationId) {
        return entries.filter(entry =>
          (locationId === 'all' || (locationId === 'near' ? hasDestinationCoordinates(entry.destination) : entry.locationKey === locationId)) &&
          (selectedCategory === 'all' || (selectedCategory === 'hidden-gem' ? (entry.article.tags || entry.destination.characteristic_tags || []).includes('hidden-gem') : entry.destination.primary_category_id === selectedCategory))
        ).length;
      }

      function paintLocations() {
        const options = ['<option value="near">Terdekat (' + locationCount('near') + ')</option>', '<option value="all">Seluruh Bali</option>'];
        locations.forEach(location => options.push('<option value="' + escapeDestinationText(location.id) + '">' + escapeDestinationText(location.label) + ' (' + locationCount(location.id) + ')</option>'));
        locationSelect.innerHTML = options.join('');
        locationSelect.value = selectedLocation;
        const selected = locations.find(location => location.id === selectedLocation);
        locationSelectValue.textContent = selected ? selected.label : (selectedLocation === 'near' ? 'Terdekat' : 'Seluruh Bali');
        const total = locationCount(selectedLocation);
        locationResultCount.textContent = total + ' destinasi';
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
        let visible = entries.filter(entry =>
          (selectedLocation === 'all' || selectedLocation === 'near' || entry.locationKey === selectedLocation) &&
          (selectedCategory === 'all' || (selectedCategory === 'hidden-gem' ? (entry.article.tags || entry.destination.characteristic_tags || []).includes('hidden-gem') : entry.destination.primary_category_id === selectedCategory)) &&
          (!searchTerm || [entry.article.title, entry.article.snippet, entry.article.description, entry.destination.name, entry.locationLabel, categoryLabels[entry.destination.primary_category_id]].filter(Boolean).join(' ').toLowerCase().includes(searchTerm))
        );
        visible.forEach(entry => { delete entry.distanceKm; });
        if (selectedLocation === 'near') {
          visible = userCoordinates ? visible.filter(entry => hasDestinationCoordinates(entry.destination)).map(entry => ({...entry, distanceKm: distanceInKilometres(userCoordinates, entry.destination)})).sort((a, b) => a.distanceKm - b.distanceKm) : [];
        }
        const selectedCategoryData = categories.find(category => category.id === selectedCategory);
        const selectedCategoryLabel = selectedCategory === 'all' ? '' : (categoryLabels[selectedCategory] || (selectedCategoryData && (selectedCategoryData.displayName || selectedCategoryData.name)) || '');
        const selectedLocationData = locations.find(location => location.id === selectedLocation);
        const selectedLocationLabel = selectedLocationData ? selectedLocationData.label : (selectedLocation === 'near' ? 'Terdekat' : '');
        const heading = [];
        if (selectedCategoryLabel) heading.push(selectedCategoryLabel);
        if (selectedLocationLabel) heading.push(selectedLocationLabel);
        title.textContent = heading.length ? heading.join(' · ') : 'Semua destinasi Bali';
        count.textContent = visible.length + ' cerita';
        if (selectedLocation === 'near' && !userCoordinates && !locationRequestPending) {
          cards.innerHTML = '<div class="destination-hub__empty"><h3>Lokasi perangkat diperlukan</h3><p>Izinkan akses lokasi untuk menghitung jarak dari posisi Anda ke destinasi yang memiliki koordinat terverifikasi.</p></div>';
        } else if (selectedLocation === 'near' && !userCoordinates && locationRequestPending) {
          cards.innerHTML = '<div class="destination-hub__loading"><span class="destination-hub__spinner"></span><p>Mencari lokasi perangkat…</p></div>';
        } else {
          cards.innerHTML = visible.length ? '<div class="destination-hub__grid">' + visible.map(renderDestinationCard).join('') + '</div>' : renderDestinationEmptyState(selectedCategoryLabel, selectedLocationLabel);
        }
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

      function requestNearbyLocation() {
        if (!navigator.geolocation) {
          locationStatus.textContent = 'Perangkat atau browser ini tidak menyediakan layanan lokasi.';
          locationStatus.hidden = false;
          paintAll();
          return;
        }
        locationRequestPending = true;
        locationStatus.textContent = 'Meminta izin lokasi dan menghitung jarak…';
        locationStatus.hidden = false;
        paintAll();
        navigator.geolocation.getCurrentPosition(position => {
          locationRequestPending = false;
          const accuracy = Number(position.coords.accuracy);
          if (Number.isFinite(accuracy) && accuracy > 5000) {
            userCoordinates = null;
            locationStatus.textContent = 'Lokasi perangkat belum cukup akurat. Aktifkan GPS dengan akurasi tinggi, lalu pilih Terdekat kembali.';
            locationStatus.hidden = false;
          } else {
            userCoordinates = {latitude: position.coords.latitude, longitude: position.coords.longitude};
            locationStatus.hidden = true;
          }
          paintAll();
        }, error => {
          locationRequestPending = false;
          userCoordinates = null;
          locationStatus.textContent = error && error.code === 1
            ? 'Izin lokasi belum diberikan. Aktifkan izin lokasi untuk situs ini di pengaturan browser, lalu pilih Terdekat kembali.'
            : error && error.code === 3
              ? 'Lokasi perangkat belum merespons. Periksa GPS dan coba pilih Terdekat kembali.'
              : 'Lokasi perangkat belum dapat ditentukan. Periksa pengaturan lokasi dan coba lagi.';
          locationStatus.hidden = false;
          paintAll();
        }, {enableHighAccuracy:true, timeout:15000, maximumAge:60000});
      }

      paintAll();
      if (selectedLocation === 'near') requestNearbyLocation();

      if (searchInput) searchInput.addEventListener('input', () => {
        searchTerm = searchInput.value.trim().toLowerCase();
        if (searchClear) searchClear.hidden = !searchInput.value;
        paintResults();
      });
      if (searchClear) searchClear.addEventListener('click', () => { searchInput.value = ''; searchTerm = ''; searchClear.hidden = true; paintResults(); searchInput.focus(); });

      locationSelect.addEventListener('change', () => {
        selectedLocation = locationSelect.value;
        userCoordinates = null;
        locationRequestPending = false;
        locationStatus.hidden = true;
        paintAll();
        updateAddress();
        if (selectedLocation === 'near') requestNearbyLocation();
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
      locationSelect.innerHTML = '<option value="all">Lokasi belum dapat dimuat</option>';
      locationSelectValue.textContent = 'Lokasi belum dapat dimuat';
      locationResultCount.textContent = '— destinasi';
      if (locationStatus) locationStatus.hidden = true;
      categoryTrack.innerHTML = '<span class="destination-hub__filter-loading">Kategori belum dapat dimuat.</span>';
      cards.innerHTML = '<div class="destination-hub__empty"><h3>Koleksi destinasi belum dapat dimuat</h3><p>Silakan muat ulang halaman beberapa saat lagi.</p></div>';
      count.textContent = '— cerita';
    });
  }

  window.renderDestinationHubView = renderDestinationHubView;
  window.initDestinationHub = initDestinationHub;
})();