/* Shared shell for standalone content pages. Checkout pages intentionally stay distraction-free. */
(function () {
  'use strict';

  // Single source of truth for the shared site identity. Keep brand changes here first.
  // Things to Do is the broad discovery hub; Activities & Experiences has its own focused catalogue.
  const siteConfig = Object.freeze({ brandName: 'Bali Trans', shortName: 'Bali', whatsappNumber: '628218187917', memberPortalUrl: 'https://bali-trans-api-production.up.railway.app/member/' });
  window.BALI_TRANS_WHATSAPP_NUMBER = siteConfig.whatsappNumber;
  const brandName = siteConfig.brandName;
  const shellScript = document.querySelector('script[src*="global-shell.js"]');
  const shellScriptUrl = shellScript ? new URL(shellScript.getAttribute('src'), document.baseURI) : new URL('/assets/js/global-shell.js', window.location.origin);
  // Reuse the same currency engine on standalone pages; the SPA loads it explicitly after data.js.
  if (!document.querySelector('script[src*="currency-engine.js"]')) {
    const currencyScript = document.createElement('script');
    currencyScript.src = new URL('currency-engine.js?v=20261222-1', shellScriptUrl).href;
    currencyScript.defer = true;
    document.head.appendChild(currencyScript);
  }
  const publicSiteMeta = document.querySelector('meta[name="bt-public-site-url"]');
  const siteBaseUrl = publicSiteMeta ? new URL(publicSiteMeta.content, document.baseURI) : new URL('../../', shellScriptUrl);
  const page = function (path) { return new URL(path, siteBaseUrl).href; };
  const home = page('index.html');
  const routes = {
    home,
    destinations: home + '?page=destinations',
    tours: page('bali-tour-package.html'),
    guides: page('blog/'),
    about: page('about-us.html'),
    contact: home + '?page=contact',
    confirmation: home + '?page=order-confirmation',
    help: home + '?page=help',
    faq: home + '?page=help-topic&item=faq',
    terms: home + '?page=terms',
    privacy: home + '?page=privacy',
    account: siteConfig.memberPortalUrl,
    partners: home + '?page=partners'
  };
  const isHomePage = !!document.querySelector('#appContainer');
  const localeOptions = [
    { code: 'id', flag: '🇮🇩', name: 'ID | IDR', detail: 'Bahasa Indonesia · Indonesian Rupiah', check: 'localeCheckId' },
    { code: 'en', flag: '🇺🇸', name: 'EN | USD', detail: 'English · US Dollar', check: 'localeCheckEn' }
  ];
  const localeHTML = localeOptions.map(option =>
    '<button type="button" class="bt-locale-option locale-option" data-locale="' + option.code + '">' +
      '<span class="bt-locale-flag">' + option.flag + '</span>' +
      '<span class="bt-locale-copy"><span class="bt-locale-name">' + option.name + '</span><span class="bt-locale-description">' + option.detail + '</span></span>' +
      '<span id="' + option.check + '" class="bt-locale-check hidden" aria-hidden="true">✓</span>' +
    '</button>'
  ).join('');
  let header = document.createElement('header');
  header.className = 'bt-site-header bt-home-site-header';
  header.innerHTML =
      '<div class="bt-shell"><div class="bt-header-row">' +
        '<a class="bt-brand bt-home-brand" href="' + routes.home + '" aria-label="' + brandName + ' home">' +
          '<span class="bt-brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" width="42" height="42"><path d="M5 29c8-12 15-16 24-14 5 1 9 5 14 12-8-4-14-4-20 1-6 5-11 6-18 1Z" fill="#0799d4"/><path d="M5 35c8-7 15-9 23-5 5 2 9 2 15-1-7 9-15 12-24 8-5-2-9-2-14-2Z" fill="#0878bd"/><circle cx="29" cy="10" r="5" fill="#28b5e7"/></svg></span><span class="bt-brand-copy"><span class="bt-brand-name">Bali Trans</span></span>' +
        '</a>' +
        '<div class="bt-actions bt-home-header-actions">' +
          '<div class="bt-locale-control" id="localeControl"><button class="bt-locale" type="button" id="localeButton" aria-label="Choose language and currency" aria-controls="localeMenu" aria-expanded="false"><span class="bt-locale-flag" id="localeCurrentFlag" aria-hidden="true">🇮🇩</span><span id="localeCurrentCode" class="bt-locale-current-code">IDR</span><i class="fas fa-chevron-down" aria-hidden="true"></i></button><div class="bt-locale-menu hidden" id="localeMenu">' + localeHTML + '</div></div>' +
          '<nav class="bt-desktop-utilities" aria-label="Quick links">' +
            '<button class="bt-desktop-link" type="button" data-shell-action="recent"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg><span>Recently viewed</span></button>' +
            '<button class="bt-desktop-link" type="button" data-shell-action="wishlist"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.1-8.8 10.2-8.8 10.2S3.2 13.9 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"></path></svg><span>Wishlist</span></button>' +
            '<a class="bt-desktop-link" href="' + routes.guides + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h10a4 4 0 0 1 4 4v11H9a4 4 0 0 0-4 0v-15Z"></path><path d="M5 8h10M9 12h7"></path></svg><span>Blog</span></a>' +
            '<a class="bt-desktop-link" href="' + routes.help + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.6 9a2.5 2.5 0 1 1 4.4 1.6c-1.2 1.1-2 1.5-2 3"></path><path d="M12 17.2h.01"></path></svg><span>Help</span></a>' +
            '<a class="bt-desktop-link bt-login-link" href="' + routes.account + '" aria-label="Log in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"></circle><path d="M5 20c.8-3.5 3.2-5.2 7-5.2s6.2 1.7 7 5.2"></path></svg><span>Log in</span></a>' +
          '</nav>' +
          '<button class="bt-action bt-mobile-toggle" type="button" id="mobileMenuButton" aria-label="Open menu" aria-controls="mobileMenuPanel" aria-expanded="false"><svg id="mobileMenuIcon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"></path></svg></button>' +
        '</div></div></div>' +
      '<div class="bt-secondary-nav"><div class="bt-shell"><nav class="bt-secondary-nav-links" aria-label="Explore Bali">' +
        '<button class="bt-discovery-search-toggle" type="button" aria-label="Open navigation search" aria-controls="btDiscoverySearchForm" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg></button>' +
        '<form class="bt-discovery-search-form" id="btDiscoverySearchForm" role="search">' +
          '<input class="bt-discovery-search-input" id="btDiscoverySearchInput" type="search" placeholder="Cari aktivitas, tur, atau destinasi..." aria-label="Cari aktivitas, tur, atau destinasi" tabindex="-1">' +
        '</form>' +
        '<a href="' + page('things-to-do-bali.html') + '" data-no-translate="true" data-mega-trigger="things" aria-haspopup="true" aria-controls="btMegaMenu" aria-expanded="false">Thing to Do in Bali</a>' +
        '<a href="' + page('bali-day-tours.html') + '" data-no-translate="true" data-mega-trigger="tours" aria-haspopup="true" aria-controls="btMegaMenu" aria-expanded="false">Popular Tours</a>' +
        '<a href="' + routes.destinations + '" data-no-translate="true" data-mega-trigger="destinations" aria-haspopup="true" aria-controls="btMegaMenu" aria-expanded="false">Popular Destinations</a>' +
        '<a href="' + routes.guides + '" data-no-translate="true" data-mega-trigger="culture" aria-haspopup="true" aria-controls="btMegaMenu" aria-expanded="false">Culture and Budaya</a>' +
      '</nav></div>' +
      '<div class="bt-mega-menu hidden" id="btMegaMenu" role="region" aria-label="Explore Bali categories">' +
        '<section class="bt-mega-panel hidden" data-mega-panel="things">' +
          '<div class="bt-mega-menu-inner">' +
            '<div class="bt-mega-intro"><span class="bt-mega-eyebrow">EXPLORE BALI</span><h3>Things to do in Bali</h3><p>Temukan aktivitas, pengalaman, dan cara seru menikmati Pulau Dewata.</p><a class="bt-mega-primary-link" href="' + page('things-to-do-bali.html') + '">Jelajahi semua <span aria-hidden="true">→</span></a></div>' +
            '<div class="bt-mega-column"><h4>Aktivitas &amp; Pengalaman</h4><a href="' + page('bali-activities-tour.html') + '">Aktivitas dan pengalaman</a><a href="' + page('watersport-paket-watersport-wisata-laut.html') + '">Watersport Bali</a><a href="' + page('tiket-atraksi-bali.html') + '">Attraction Ticket</a></div>' +
            '<div class="bt-mega-column"><h4>Jelajahi Bali</h4><a href="' + routes.destinations + '">Destinasi pilihan</a><a href="' + page('things-to-do-bali.html') + '">Inspirasi kegiatan</a></div>' +
            '<div class="bt-mega-column"><h4>Pengalaman populer</h4><a href="' + page('watersport-paket-watersport-wisata-laut.html') + '">Wisata bahari</a><a href="' + page('bali-activities-tour.html') + '">Lihat katalog aktivitas</a></div>' +
            '<a class="bt-mega-feature" href="' + page('bali-activities-tour.html') + '"><span class="bt-mega-feature-kicker">FIND YOUR EXPERIENCE</span><strong>Hari liburan yang lebih berkesan dimulai di sini.</strong><span class="bt-mega-feature-action">Lihat aktivitas <b aria-hidden="true">↗</b></span></a>' +
          '</div>' +
        '</section>' +
        '<section class="bt-mega-panel hidden" data-mega-panel="tours">' +
          '<div class="bt-mega-menu-inner">' +
            '<div class="bt-mega-intro"><span class="bt-mega-eyebrow">BALI TOUR COLLECTION</span><h3>Popular Tours</h3><p>Pilih perjalanan satu hari atau susun liburan Bali untuk beberapa hari.</p><a class="bt-mega-primary-link" href="' + page('bali-day-tours.html') + '">Jelajahi semua tur <span aria-hidden="true">→</span></a></div>' +
            '<div class="bt-mega-column"><h4>Bali Day Tours</h4><a href="' + page('bali-day-tours.html') + '">Bali Day Tours</a><a href="' + page('bedugul-tour.html') + '">Bedugul Tour</a><a href="' + page('bali-day-tours.html') + '">Private full-day tours</a><a href="' + page('adventure-sightseeing-tour.html') + '">Adventure &amp; Sightseeing Tours</a></div>' +
            '<div class="bt-mega-column"><h4>Multi-Day Tour</h4><a href="' + page('bali-tour-package.html') + '">Paket wisata beberapa hari</a><a href="' + page('paket-wisata-bali-3-hari-2-malam.html') + '">3 Hari 2 Malam</a><a href="' + page('paket-wisata-bali-4-hari-3-malam.html') + '">4 Hari 3 Malam</a></div>' +
            '<div class="bt-mega-column"><h4>Perjalanan privat</h4><a href="' + page('private-tour-bali.html') + '">Private Tour Bali</a><a href="' + page('bali-private-day-tour.html') + '">Bali Private Day Tour</a></div>' +
            '<a class="bt-mega-feature bt-mega-feature-tour" href="' + page('bali-day-tours.html') + '"><span class="bt-mega-feature-kicker">PLAN YOUR DAY</span><strong>Temukan rute wisata yang sesuai dengan waktu Anda.</strong><span class="bt-mega-feature-action">Pilih tur <b aria-hidden="true">↗</b></span></a>' +
          '</div>' +
        '</section>' +
        '<section class="bt-mega-panel hidden" data-mega-panel="destinations">' +
          '<div class="bt-mega-menu-inner">' +
            '<div class="bt-mega-intro"><span class="bt-mega-eyebrow">PLACES TO DISCOVER</span><h3>Popular Destinations</h3><p>Jelajahi pantai, alam, pura, desa, dan kawasan menarik di seluruh Bali.</p><a class="bt-mega-primary-link" href="' + routes.destinations + '">Lihat destinasi <span aria-hidden="true">→</span></a></div>' +
            '<div class="bt-mega-column"><h4>Alam &amp; Pemandangan</h4><a href="' + routes.destinations + '">Pantai dan pesisir</a><a href="' + routes.destinations + '">Danau dan pegunungan</a><a href="' + routes.destinations + '">Air terjun dan persawahan</a></div>' +
            '<div class="bt-mega-column"><h4>Budaya &amp; Warisan</h4><a href="' + routes.destinations + '">Pura dan tempat bersejarah</a><a href="' + routes.destinations + '">Desa tradisional</a><a href="' + routes.destinations + '">Seni dan landmark Bali</a></div>' +
            '<div class="bt-mega-column"><h4>Kawasan Bali</h4><a href="' + routes.destinations + '">Bali Selatan</a><a href="' + routes.destinations + '">Bali Tengah &amp; Utara</a><a href="' + routes.destinations + '">Bali Timur &amp; Barat</a></div>' +
            '<a class="bt-mega-feature bt-mega-feature-destination" href="' + routes.destinations + '"><span class="bt-mega-feature-kicker">DISCOVER THE ISLAND</span><strong>Dari pesisir hingga dataran tinggi, temukan Bali lebih dekat.</strong><span class="bt-mega-feature-action">Jelajahi destinasi <b aria-hidden="true">↗</b></span></a>' +
          '</div>' +
        '</section>' +
        '<section class="bt-mega-panel hidden" data-mega-panel="culture">' +
          '<div class="bt-mega-menu-inner">' +
            '<div class="bt-mega-intro"><span class="bt-mega-eyebrow">LOCAL STORIES</span><h3>Culture and Budaya</h3><p>Mengenal tradisi, seni, kehidupan lokal, dan cerita di balik tempat-tempat di Bali.</p><a class="bt-mega-primary-link" href="' + routes.guides + '">Baca cerita Bali <span aria-hidden="true">→</span></a></div>' +
            '<div class="bt-mega-column"><h4>Warisan Bali</h4><a href="' + routes.guides + '">Tradisi dan upacara</a><a href="' + routes.guides + '">Pura dan arsitektur</a><a href="' + routes.guides + '">Desa adat</a></div>' +
            '<div class="bt-mega-column"><h4>Seni &amp; Kehidupan</h4><a href="' + routes.guides + '">Tari dan pertunjukan</a><a href="' + routes.guides + '">Kerajinan lokal</a><a href="' + routes.guides + '">Kuliner Bali</a></div>' +
            '<div class="bt-mega-column"><h4>Panduan perjalanan</h4><a href="' + routes.guides + '">Cerita dan panduan Bali</a><a href="' + page('things-to-do-bali.html') + '">Hal menarik untuk dilakukan</a></div>' +
            '<a class="bt-mega-feature bt-mega-feature-culture" href="' + routes.guides + '"><span class="bt-mega-feature-kicker">BEYOND THE JOURNEY</span><strong>Kenali Bali melalui budaya dan kisah masyarakatnya.</strong><span class="bt-mega-feature-action">Jelajahi cerita <b aria-hidden="true">↗</b></span></a>' +
          '</div>' +
        '</section>' +
      '</div></div>' +
      '<div class="bt-mobile-panel hidden" id="mobileMenuPanel"><div class="bt-shell"><nav class="bt-menu-category-rail" aria-label="Kategori navigasi">' +
        '<a class="bt-menu-category" href="' + page('booking-form.html') + '"><i class="fas fa-file-alt" aria-hidden="true"></i><span>Form</span></a>' +
        '<a class="bt-menu-category" href="' + routes.contact + '"><i class="fas fa-headset" aria-hidden="true"></i><span>Kontak</span></a>' +
        '<a class="bt-menu-category" href="' + page('transport-service.html') + '"><i class="fas fa-concierge-bell" aria-hidden="true"></i><span>Layanan</span></a>' +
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

  const footer = document.createElement('footer');
  footer.className = 'bt-site-footer';
  footer.innerHTML =
    '<div class="bt-footer-inner">' +
      '<section class="bt-footer-identity" aria-label="Tentang Bali Trans">' +
        '<a class="bt-footer-brand" href="' + routes.home + '" aria-label="Bali Trans home">' +
          '<span class="bt-footer-mark" aria-hidden="true"><svg viewBox="0 0 48 48" width="42" height="42"><path d="M5 29c8-12 15-16 24-14 5 1 9 5 14 12-8-4-14-4-20 1-6 5-11 6-18 1Z" fill="#0799d4"/><path d="M5 35c8-7 15-9 23-5 5 2 9 2 15-1-7 9-15 12-24 8-5-2-9-2-14-2Z" fill="#0878bd"/><circle cx="29" cy="10" r="5" fill="#28b5e7"/></svg></span>' +
          '<span class="bt-footer-brand-copy"><strong>Bali Trans</strong><small>Your Trusted Travel Partner in Bali</small></span>' +
        '</a>' +
        '<p class="bt-footer-tagline">Bali Trans membantu perjalanan Anda di Bali melalui pilihan destinasi, aktivitas, paket wisata, dan layanan transportasi yang praktis. Temukan pengalaman yang sesuai dengan rencana liburan Anda. <a class="bt-footer-about-link" href="' + routes.about + '">Selengkapnya <svg class="bt-footer-about-arrow" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg></a></p>' +
      '</section>' +
      '<nav class="bt-footer-links bt-footer-products" aria-label="Produk dan layanan"><h2>Produk &amp; Layanan</h2>' +
        '<a href="' + page('bali-day-tours.html') + '">Bali Day Tours</a>' +
        '<a href="' + routes.tours + '">Bali Tour Package</a>' +
        '<a href="' + page('bali-activities-tour.html') + '">Activities Tour</a>' +
        '<a href="' + page('bali-private-transport.html') + '">Private Transport</a>' +
        '<a href="' + page('tiket-atraksi-bali.html') + '">Attraction Ticket</a>' +
        '<span class="bt-footer-maintenance" aria-disabled="true">Car &amp; Moto Bike Rentals <small>(Maintenance)</small></span>' +
      '</nav>' +
      '<nav class="bt-footer-links bt-footer-customer" aria-label="Layanan pelanggan"><h2>Layanan Pelanggan</h2>' +
        '<a href="' + routes.help + '">Bantuan</a>' +
        '<a href="' + routes.contact + '">Kontak Kami</a>' +
        '<a href="' + routes.account + '">Member Area</a>' +
        '<a href="' + routes.confirmation + '">Konfirmasi Pesanan</a>' +
        '<a href="' + routes.terms + '">Syarat &amp; Ketentuan</a>' +
        '<a href="' + routes.privacy + '">Kebijakan Privasi</a>' +
      '</nav>' +
      '<section class="bt-payment-methods" aria-label="Metode pembayaran">' +
        '<h2>Metode Pembayaran</h2>' +
        '<div class="bt-payment-grid">' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/visa.png" alt="Visa" loading="lazy" decoding="async"></span>' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/mastercard.png" alt="Mastercard" loading="lazy" decoding="async"></span>' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/jcb.png" alt="JCB" loading="lazy" decoding="async"></span>' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/american_express.png" alt="American Express" loading="lazy" decoding="async"></span>' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/bca.png" alt="BCA" loading="lazy" decoding="async"></span>' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/bni.png" alt="BNI" loading="lazy" decoding="async"></span>' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/bri.png" alt="BRI" loading="lazy" decoding="async"></span>' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/permata_bank.png" alt="Permata Bank" loading="lazy" decoding="async"></span>' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/mandiri.png" alt="Bank Mandiri" loading="lazy" decoding="async"></span>' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/gopay.png" alt="GoPay" loading="lazy" decoding="async"></span>' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/shopeepay.png" alt="ShopeePay" loading="lazy" decoding="async"></span>' +
          '<span class="bt-payment-card"><img src="https://raw.githubusercontent.com/veritrans/logo/master/logo/qris.png" alt="QRIS" loading="lazy" decoding="async"></span>' +
        '</div>' +
      '</section>' +
      '<div class="bt-footer-bottom">' +
        '<span>© ' + new Date().getFullYear() + ' Bali Trans. All rights reserved.</span>' +
        '<div class="bt-social-links" aria-label="Ikuti Bali Trans di media sosial">' +
          '<span aria-label="Instagram"><i class="fab fa-instagram"></i></span>' +
          '<span aria-label="Facebook"><i class="fab fa-facebook-f"></i></span>' +
          '<span aria-label="YouTube"><i class="fab fa-youtube"></i></span>' +
          '<span aria-label="TikTok"><i class="fab fa-tiktok"></i></span>' +
        '</div>' +
      '</div>' +
    '</div>';


  function init() {
    // Reuse server-rendered header markup when present; this prevents late insertion and layout shift.
    const generatedDiscoveryNav = header.querySelector('.bt-secondary-nav');
    const existingHeader = document.querySelector('.bt-site-header');
    if (existingHeader) {
      header = existingHeader;
      // Normalize older server-rendered header variants to the current shared discovery navigation.
      if (generatedDiscoveryNav) {
        const existingDiscoveryNav = header.querySelector('.bt-secondary-nav');
        if (existingDiscoveryNav) existingDiscoveryNav.replaceWith(generatedDiscoveryNav.cloneNode(true));
        else header.appendChild(generatedDiscoveryNav.cloneNode(true));
      }
    }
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

    const megaNavigation = header.querySelector('.bt-secondary-nav');
    const discoverySearchToggle = header.querySelector('.bt-discovery-search-toggle');
    const discoverySearchForm = header.querySelector('#btDiscoverySearchForm');
    const discoverySearchInput = header.querySelector('#btDiscoverySearchInput');
    const megaMenu = header.querySelector('#btMegaMenu');
    const megaTriggers = [...header.querySelectorAll('[data-mega-trigger]')];
    let megaCloseTimer = null;
    const desktopSearchMedia = window.matchMedia('(min-width: 768px)');
    const getDiscoveryHero = () => document.querySelector('.bt-home .bt-hero, .bt-hero');
    let searchOpenedByScroll = false;
    let searchDismissedAtScroll = false;
    let searchOpenedByClick = false;
    let searchHoverTimer = null;
    function setDiscoverySearch(open, focusInput = false) {
      if (!megaNavigation || !discoverySearchToggle) return;
      if (!desktopSearchMedia.matches) {
        megaNavigation.classList.remove('bt-discovery-search-open');
        discoverySearchToggle.setAttribute('aria-expanded', 'false');
        discoverySearchToggle.setAttribute('aria-label', 'Open navigation search');
        discoverySearchInput?.setAttribute('tabindex', '-1');
        return;
      }
      closeMegaMenu();
      megaNavigation.classList.toggle('bt-discovery-search-open', open);
      discoverySearchToggle.setAttribute('aria-expanded', String(open));
      discoverySearchToggle.setAttribute('aria-label', open ? 'Close navigation search' : 'Open navigation search');
      discoverySearchInput?.setAttribute('tabindex', open ? '0' : '-1');
      if (focusInput && open) window.setTimeout(() => discoverySearchInput?.focus(), 40);
      if (!open) searchOpenedByClick = false;
      if (!open && discoverySearchInput) discoverySearchInput.value = '';
    }
    function updateScrollSearch() {
      if (!desktopSearchMedia.matches) return;
      const discoveryHero = getDiscoveryHero();
      if (!discoveryHero) return;
      const headerBottom = header.getBoundingClientRect().height;
      const heroHasPassed = discoveryHero.getBoundingClientRect().bottom <= headerBottom;
      if (!heroHasPassed) {
        searchOpenedByScroll = false;
        searchDismissedAtScroll = false;
        setDiscoverySearch(false);
        return;
      }
      if (!searchDismissedAtScroll) {
        searchOpenedByScroll = true;
        setDiscoverySearch(true);
      }
    }
    discoverySearchToggle?.addEventListener('click', event => {
      event.stopPropagation();
      const isOpen = !!megaNavigation?.classList.contains('bt-discovery-search-open');
      let opening = !isOpen;
      if (isOpen && searchOpenedByScroll) {
        opening = false;
        searchDismissedAtScroll = true;
        searchOpenedByClick = false;
      } else if (isOpen && searchOpenedByClick) {
        opening = false;
        searchOpenedByClick = false;
      } else {
        // Pointer entry may already have opened the field; a click should focus it,
        // not immediately undo the hover-open state.
        opening = true;
        searchOpenedByClick = true;
      }
      searchOpenedByScroll = false;
      setDiscoverySearch(opening, opening);
    });
    discoverySearchToggle?.addEventListener('mouseenter', () => {
      if (!desktopSearchMedia.matches) return;
      if (searchHoverTimer) window.clearTimeout(searchHoverTimer);
      setDiscoverySearch(true);
    });
    discoverySearchToggle?.addEventListener('mouseleave', () => {
      if (!desktopSearchMedia.matches) return;
      searchHoverTimer = window.setTimeout(() => {
        if (!searchOpenedByScroll && document.activeElement !== discoverySearchInput) setDiscoverySearch(false);
      }, 180);
    });
    discoverySearchForm?.addEventListener('mouseenter', () => {
      if (searchHoverTimer) window.clearTimeout(searchHoverTimer);
    });
    discoverySearchForm?.addEventListener('mouseleave', () => {
      if (!desktopSearchMedia.matches) return;
      searchHoverTimer = window.setTimeout(() => {
        if (!searchOpenedByScroll && document.activeElement !== discoverySearchInput) setDiscoverySearch(false);
      }, 180);
    });
    window.addEventListener('scroll', updateScrollSearch, { passive: true });
    window.addEventListener('resize', () => {
      if (!desktopSearchMedia.matches) {
        searchOpenedByScroll = false;
        setDiscoverySearch(false);
      } else updateScrollSearch();
    }, { passive: true });
    updateScrollSearch();
    // The SPA homepage renders its hero after the shared shell initializes.
    // Observe the app container so desktop scroll-search binds as soon as that hero exists.
    const homeContentRoot = document.getElementById('appContainer');
    if (homeContentRoot && 'MutationObserver' in window) {
      const homeHeroObserver = new MutationObserver(() => {
        if (getDiscoveryHero()) updateScrollSearch();
      });
      homeHeroObserver.observe(homeContentRoot, { childList: true, subtree: true });
    }
    discoverySearchForm?.addEventListener('submit', event => {
      event.preventDefault();
      const query = String(discoverySearchInput?.value || '').trim();
      if (!query) { discoverySearchInput?.focus(); return; }
      const target = new URL(routes.tours, window.location.href);
      target.searchParams.set('q', query);
      window.location.href = target.href;
    });
    function closeMegaMenu() {
      if (megaCloseTimer) window.clearTimeout(megaCloseTimer);
      megaCloseTimer = null;
      megaMenu?.classList.add('hidden');
      megaMenu?.querySelectorAll('[data-mega-panel]').forEach(panel => panel.classList.add('hidden'));
      megaTriggers.forEach(link => link.setAttribute('aria-expanded', 'false'));
      megaNavigation?.classList.remove('bt-mega-open');
    }
    function openMegaMenu(key, trigger) {
      if (window.matchMedia('(max-width: 767px)').matches || !megaMenu) return;
      if (megaCloseTimer) window.clearTimeout(megaCloseTimer);
      closePanels();
      const activePanel = megaMenu.querySelector('[data-mega-panel="' + key + '"]');
      if (!activePanel) return;
      megaMenu.classList.remove('hidden');
      activePanel.classList.remove('hidden');
      megaNavigation?.classList.add('bt-mega-open');
      trigger.setAttribute('aria-expanded', 'true');
    }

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
      closeMegaMenu();
    }

    megaTriggers.forEach(link => {
      const key = link.dataset.megaTrigger;
      link.addEventListener('mouseenter', () => openMegaMenu(key, link));
      link.addEventListener('focus', () => openMegaMenu(key, link));
    });
    megaNavigation?.addEventListener('mouseenter', () => {
      if (megaCloseTimer) window.clearTimeout(megaCloseTimer);
      megaCloseTimer = null;
    });
    megaNavigation?.addEventListener('mouseleave', () => {
      if (window.matchMedia('(max-width: 767px)').matches) return;
      megaCloseTimer = window.setTimeout(closeMegaMenu, 160);
    });
    megaNavigation?.addEventListener('focusout', event => {
      if (!megaNavigation.contains(event.relatedTarget)) closeMegaMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeMegaMenu();
        searchOpenedByScroll = false;
        if (window.scrollY > 0 && discoveryHero && discoveryHero.getBoundingClientRect().bottom <= header.getBoundingClientRect().height) searchDismissedAtScroll = true;
        setDiscoverySearch(false);
        discoverySearchToggle?.setAttribute('aria-expanded', 'false');
        discoverySearchToggle?.setAttribute('aria-label', 'Open navigation search');
        discoverySearchInput?.setAttribute('tabindex', '-1');
      }
    });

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

    function animateSearchPlaceholder(input, phrases) {
      if (!input || input.dataset.typingPlaceholderReady === '1') return;
      input.dataset.typingPlaceholderReady = '1';
      let phraseIndex = 0, position = 0, deleting = false, timer = null;
      const stop = () => { if (timer) window.clearTimeout(timer); timer = null; };
      const tick = () => {
        if (input.value) { input.setAttribute('placeholder', ''); stop(); return; }
        const phrase = phrases[phraseIndex] || '';
        input.setAttribute('placeholder', phrase.slice(0, position));
        if (!deleting) {
          position++;
          if (position > phrase.length) { deleting = true; timer = window.setTimeout(tick, 1150); return; }
        } else {
          position--;
          if (position < 0) { position = 0; deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; }
        }
        timer = window.setTimeout(tick, deleting ? 34 : 72);
      };
      const restart = () => { stop(); if (input.value) { input.setAttribute('placeholder',''); return; } position=0; deleting=false; tick(); };
      input.addEventListener('input', () => { if (input.value) { stop(); input.setAttribute('placeholder',''); } else restart(); });
      input.addEventListener('focus', restart);
      input.addEventListener('blur', restart);
      restart();
    }
    const searchExamples = ['Cari Pantai Kuta, Ubud, atau Lovina...','Cari paket tour, rental mobil, dan aktivitas...','Cari pantai, kategori blog, atau tips liburan...'];
    animateSearchPlaceholder(homeSearchInput, searchExamples);
    animateSearchPlaceholder(searchInput, searchExamples);
    homeSearchInput?.addEventListener('focus', function () {
      if (typeof window.handleGlobalSearch === 'function') window.handleGlobalSearch(homeSearchInput.value, 'btHomeSearchResults');
    });
    searchInput?.addEventListener('focus', function () {
      if (typeof window.handleGlobalSearch === 'function') window.handleGlobalSearch(searchInput.value);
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
      const homeTarget = new URL(home, window.location.href);

      // Only hand off links that point to the SPA entry document itself.
      // A directory URL such as /blog/ must remain a normal page navigation.
      if (target.origin !== homeTarget.origin || target.pathname !== homeTarget.pathname) return;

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