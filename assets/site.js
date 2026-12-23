/*
 * Coinbit24 website configuration
 * (The CRYPTORISE_CONFIG object name is retained for existing integrations.)
 *
 * META_PIXEL_ID: paste the numeric Meta Pixel ID between the quotes, for example:
 *   META_PIXEL_ID: '123456789012345'
 * Leave it empty to disable Meta Pixel completely. See README.md for testing.
 *
 * USDT_INR_RATE: keep this in sync with the RATES value in the Telegram bot.
 * Every page renders it into the rate card; the HTML value remains the no-JS fallback.
 */
window.CRYPTORISE_CONFIG = {
  META_PIXEL_ID: '',
  USDT_INR_RATE: 132
};

(function () {
  'use strict';

  function renderRate() {
    var rate = Number(window.CRYPTORISE_CONFIG.USDT_INR_RATE);
    if (!Number.isFinite(rate) || rate <= 0) return;

    var formatted = new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 2
    }).format(rate);

    document.querySelectorAll('[data-usdt-inr-rate]').forEach(function (node) {
      node.textContent = '\u20b9' + formatted;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderRate, { once: true });
  } else {
    renderRate();
  }

  // Delegation keeps the static target="_blank" anchor fully functional without JS.
  document.addEventListener('click', function (event) {
    var cta = event.target.closest('#telegram-cta');
    if (!cta || !window.CRYPTORISE_CONFIG.META_PIXEL_ID) return;

    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Contact', {
        content_name: 'Telegram CTA',
        content_category: 'telegram_redirect'
      });
    }
  });
}());
