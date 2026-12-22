/* Bali Trans currency engine: IDR is the source price; USD is display-only. */
(function () {
  'use strict';

  const STORAGE_RATE = 'baliTransUsdIdrRate';
  const STORAGE_TIME = 'baliTransUsdIdrRateUpdatedAt';
  const FALLBACK_IDR_PER_USD = 15873.015873; // Existing conservative fallback; refreshed from the live rate feed.
  const MAX_CACHE_AGE = 12 * 60 * 60 * 1000;
  let idrPerUsd = FALLBACK_IDR_PER_USD;
  let ready = false;

  function readCache() {
    try {
      const rate = Number(localStorage.getItem(STORAGE_RATE));
      const updatedAt = Number(localStorage.getItem(STORAGE_TIME));
      if (Number.isFinite(rate) && rate > 1000 && rate < 100000 && Date.now() - updatedAt < MAX_CACHE_AGE) {
        idrPerUsd = rate;
        return true;
      }
    } catch (error) {}
    return false;
  }

  function applyRate(rate, persist) {
    const value = Number(rate);
    if (!Number.isFinite(value) || value <= 1000 || value >= 100000) return false;
    idrPerUsd = value;
    ready = true;
    if (typeof CURRENCY_RATES !== 'undefined' && CURRENCY_RATES.USD) {
      CURRENCY_RATES.USD.rate = 1 / idrPerUsd;
      CURRENCY_RATES.USD.format = formatUSD;
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_RATE, String(idrPerUsd));
        localStorage.setItem(STORAGE_TIME, String(Date.now()));
      } catch (error) {}
    }
    window.dispatchEvent(new CustomEvent('bali-trans:currency-rate-updated', {
      detail: { idrPerUsd: idrPerUsd, updatedAt: Date.now() }
    }));
    return true;
  }

  function formatUSD(idrAmount) {
    const usd = Math.max(0, Number(idrAmount) || 0) / idrPerUsd;
    return new Intl.NumberFormat('en-US', {
      style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2
    }).format(usd);
  }

  function formatIDR(idrAmount) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency', currency: 'IDR', maximumFractionDigits: 0
    }).format(Math.round(Number(idrAmount) || 0));
  }

  function formatFromIDR(idrAmount, language) {
    const lang = language || (window.BaliTransLocale && window.BaliTransLocale.getLanguage()) ||
      (typeof currentLanguage !== 'undefined' ? currentLanguage : 'id');
    return lang === 'en' ? formatUSD(idrAmount) : formatIDR(idrAmount);
  }

  async function refreshRate() {
    readCache();
    if (typeof CURRENCY_RATES !== 'undefined' && CURRENCY_RATES.USD) {
      CURRENCY_RATES.USD.rate = 1 / idrPerUsd;
      CURRENCY_RATES.USD.format = formatUSD;
    }
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/USD', { cache: 'no-store' });
      if (!response.ok) throw new Error('Exchange-rate service unavailable');
      const payload = await response.json();
      const liveRate = payload && payload.result === 'success' && payload.rates && payload.rates.IDR;
      if (!applyRate(liveRate, true)) throw new Error('Invalid IDR exchange rate');
    } catch (error) {
      if (!ready) applyRate(idrPerUsd, false);
    }
  }

  window.BaliTransCurrency = Object.freeze({
    formatUSD: formatUSD,
    formatIDR: formatIDR,
    formatFromIDR: formatFromIDR,
    getIdrPerUsd: function () { return idrPerUsd; },
    getUsdPerIdr: function () { return 1 / idrPerUsd; },
    refreshRate: refreshRate
  });

  readCache();
  if (typeof CURRENCY_RATES !== 'undefined' && CURRENCY_RATES.USD) {
    CURRENCY_RATES.USD.rate = 1 / idrPerUsd;
    CURRENCY_RATES.USD.format = formatUSD;
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', refreshRate, { once: true });
  } else {
    refreshRate();
  }
})();