# Agent instructions

Whenever the site is updated, remove signup/registration links for book tour events whose date has passed.

After December 12, 2026, remove the book discount code HUTKA-SUBSTACK and the sentence that says it is valid through that date. The code is 20% off at Rosenfeld Media.

Refresh the sitemap lastmod dates when public pages change. /diagnostic/start/ stays out of the sitemap and noindex.

The newsletter stays on Substack. Do not add a blog.sendfull.com. Guide pages may summarize Stef Hutka’s essays in original prose, with short quotes and a link to each source post. Do not republish a full post.

The publisher of What Your Machines Should Do is Rosenfeld Media. Do not name any other publisher.

The Kirkus line may be quoted exactly and linked to the Kirkus review. Endorsements may be quoted only when they appear on the Rosenfeld Media book page, exactly as published, with the name and title shown there. Trimming is allowed only with an ellipsis. Do not add star ratings or other testimonials, client names, or case studies.

Final copy only: never publish notes about how content was sourced, generated, or edited. Do not publish lines such as “quoted as published,” “written from her essays,” or “the essays stay on Substack.” Keep real quotes with the person’s name and title, and normal source links.

## Design system

New pages use one system. `assets/base.css` holds the tokens, the Gotham `@font-face` rules, and shared pieces such as the Book a call closer. `assets/index-CfsHLNlG.css` holds the layout. `assets/site.js` runs the nav. Copy the header, footer, and Book a call closer from the homepage.

The top nav is Diagnostic, Workshop, and Book. There is no Book a call button in the header. The left sidebar lists only that page’s own sections. On the homepage those are About, Offerings, and Newsletter. A page with one or two sections has no sidebar. On the homepage, `site.js` highlights the section in view. Put additional pages in the footer link group.

The one typeface is Gotham, self-hosted as `assets/gotham-*.woff2` with `font-display: swap`. Preload book (400) and medium (500). Do not add Google Fonts or a second family.

Page-specific layout that cannot live in the homepage bundle, such as the diagnostic quiz, goes in `assets/sendfull-app.css` inside `@layer product`, so it cannot override the shared nav, type, or buttons.
