(function () {
  'use strict';
  // The static GitHub Pages host is only a legacy entry point.
  // Send staff to the authenticated server-backed CMS.
  if (window.location.hostname === 'baguskristiansianturi.github.io') {
    window.location.replace('https://bali-trans-api-production.up.railway.app/admin/');
    return;
  }

  // The admin HTML and API are served from the same Railway origin.
  // Never fall back to localStorage on the server-backed admin host.
  window.BALI_TRANS_API_MODE = true;
})();
