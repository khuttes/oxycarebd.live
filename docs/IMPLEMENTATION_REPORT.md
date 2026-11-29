# Implementation report

Baseline: `backup/oxy-care-bd.v1-original.html` (sha256 453aee55...2303e23). Git history was kept in the build environment only.

Done:
- Split the single file into `index.html`, `css/style.css`, `js/main.js`, `assets/`.
- Design system from the master palette (deep green #075B35, primary #0B8F4B, fresh #55B96A, pale #EFF8F0, red #D92D36 for emergency actions only), Hind Siliguri + Inter, shared radii/spacing/shadow tokens.
- 14-section structure: emergency bar, sticky nav (Home, Services, About, How it works, FAQ, Contact) with Call and WhatsApp, hero, trust, 7 service cards with Bangla + English, products (illustrations), ambulance, 4 steps, About with your portrait, coverage + map link, reviews (hidden), 8-question FAQ, booking form, footer, floating call/WhatsApp.
- Booking form: validation, optional ambulance pickup/destination, prefilled Bangla WhatsApp message via URL encoding; user must press Send. Nothing is stored or sent automatically.
- SEO: title, description, one H1, LocalBusiness JSON-LD (verified details only), Open Graph, favicons.
- Removed the unverified copy found in the audit ("no paperwork", "as long as needed", "service in Naogaon Sadar", "fast" on refill).

Kept as-is: phone, WhatsApp link, address, Google Maps search link.

Not done (needs you): see README "Remaining information".
