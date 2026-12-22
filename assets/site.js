/*
 * CRYPTORISE website configuration
 *
 * META_PIXEL_ID: paste the numeric Meta Pixel ID between the quotes, for example:
 *   META_PIXEL_ID: '123456789012345'
 * Leave it empty to disable Meta Pixel completely. See README.md for testing.
 */
window.CRYPTORISE_CONFIG = {
  META_PIXEL_ID: ''
};

(function () {
  'use strict';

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
