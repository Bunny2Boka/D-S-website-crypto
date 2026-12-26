# Coinbit24 Telegram landing page

A dependency-free static website in English, Hindi, Bengali, and Urdu for the Coinbit24 USDT/INR desk. Every customer-contact button links directly to the official Coinbit24 bot:

`https://t.me/Coinbit24_bot`

The separate CRYPTORISE Telegram community is unchanged. Its identity remains as an accessible label on the mobile avatar; the bot CTA and the community are intentionally kept distinct.

## Files

- `index.html` — English landing page (default)
- `hi.html` — Hindi landing page
- `bn.html` — Bengali landing page
- `ur.html` — Urdu landing page (`dir="rtl"`)
- `privacy.html` and `terms.html` — legal information
- `assets/styles.css` — shared responsive forest-green and gold design
- `assets/site.js` — Meta Pixel configuration, rate rendering, and Contact tracking
- `assets/coinbit24-logo.svg` and `assets/coinbit24-logo-light.svg` — supplied brand logo
- `assets/coinbit24-icon.svg` — compact icon
- `assets/favicon-*.png` — supplied favicon and app icon sizes
- `assets/coinbit24-telegram-profile-512.png` — supplied bot profile
- `assets/coinbit24-telegram-profile-256.webp` — optimised mobile avatar rendered from the supplied profile
- `assets/coinbit24-bull-hero.webp` — supplied desktop hero mascot
- `assets/coinbit24-open-graph-1200x630.png` — supplied social preview image
- `favicon.svg` — site icon
- `robots.txt` and `sitemap.xml` — search-engine metadata

No build step, package installation, backend, or external web fonts are required. Open `index.html` directly, or serve this folder with any static web host.

## Brand and integration constraints

The JavaScript configuration object remains `window.CRYPTORISE_CONFIG` so existing integrations continue to work. Brand-facing copy, metadata, logo, favicon, and artwork use Coinbit24.

The Telegram CTA keeps the existing `#telegram-cta` anchor, `target="_blank"`, `rel="noopener noreferrer"`, `data-event="Contact"`, and `data-destination="telegram"` attributes. The delegated contact-tracking listener is unchanged.

## Meta Pixel

The Meta Pixel ID is configured in one place: **`assets/site.js` -> `META_PIXEL_ID`**.

```js
window.CRYPTORISE_CONFIG = {
  META_PIXEL_ID: '1778431116560705'
};
```

Each landing page head runs the standard Pixel bootstrap, initializes Pixel `1778431116560705`, and sends one `PageView`. The matching `<noscript>` image fallback is active in all four landing pages. Setting `META_PIXEL_ID` to an empty string disables the Pixel loader.

### Verify Contact in Meta Events Manager

1. Configure the pixel as described above and publish the static files to the intended host.
2. Open **Meta Events Manager → Data Sources → your Pixel → Test Events**.
3. Enter the landing page URL and open it in the test browser.
4. Click **Continue on Telegram** (or its localized equivalent).
5. Confirm that exactly one standard **Contact** event appears with:
   - `content_name`: `Telegram CTA`
   - `content_category`: `telegram_redirect`
6. Repeat on a localized page if desired. No Lead, Purchase, TelegramClick, or duplicate Contact event should appear.

The anchor uses `target="_blank"` and the tracker never calls `preventDefault`, so navigation is handled naturally by the browser. The CTA also works with JavaScript disabled.

## Exchange rate

The INR base rate is controlled by `USDT_INR_RATE` in **`assets/site.js`**. Keep it in sync with the bot's `RATES` value.

The English and Hindi pages display INR. The Bengali page displays BDT and the Urdu page displays PKR. They are calculated from the INR base with `INR_TO_PKR` and `INR_TO_BDT` in the same configuration object. The supplied seed values were taken from the current INR cross-rates on 23 December 2026:

```js
INR_TO_PKR: 2.983277,
INR_TO_BDT: 1.34951
```

With an INR base of 132, this displays approximately `Rs 393.79` in Urdu and `৳178.14` in Bengali. Update both conversion factors whenever currency values change. The HTML amounts are no-JavaScript fallbacks and must be updated alongside the configuration; JavaScript replaces them with calculated values when available.

## Deployment

The production site is deployed at `https://d-s-website-coin.vercel.app/`. Reference folders are kept locally and ignored by Git; only the production copies under `assets/` are deployed.
