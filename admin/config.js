(function () {
  'use strict';
  // GitHub Pages is a static preview only. Send staff to the server-backed CMS.
  if (window.location.hostname === 'baguskristiansianturi.github.io') {
    window.location.replace('https://bali-trans-api-production.up.railway.app/admin/');
    return;
  }
  window.BALI_TRANS_API_MODE = false;
})();
