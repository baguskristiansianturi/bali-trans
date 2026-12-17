/* Shared shell for standalone content pages. Checkout pages intentionally stay distraction-free. */
(function () {
  'use strict';

  // Single source of truth for the shared site identity. Keep brand changes here first.
  const siteConfig = Object.freeze({ brandName: 'Bali Trans', shortName: 'Bali', whatsappNumber: '628218187917' });
  window.BALI_TRANS_WHATSAPP_NUMBER = siteConfig.whatsappNumber;
  const brandName = siteConfig.brandName;
  const home = './index.html';
  const routes = {
    home,
    destinations: home + '?page=destinations',
    tours: home + '?page=packages',
    guides: '/bali-trans/blog/',
    about: home + '?page=about',
    contact: home + '?page=contact',
    confirmation: home + '?page=order-confirmation',
    help: home + '?page=help',
    faq: home + '?page=help-topic&item=faq',
    terms: home + '?page=terms',
    privacy: home + '?page=privacy',
    account: home + '?page=account',
    partners: home + '?page=partners'
  };
  const links = [
    ['Home', routes.home],
    ['Destinations', routes.destinations],
    ['Tours', routes.tours],
    ['Transport service', './transport-service.html'],
    ['Travel guides', routes.guides],
    ['About', routes.about],
    ['Contact', routes.contact]
  ];
  const linkHTML = links.map(([label, url]) => '<a href="' + url.replace(/&/g, '&amp;') + '">' + label + '</a>').join('');
  const isHomePage = !!document.querySelector('#appContainer');
  const useHomeHeader = isHomePage || document.body.classList.contains('bt-use-home-header');
  const hasLiveChatBar = !!document.getElementById('topLiveChatState');
  const localeOptions = [
    { code: 'id', flag: '🇮🇩', name: 'Bahasa Indonesia', detail: 'IDR · Indonesian Rupiah', check: 'localeCheckId' },
    { code: 'en', flag: '🇺🇸', name: 'English', detail: 'USD · US Dollar', check: 'localeCheckEn' }
  ];
  const localeHTML = localeOptions.map(option =>
    '<button type="button" class="bt-locale-option locale-option" data-locale="' + option.code + '">' +
      '<span class="bt-locale-flag">' + option.flag + '</span>' +
      '<span class="bt-locale-copy"><span class="bt-locale-name">' + option.name + '</span><span class="bt-locale-description">' + option.detail + '</span></span>' +
      '<span id="' + option.check + '" class="bt-locale-check hidden" aria-hidden="true">✓</span>' +
    '</button>'
  ).join('');
  const mobileExtraHTML =
    '<section class="bt-mobile-account" id="mobileAccountPanel" aria-label="Your account">' +
      '<a class="bt-mobile-account-primary" id="mobileLoginButton" href="' + routes.account + '">Log in</a>' +
      '<button class="bt-mobile-account-primary hidden" id="mobileLogoutButton" type="button">Keluar</button>' +
      '<p class="bt-mobile-register-note" id="mobileRegisterNote">Belum memiliki akun? <a href="' + routes.account + '&amp;mode=register">Mendaftar</a></p>' +
    '</section>' +
    (isHomePage ? '<div class="bt-mobile-extras">' +
        '<button type="button" data-shell-action="help">Help</button>' +
        '<button type="button" data-shell-action="wishlist">Wishlist <span id="mobileWishlistCount">(0)</span></button>' +
        '<button type="button" data-shell-action="recent">Recently viewed</button>' +
      '</div>' : '');
  let header = document.createElement('header');
  header.className = 'bt-site-header';
  header.innerHTML =
    '<div class="bt-shell"><div class="bt-header-row">' +
      '<a class="bt-brand" href="' + routes.home + '" aria-label="' + brandName + ' home">' +
        '<span class="bt-brand-mark">' + brandName.charAt(0) + '</span><span class="bt-brand-copy"><span class="bt-brand-name">' + brandName + '</span></span>' +
      '</a><div class="bt-actions">' +
        '<button class="bt-action" type="button" id="headerSearchButton" aria-label="Search" title="Search" aria-controls="headerSearchPanel" aria-expanded="false"><svg id="headerSearchIcon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg></button>' +
        '<a class="bt-desktop-link bt-help-link" href="' + routes.help + '" aria-label="Help" title="Help"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.6 9a2.5 2.5 0 0 1 4.8.9c0 1.8-2.4 2.1-2.4 3.8M12 17h.01"></path></svg><span>Help</span></a>' +
        '<a class="bt-desktop-link bt-blog-link" href="' + routes.guides + '" aria-label="Blog" title="Blog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h14v15H5zM8 8h8M8 11h8M8 14h5"></path></svg><span>Blog</span></a>' +
        '<button class="bt-desktop-link bt-recent-action" type="button" data-shell-action="recent" aria-label="Recently viewed" title="Recently viewed"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg><span>Recently viewed</span></button>' +
        '<div class="bt-account-control"><button class="bt-action" type="button" id="accountMenuButton" aria-label="Account" title="Account" aria-controls="accountMenu" aria-expanded="false"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"></circle><path d="M5 20c.6-3.3 3-5 7-5s6.4 1.7 7 5"></path></svg></button><div class="bt-account-menu hidden" id="accountMenu"><a href="' + routes.account + '" data-account-action="login">Log in</a><a href="' + routes.account + '&amp;mode=register" data-account-action="register">Create account</a><button type="button" data-account-action="logout" class="hidden">Log out</button></div></div>' +
        '<div class="bt-locale-control" id="localeControl">' +
          '<button class="bt-locale" type="button" id="localeButton" aria-label="Language and currency" aria-controls="localeMenu" aria-expanded="false"><span class="bt-locale-flag" id="localeCurrentFlag" aria-hidden="true">🇮🇩</span><span id="localeCurrentCode" class="bt-locale-current-code">IDR</span></button>' +
          '<div class="bt-locale-menu hidden" id="localeMenu">' + localeHTML + '</div>' +
        '</div>' +
                '<button class="bt-action bt-mobile-toggle" type="button" id="mobileMenuButton" aria-label="Open menu" aria-controls="mobileMenuPanel" aria-expanded="false"><svg id="mobileMenuIcon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"></path></svg></button>' +
        (hasLiveChatBar ? '' : '<a class="bt-live-chat" href="' + routes.contact + '" aria-label="Live Chat status: offline"><span class="bt-live-dot" aria-hidden="true"></span><span><strong>Live Chat</strong><small>Offline</small></span></a>') +
      '</div>' +
    '</div></div>' +
    '<div class="bt-search-panel hidden" id="headerSearchPanel"><div class="bt-shell">' +
      '<form id="btHeaderSearchForm" role="search"><label class="bt-search-label" for="headerSearchInput">Search ' + brandName + ' tours and services</label>' +
      '<input class="bt-search-input" type="search" id="headerSearchInput" placeholder="Search tours, activities or places..." aria-label="Search tours, activities or places">' +
      '<div class="bt-search-results hidden" id="searchResultsDropdown"></div></form>' +
    '</div></div>' +
    '<div class="bt-mobile-panel hidden" id="mobileMenuPanel"><div class="bt-shell">' +
      '<nav class="bt-mobile-links" aria-label="Mobile navigation">' + linkHTML + '</nav>' + mobileExtraHTML +
    '</div></div>';
  if (useHomeHeader) {
    header.classList.add('bt-home-site-header');
    header.innerHTML =
      '<div class="bt-shell"><div class="bt-header-row">' +
        '<a class="bt-brand bt-home-brand" href="' + routes.home + '" aria-label="' + brandName + ' home">' +
          '<span class="bt-brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" width="42" height="42"><path d="M5 29c8-12 15-16 24-14 5 1 9 5 14 12-8-4-14-4-20 1-6 5-11 6-18 1Z" fill="#0799d4"/><path d="M5 35c8-7 15-9 23-5 5 2 9 2 15-1-7 9-15 12-24 8-5-2-9-2-14-2Z" fill="#0878bd"/><circle cx="29" cy="10" r="5" fill="#28b5e7"/></svg></span><span class="bt-brand-copy"><span class="bt-brand-name">Bali Trans</span></span>' +
        '</a>' +
        '<nav class="bt-home-nav" aria-label="Main navigation">' +
          '<a href="' + routes.destinations + '">Destinasi <i class="fas fa-chevron-down"></i></a>' +
          '<a href="./bali-adventure-activities.html">Aktivitas <i class="fas fa-chevron-down"></i></a>' +
          '<a href="' + routes.tours + '">Paket Tour <i class="fas fa-chevron-down"></i></a>' +
          '<a href="./sewa-mobil-bali.html">Sewa Mobil</a>' +
          '<a href="' + routes.about + '">Tentang Kami</a>' +
          '<a href="' + routes.guides + '">Blog</a>' +
        '</nav>' +
        '<div class="bt-actions bt-home-header-actions">' +
          '<div class="bt-locale-control" id="localeControl"><button class="bt-locale" type="button" id="localeButton" aria-label="Choose language and currency" aria-controls="localeMenu" aria-expanded="false"><span class="bt-locale-flag" id="localeCurrentFlag" aria-hidden="true">🇮🇩</span><span id="localeCurrentCode" class="bt-locale-current-code">IDR</span><i class="fas fa-chevron-down"></i></button><div class="bt-locale-menu hidden" id="localeMenu">' + localeHTML + '</div></div>' +
          '<button class="bt-action bt-mobile-toggle" type="button" id="mobileMenuButton" aria-label="Open menu" aria-controls="mobileMenuPanel" aria-expanded="false"><svg id="mobileMenuIcon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"></path></svg></button>' +
        '</div></div></div>' +
      '<div class="bt-mobile-panel hidden" id="mobileMenuPanel"><div class="bt-shell"><nav class="bt-menu-category-rail" aria-label="Kategori navigasi">' +
        '<a class="bt-menu-category" href="./booking-form.html"><i class="fas fa-file-alt" aria-hidden="true"></i><span>Form</span></a>' +
        '<a class="bt-menu-category" href="' + routes.contact + '"><i class="fas fa-headset" aria-hidden="true"></i><span>Kontak</span></a>' +
        '<a class="bt-menu-category" href="./transport-service.html"><i class="fas fa-concierge-bell" aria-hidden="true"></i><span>Layanan</span></a>' +
        '<a class="bt-menu-category" href="' + routes.confirmation + '"><i class="fas fa-clipboard-check" aria-hidden="true"></i><span>Konfirmasi</span></a>' +
        '<a class="bt-menu-category" href="' + routes.help + '"><i class="far fa-circle-question" aria-hidden="true"></i><span>Bantuan</span></a>' +
      '</nav><div class="bt-menu-shortcuts">' +
        '<button type="button" data-shell-action="wishlist"><i class="far fa-heart" aria-hidden="true"></i><span>Wishlist</span><small id="mobileWishlistCount">0</small></button>' +
        '<a href="' + home + '?page=cart"><i class="fas fa-shopping-bag" aria-hidden="true"></i><span>Keranjang</span></a>' +
        '<button type="button" data-shell-action="recent"><i class="far fa-clock" aria-hidden="true"></i><span>Baru Dilihat</span></button>' +
        '<a href="' + routes.account + '"><i class="far fa-user" aria-hidden="true"></i><span>Member Area</span></a>' +
      '</div><section class="bt-mobile-account" id="mobileAccountPanel" aria-label="Akun">' +
        '<a class="bt-mobile-account-primary" id="mobileLoginButton" href="' + routes.account + '">Masuk</a>' +
        '<button class="bt-mobile-account-primary hidden" id="mobileLogoutButton" type="button">Keluar</button>' +
        '<p class="bt-mobile-register-note" id="mobileRegisterNote">Belum memiliki akun? <a href="' + routes.account + '&amp;mode=register">Mendaftar</a></p>' +
      '</section></div></div>';
  }

  const footer = document.createElement('footer');
  footer.className = 'bt-site-footer';
  footer.innerHTML =
    '<div class="bt-footer-inner">' +
      '<section class="bt-footer-identity" aria-label="Tentang Bali Trans">' +
        '<a class="bt-footer-brand" href="' + routes.about + '" aria-label="Tentang Bali Trans">' +
          '<span class="bt-footer-mark" aria-hidden="true"><svg viewBox="0 0 48 48" width="42" height="42"><path d="M5 29c8-12 15-16 24-14 5 1 9 5 14 12-8-4-14-4-20 1-6 5-11 6-18 1Z" fill="#0799d4"/><path d="M5 35c8-7 15-9 23-5 5 2 9 2 15-1-7 9-15 12-24 8-5-2-9-2-14-2Z" fill="#0878bd"/><circle cx="29" cy="10" r="5" fill="#28b5e7"/></svg></span>' +
          '<span class="bt-footer-brand-copy"><strong>Bali Trans</strong><small>Your Trusted Travel Partner in Bali</small></span>' +
        '</a>' +
        '<p class="bt-footer-tagline">Bali Trans membantu perjalanan Anda di Bali melalui pilihan tur, aktivitas, tiket atraksi, dan transportasi yang praktis. Temukan pengalaman yang sesuai dengan rencana liburan Anda. <a class="bt-footer-about-link" href="' + routes.about + '">Selengkapnya <svg class="bt-footer-about-arrow" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg></a></p>' +
      '</section>' +
      '<div class="bt-footer-navigation">' +
        '<div class="bt-footer-navigation-left">' +
          '<nav class="bt-footer-links" aria-label="Jelajahi Bali"><h2>Jelajah</h2>' +
            '<a href="' + routes.destinations + '">Destinasi</a>' +
            '<a href="./bali-adventure-activities.html">Atraksi</a>' +
            '<a href="' + routes.tours + '">Tour</a>' +
            '<a href="' + routes.destinations + '">Things to Do Bali</a>' +
            '<a href="' + routes.guides + '">Blog Bali Trans</a>' +
          '</nav>' +
          '<nav class="bt-footer-links" aria-label="Layanan pelanggan"><h2>Layanan Pelanggan</h2>' +
            '<a href="' + routes.help + '">Bantuan</a>' +
            '<a href="' + routes.contact + '">Kontak Kami</a>' +
            '<a href="' + routes.account + '">Member Area</a>' +
            '<a href="' + routes.confirmation + '">Konfirmasi Pesanan</a>' +
            '<a href="' + routes.terms + '">Syarat &amp; Ketentuan</a>' +
            '<a href="' + routes.privacy + '">Kebijakan Privasi</a>' +
          '</nav>' +
        '</div>' +
        '<div class="bt-footer-navigation-right">' +
          '<nav class="bt-footer-links" aria-label="Produk dan layanan"><h2>Produk &amp; Layanan</h2>' +
            '<a href="./bali-adventure-activities.html">Tiket Atraksi</a>' +
            '<a href="./bali-private-day-tour.html">One Day Tour</a>' +
            '<a href="' + routes.tours + '">Bali Tour Package</a>' +
            '<a href="./private-transport.html">Private Transport</a>' +
            '<a href="./transport-service.html">Car Rental &amp; Motorbike</a>' +
          '</nav>' +
          '<section class="bt-footer-social" aria-label="Ikuti Kami"><h2>Ikuti Kami</h2><p>Ikuti media sosial Bali Trans untuk inspirasi dan informasi terbaru.</p><div class="bt-social-links" aria-label="Media sosial Bali Trans"><span role="img" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="bt-social-dot" cx="17.6" cy="6.7" r="1"/></svg></span><span role="img" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="bt-social-fill" d="M13.7 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5H17V3.6c-.8-.1-1.7-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.5v2H7.5V13H10v8z"/></svg></span><span role="img" aria-label="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8a2.5 2.5 0 0 0-1.8-1.8C17.6 5.8 12 5.8 12 5.8s-5.6 0-7.2.4A2.5 2.5 0 0 0 3 8a26 26 0 0 0-.4 4 26 26 0 0 0 .4 4 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.2.4 7.2.4s5.6 0 7.2-.4A2.5 2.5 0 0 0 21 16a26 26 0 0 0 .4-4 26 26 0 0 0-.4-4Z"/><path class="bt-social-cutout" d="m10 9 5 3-5 3z"/></svg></span><span role="img" aria-label="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.2a4.2 4.2 0 1 1-3.4-4.1M14 3c.4 2.5 1.9 4.2 4.5 4.7"/></svg></span></div></section>' +
        '</div>' +
      '</div>' +
      '<section class="bt-payment-methods" aria-label="Metode pembayaran">' +
        '<div class="bt-payment-heading"><strong>Metode Pembayaran</strong></div>' +
        '<div class="bt-payment-groups">' +
          '<div class="bt-payment-group"><h3>Kartu</h3><div class="bt-payment-logos"><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/visa.png" alt="Visa" loading="lazy" decoding="async"></span><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/mastercard.png" alt="Mastercard" loading="lazy" decoding="async"></span><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/jcb.png" alt="JCB" loading="lazy" decoding="async"></span><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/american_express.png" alt="American Express" loading="lazy" decoding="async"></span></div></div>' +
          '<div class="bt-payment-group"><h3>Transfer Bank / Virtual Account</h3><div class="bt-payment-logos"><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/bca.png" alt="BCA" loading="lazy" decoding="async"></span><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/bni.png" alt="BNI" loading="lazy" decoding="async"></span><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/bri.png" alt="BRI" loading="lazy" decoding="async"></span><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/permata_bank.png" alt="Permata Bank" loading="lazy" decoding="async"></span><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/mandiri.png" alt="Bank Mandiri" loading="lazy" decoding="async"></span></div></div>' +
          '<div class="bt-payment-group"><h3>Dompet Digital</h3><div class="bt-payment-logos"><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/gopay.png" alt="GoPay" loading="lazy" decoding="async"></span><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/shopeepay.png" alt="ShopeePay" loading="lazy" decoding="async"></span></div></div>' +
          '<div class="bt-payment-group"><h3>QRIS</h3><div class="bt-payment-logos"><span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/qris.png" alt="QRIS" loading="lazy" decoding="async"></span></div></div>' +
        '</div></section>' +
      '<div class="bt-footer-bottom"><span>© ' + new Date().getFullYear() + ' Bali Trans. All rights reserved.</span><span>Explore Bali, Better Together</span></div>' +
    '</div>';


  function init() {
    // Reuse server-rendered header markup when present; this prevents late insertion and layout shift.
    const existingHeader = document.querySelector('.bt-site-header');
    if (existingHeader) header = existingHeader;
    // Keep exactly one shared header and footer on the page.
    document.querySelectorAll('.bt-site-header, .bt-site-footer').forEach(node => { if (node !== header) node.remove(); });

    // Preserve the approved four-item mobile bottom navigation on the SPA homepage.
    // The shared header supplements this navigation; it must never remove it.
    const announcement = document.getElementById('countdownTimer');
    const announcementBar = announcement && announcement.parentElement && announcement.parentElement.parentElement;
    if (announcementBar && announcementBar.parentElement === document.body) {
      announcementBar.insertAdjacentElement('afterend', header);
    } else {
      document.body.insertBefore(header, document.body.firstChild);
    }
    document.body.appendChild(footer);
    const localeButton = document.getElementById('localeButton');
    const localeMenu = document.getElementById('localeMenu');
    const searchButton = document.getElementById('headerSearchButton');
    const searchPanel = document.getElementById('headerSearchPanel');
    const searchInput = document.getElementById('headerSearchInput');
    const searchForm = document.getElementById('btHeaderSearchForm');
    const homeSearchForm = document.getElementById('btSearchForm');
    const homeSearchInput = document.getElementById('btSearchQuery');
    const mobileButton = document.getElementById('mobileMenuButton');
    const mobilePanel = document.getElementById('mobileMenuPanel');
    const accountButton = document.getElementById('accountMenuButton');
    const accountMenu = document.getElementById('accountMenu');
    function refreshAccountMenu() {
      let signedIn = false;
      try { signedIn = !!(localStorage.getItem('baliTransUser') || localStorage.getItem('baliTransSession')); } catch (e) {}
      accountMenu?.querySelectorAll('[data-account-action="login"],[data-account-action="register"]').forEach(el => el.classList.toggle('hidden', signedIn));
      const logout = accountMenu?.querySelector('[data-account-action="logout"]');
      if (logout) logout.classList.toggle('hidden', !signedIn);
      const mobileLogin = document.getElementById('mobileLoginButton');
      const mobileLogout = document.getElementById('mobileLogoutButton');
      const mobileRegister = document.getElementById('mobileRegisterNote');
      if (mobileLogin) mobileLogin.classList.toggle('hidden', signedIn);
      if (mobileLogout) mobileLogout.classList.toggle('hidden', !signedIn);
      if (mobileRegister) mobileRegister.classList.remove('hidden');
    }
    refreshAccountMenu();

    function closePanels() {
      if (localeMenu) localeMenu.classList.add('hidden');
      if (searchPanel) searchPanel.classList.add('hidden');
      if (mobilePanel) mobilePanel.classList.add('hidden');
      document.body.classList.remove('bt-mobile-menu-open');
      if (accountMenu) accountMenu.classList.add('hidden');
      accountButton?.setAttribute('aria-expanded', 'false');
      localeButton?.setAttribute('aria-expanded', 'false');
      searchButton?.setAttribute('aria-expanded', 'false');
      mobileButton?.setAttribute('aria-expanded', 'false');
      if (searchButton) searchButton.setAttribute('aria-label', 'Open search');
      if (mobileButton) mobileButton.setAttribute('aria-label', 'Open menu');
      const searchIcon = document.getElementById('headerSearchIcon');
      const mobileIcon = document.getElementById('mobileMenuIcon');
      if (searchIcon) searchIcon.innerHTML = '<circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path>';
      if (mobileIcon) mobileIcon.innerHTML = '<path d="M4 6h16M4 12h16M4 18h16"></path>';
    }

    localeButton?.addEventListener('click', function (event) {
      event.stopPropagation();
      const opening = localeMenu.classList.contains('hidden');
      closePanels();
      if (opening) {
        localeMenu.classList.remove('hidden');
        localeButton.setAttribute('aria-expanded', 'true');
      }
    });
    localeMenu?.querySelectorAll('[data-locale]').forEach(function (button) {
      button.addEventListener('click', function (event) {
        event.stopPropagation();
        const code = button.dataset.locale;
        closePanels();
        if (typeof window.changeLocale === 'function') {
          window.changeLocale(code);
        } else if (window.BaliTransLocale && typeof window.BaliTransLocale.setLanguage === 'function') {
          window.BaliTransLocale.setLanguage(code);
          if (typeof window.syncLocaleSelector === 'function') window.syncLocaleSelector();
        } else {
          try {
            localStorage.setItem('baliTransLanguage', code === 'id' ? 'id' : 'en');
            localStorage.setItem('baliTransCurrency', code === 'id' ? 'IDR' : 'USD');
          } catch (error) {}
          window.location.reload();
        }
      });
    });
    searchButton?.addEventListener('click', function (event) {
      event.stopPropagation();
      const opening = searchPanel.classList.contains('hidden');
      closePanels();
      if (opening) {
        searchPanel.classList.remove('hidden');
        searchButton.setAttribute('aria-expanded', 'true');
        searchButton.setAttribute('aria-label', 'Close search');
        document.getElementById('headerSearchIcon').innerHTML = '<path d="m6 6 12 12M18 6 6 18"></path>';
        searchInput.focus();
      }
    });
    accountButton?.addEventListener('click', function (event) {
      event.stopPropagation();
      const opening = accountMenu.classList.contains('hidden');
      closePanels();
      if (opening) {
        refreshAccountMenu();
        accountMenu.classList.remove('hidden');
        accountButton.setAttribute('aria-expanded', 'true');
      }
    });
    function logOutAccount() {
      try { localStorage.removeItem('baliTransUser'); localStorage.removeItem('baliTransSession'); } catch(e) {}
      refreshAccountMenu();
      closePanels();
      window.location.href = routes.home;
    }
    accountMenu?.addEventListener('click', function(event) {
      const action = event.target.closest('[data-account-action]')?.dataset.accountAction;
      if (action === 'logout') logOutAccount();
      else if (action === 'register') {
        event.preventDefault();
        closePanels();
        if (isHomePage && typeof window.navigateTo === 'function') window.navigateTo('account', 'register');
        else window.location.href = routes.account + '&mode=register';
      }
    });
    document.getElementById('mobileLogoutButton')?.addEventListener('click', logOutAccount);
    document.querySelector('#mobileRegisterNote a')?.addEventListener('click', function(event) {
      if (!isHomePage) return;
      event.preventDefault();
      closePanels();
      if (typeof window.navigateTo === 'function') window.navigateTo('account', 'register');
    });
    mobileButton?.addEventListener('click', function (event) {
      event.stopPropagation();
      const opening = mobilePanel.classList.contains('hidden');
      closePanels();
      if (opening) {
        mobilePanel.classList.remove('hidden');
        document.body.classList.add('bt-mobile-menu-open');
        mobileButton.setAttribute('aria-expanded', 'true');
        mobileButton.setAttribute('aria-label', 'Close menu');
        document.getElementById('mobileMenuIcon').innerHTML = '<path d="m6 6 12 12M18 6 6 18"></path>';
      }
    });

    searchInput?.addEventListener('input', function () {
      if (typeof window.handleGlobalSearch === 'function') window.handleGlobalSearch(searchInput.value);
    });
    homeSearchInput?.addEventListener('input', function () {
      if (typeof window.handleGlobalSearch === 'function') window.handleGlobalSearch(homeSearchInput.value, 'btHomeSearchResults');
    });
    homeSearchForm?.addEventListener('submit', function (event) {
      event.preventDefault();
      const query = String(homeSearchInput?.value || '').trim();
      if (!query) { homeSearchInput?.focus(); return; }
      if (typeof window.handleGlobalSearch === 'function') window.handleGlobalSearch(query, 'btHomeSearchResults');
    });
    searchForm?.addEventListener('submit', function (event) {
      event.preventDefault();
      const query = searchInput.value.trim();
      if (!query) return;
      if (isHomePage && typeof window.handleGlobalSearch === 'function') {
        window.handleGlobalSearch(query);
        return;
      }
      const target = new URL(routes.tours, window.location.href);
      target.searchParams.set('q', query);
      window.location.href = target.href;
    });

    function routeLink(event, link) {
      if (!isHomePage || typeof window.navigateTo !== 'function') return;
      const target = new URL(link.href, window.location.href);
      if (!target.pathname.endsWith('/index.html') && !target.pathname.endsWith('/')) return;
      event.preventDefault();
      const view = target.searchParams.get('page') || 'home';
      const item = target.searchParams.get('item');
      window.navigateTo(view, item);
      closePanels();
    }
    header.addEventListener('click', function (event) {
      const link = event.target.closest('a');
      if (link) routeLink(event, link);
    });
    footer.addEventListener('click', function (event) {
      const link = event.target.closest('a');
      if (link) routeLink(event, link);
    });
    header.querySelectorAll('[data-shell-action]').forEach(function (button) {
      button.addEventListener('click', function () {
        closePanels();
        const action = button.dataset.shellAction;
        const actions = {
          help: 'showHelpMenu',
          register: 'showRegisterPrompt',
          wishlist: 'toggleWishlistModal',
          recent: 'showRecentlyViewed'
        };
        const fn = actions[action];
        if (isHomePage && fn && typeof window[fn] === 'function') window[fn]();
        else window.location.href = routes.contact;
      });
    });
    document.addEventListener('click', function (event) {
      if (event.target && header.contains(event.target)) return;
      closePanels();
    });

    if (typeof window.syncLocaleSelector === 'function') window.syncLocaleSelector();
    const params = new URLSearchParams(window.location.search);
    if (isHomePage && params.has('locale') && typeof window.changeLocale === 'function') {
      window.changeLocale(params.get('locale'));
      params.delete('locale');
      const query = params.toString();
      history.replaceState(history.state, '', window.location.pathname + (query ? '?' + query : '') + window.location.hash);
    }
    if (isHomePage && params.has('q') && typeof window.handleGlobalSearch === 'function') {
      const query = params.get('q');
      if (searchPanel) searchPanel.classList.remove('hidden');
      if (searchButton) { searchButton.setAttribute('aria-expanded', 'true'); searchButton.setAttribute('aria-label', 'Close search'); }
      if (searchInput) searchInput.value = query;
      window.handleGlobalSearch(query);
    }
    header.dataset.ready = 'true';
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();