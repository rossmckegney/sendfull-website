# Agent instructions

Whenever the site is updated, remove signup/registration links for book tour events whose date has passed.

After December 12, 2026, remove the book discount code HUTKA-SUBSTACK and the sentence that says it is valid through that date. The code is 20% off at Rosenfeld Media.

Refresh the sitemap lastmod dates when public pages change. /diagnostic/start/ stays out of the sitemap and noindex.

Do not republish Substack posts on sendfull.com. The resources page is a short guide with links.

Do not add testimonials, client names, or case studies until Ross or Stef supplies the approved wording.

Book markup uses Rosenfeld Media as the publisher, matching the book page and this site. Do not switch it to another publisher name unless Ross confirms it.

## Design system

New pages use one system. `assets/base.css` holds the tokens, the Gotham `@font-face` rules, and shared pieces such as the Book a call closer. `assets/index-CfsHLNlG.css` holds the layout. `assets/site.js` runs the nav. Copy the header, footer, and Book a call closer from the homepage.

The one typeface is Gotham, self-hosted as `assets/gotham-*.woff2` with `font-display: swap`. Preload book (400) and medium (500). Do not add Google Fonts or a second family.

Page-specific layout that cannot live in the homepage bundle, such as the diagnostic quiz, goes in `assets/sendfull-app.css` inside `@layer product`, so it cannot override the shared nav, type, or buttons.
