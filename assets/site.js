/*
 * Coinbit24 website configuration
 * (The CRYPTORISE_CONFIG object name is retained for existing integrations.)
 *
 * META_PIXEL_ID: paste the numeric Meta Pixel ID between the quotes, for example:
 *   META_PIXEL_ID: '123456789012345'
 * Leave it empty to disable Meta Pixel completely. See README.md for testing.
 *
 * USDT_INR_RATE: keep this in sync with the RATES value in the Telegram bot.
 * INR_TO_PKR and INR_TO_BDT convert that INR base into the Urdu and Bengali
 * pages' local currencies. Update both conversion factors when currency
 * values change. HTML amounts remain the no-JavaScript fallbacks.
 */
window.CRYPTORISE_CONFIG = {
  META_PIXEL_ID: '',
  USDT_INR_RATE: 135,
  INR_TO_PKR: 2.983277,
  INR_TO_BDT: 1.34951
};

(function () {
  'use strict';

  function renderRate() {
    var rate = Number(window.CRYPTORISE_CONFIG.USDT_INR_RATE);
    var config = window.CRYPTORISE_CONFIG;
    if (!Number.isFinite(rate) || rate <= 0) return;

    var currencies = {
      INR: { factor: 1, locale: 'en-IN', prefix: '\u20b9' },
      PKR: { factor: Number(config.INR_TO_PKR), locale: 'en-PK', prefix: 'Rs ' },
      BDT: { factor: Number(config.INR_TO_BDT), locale: 'bn-BD', prefix: '\u09f3' }
    };

    document.querySelectorAll('[data-usdt-inr-rate]').forEach(function (node) {
      var currency = currencies[node.dataset.currency] || currencies.INR;
      if (!Number.isFinite(currency.factor) || currency.factor <= 0) return;

      var localRate = rate * currency.factor;
      node.dataset.localizedValue = localRate.toFixed(2);
      node.textContent = currency.prefix + new Intl.NumberFormat(currency.locale, {
        maximumFractionDigits: 2
      }).format(localRate);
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
