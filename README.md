# CRYPTORISE Telegram landing page

A dependency-free static website in English, Hindi, Bengali, and Urdu. Every Telegram button links directly to the official destination:

`https://web.telegram.org/a/#9183684494`

## Files

- `index.html` — English landing page (default)
- `hi.html` — Hindi landing page
- `bn.html` — Bengali landing page
- `ur.html` — Urdu landing page (`dir="rtl"`)
- `privacy.html` and `terms.html` — legal information
- `assets/styles.css` — shared responsive styles
- `assets/site.js` — Meta Pixel configuration and Contact tracking
- `assets/cryptorise-logo.svg` — CRYPTORISE brand logo
- `assets/cryptorise-icon.svg` — favicon and compact brand icon
- `assets/cryptorise-bull-avatar-circle.png` — circular mobile profile image
- `assets/cryptorise-bull-full-hero.webp` — desktop hero artwork
- `favicon.svg` — legacy site icon
- `robots.txt` and `sitemap.xml` — search-engine metadata

No build step, package installation, backend, or external web fonts are required. Open `index.html` directly, or serve this folder with any static web host.

## Add a Meta Pixel ID

There is one JavaScript configuration location:

**`assets/site.js` → `META_PIXEL_ID`**

Replace the empty value with the numeric pixel ID:

```js
window.CRYPTORISE_CONFIG = {
  META_PIXEL_ID: '123456789012345'
};
```

When the value is empty, the Meta Pixel library is not loaded and no Meta events are sent. When configured, the standard pixel bootstrap in each landing page's `<head>` initializes the pixel and sends its standard PageView event.

### Noscript fallback

For complete no-JavaScript Pixel coverage after configuring an ID, replace `META_PIXEL_ID` with the same numeric ID in the documented noscript template within each of the four landing pages, then uncomment that template. The template is located immediately after the Pixel bootstrap in each page's `<head>`. It is commented out while Pixel is disabled so no Meta request occurs.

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

The displayed USDT/INR rate is controlled by `USDT_INR_RATE` in **`assets/site.js`**. Keep it in sync with the bot's `RATES` value. The HTML value is a no-JavaScript fallback and is replaced by the configured rate when JavaScript runs.

## Deployment

The production site is deployed at `https://d-s-website-crypto.vercel.app/`. Reference folders are kept locally and ignored by Git; only the production copies under `assets/` are deployed.
