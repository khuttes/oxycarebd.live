# Oxy Care BD website (static, HTML5 + CSS3 + vanilla JS)

Open `index.html` in a browser to preview. No build step.

## Folder map
- `index.html`, `css/style.css`, `js/main.js`: the site
- `assets/images`, `assets/icons`, `assets/graphics`: images, icons, logo, illustration (see `docs/ASSET_MANIFEST.md`)
- `docs/`: audit, implementation, QA, asset manifest
- `backup/`: untouched v1 file · `source-files/`: your original photo and poster

## Deploy (static hosting)
1. Upload the **contents** of this folder (not the zip) to any static host: Netlify, Cloudflare Pages, GitHub Pages, or your own Nginx/Apache on Ubuntu (copy to the web root).
2. Choose a domain. Then edit `index.html` head: add `og:image` (absolute URL to `assets/images/og-share-1200x630.jpg`) and `<link rel="canonical">` (the comment shows the lines).
3. Add `robots.txt` and `sitemap.xml` only after the domain is final.
4. Test on a real phone: call button, WhatsApp button, form, map link.
Publishing publicly is your decision. Do not publish until the items below are confirmed.

## Remaining information needed from the owner
1. Is WhatsApp active on 01710037613? Is the service really 24/7 (including ambulance)?
2. Confirm the "Trusted Service Provider" label under your photo, and give your name if it should appear.
3. Your Google Maps share link for the shop (current link is a search for "Naogaon Sadar Hospital Stop").
4. Other service areas (none are claimed now).
5. Real photos: cylinders, regulators, masks, ambulance, shop, team; your real logo.
6. Prices, rental conditions, payment methods, only if you want them shown.
7. Real customer reviews with permission (then remove `hidden` from `#reviews`).
