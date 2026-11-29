# PROJECT_AUDIT_REPORT: Oxy Care BD (Phase 1)

Date: 2026-11-29 · Auditor: Claude (agent A) · Mode: read-only inspection, no source changed

## 1. What was audited (scope)

The only existing project I can see is the single-file page I built earlier in this chat: `oxy-care-bd.html` (37,150 bytes on disk; 32,481 characters). It has inline CSS and JS, one embedded photo, no separate asset folders.

**Open question for the owner:** if you have another version of the site (other files, a repo, a host), send it. This audit covers only the file above.

## 2. Protection created before any change

| Item | Result |
|---|---|
| Backup copy | `oxy-care-bd/backup/oxy-care-bd.v1-original.html` |
| SHA-256 (original = backup) | `453aee55…2303e23` (identical, verified) |
| Git | repo initialised, commit `2841b44` = v1 baseline, work branch `upgrade/phase-2` |

Note: the backup and git repo live in agent A's working environment, not on your PC. Download the project when delivered.

## 3. Feature-by-feature assessment

Legend: OK = verified by a script check · NOT TESTED = no browser/device available yet.

| Area | Finding | Status |
|---|---|---|
| Structure | 1 H1, 6 H2, 6 H3; `lang="bn"`; 6 section ids; all `#anchors` have targets | OK |
| Navigation | Sticky header; 5 links (সেবা, কীভাবে পাবেন, অনুরোধ, ঠিকানা, প্রশ্নোত্তর). **Missing** Home, About Us, Contact as required by the master plan | Incomplete |
| Hero | Headline, subtitle, 3 CTAs, owner photo. Headline wording differs from master suggestion | Needs redesign |
| Emergency bar | Exists below hero, not at the very top; has phone only (no WhatsApp, no location) | Incomplete |
| Trust highlights (Sec. 04) | Not present as a section | Missing |
| Services | 6 cards. **Missing** "Patient Assistance" card; no English subtitles; icons only (no images); no per-card CTA except ambulance | Incomplete |
| Product gallery (Sec. 06) | Not present; no real product photos supplied | Missing |
| Ambulance section (Sec. 07) | Only a card; no pickup/destination enquiry; no real ambulance photo | Missing |
| How it works | 3 steps (master asks 4) | Needs update |
| About (Sec. 09) | Not present; owner photo only in hero; no name | Missing |
| Coverage / map | Address + Google Maps *search* link; not an owner-supplied pin | Needs real link |
| Reviews | Not present (correct: no real testimonials exist) | Hold hidden |
| FAQ | 5 native `<details>` items, one-open-at-a-time JS. Missing: payment, rental conditions, refill availability, ambulance booking, coverage | Incomplete |
| Booking form | name, phone, service, details. **Missing** ambulance pickup + destination. Builds a WhatsApp message via `encodeURIComponent`, opens wa.me. The page text says the user can review before sending | Works in code; NOT TESTED in browser |
| Footer | Brand, address, phone, disclaimer. **Missing** WhatsApp, nav links, copyright | Incomplete |
| Floating buttons | WhatsApp + call, safe-area aware | NOT TESTED visually |
| Phone / WhatsApp links | `tel:+8801710037613`, `https://wa.me/8801710037613` | Format OK; WhatsApp account NOT verified |
| JSON-LD | LocalBusiness parses as valid JSON (name, phone, address, hours). No `url`, `image`, `geo`, `sameAs` (correct: not verified) | OK |
| SEO metadata | Title, description, og:type/title/description present. **Missing** `og:image`, canonical, `og:locale`, Twitter tags. Title/H1 phrases differ from target keywords | Incomplete |
| Images | 1 embedded WebP, with width/height and Bangla alt. No lazy loading (only one above-fold image, fine now) | OK |
| Responsive CSS | Breakpoints at 900, 860, 820, 560, 480 px | NOT TESTED at 320–1440 px |
| Accessibility | `:focus-visible`, reduced-motion, 4 labels, 5 aria-labels | Partly OK; no screen-reader/keyboard test |
| Dark mode | Token-based; not requested by master plan | NOT TESTED |
| External dependencies | Google Fonts (2 hosts), wa.me, Google Maps links only | OK |

## 4. Colour contrast (calculated, WCAG 2.x)

| Pair | Ratio | Verdict (4.5 for normal text) |
|---|---:|---|
| White on WhatsApp green `#1FA855` (button text, 17 px bold) | 3.09 | **FAIL** |
| White on red `#D7263D` | 4.96 | Pass |
| White on deep green `#0B4F2E` | 9.67 | Pass |
| Secondary text `#4A5F54` on white / soft green | 6.87 / 6.40 | Pass |
| Gold `#F5C518` on hero green (large headline) | 4.04 | Pass for large text only |
| Leaf green icons on mint | 3.13 | Pass for graphics (3:1) |

Fix needed: darken WhatsApp button background (e.g. toward `#0B8F4B`/darker) so white text reaches 4.5:1.

## 5. Business claims needing confirmation

Facts from the poster (confirmed by owner supplying it): name, phone, address, service list, 24/7 label.

Copy I wrote that goes **beyond** the poster, to confirm or remove:

1. "নওগাঁ সদরে সেবা দেওয়া হয়" (service area statement)
2. "Three simple steps, no paperwork to start" (English lead in How it works)
3. "যতদিন প্রয়োজন, ভাড়ায় সিলিন্ডার নিন" (rental duration)
4. "দ্রুত" (fast) in refill card and hero highlights
5. "সপ্তাহের সাত দিন" / 24-hour FAQ answer (matches poster "24/7", but the master plan asks to reconfirm)

Also unverified: WhatsApp active on 01710037613; Google Maps position; the "Trusted Service Provider" label (requires owner approval per master plan, owner approval is implied by sharing the poster, please confirm).

## 6. Assets inventory (what exists vs required)

| Required asset | State |
|---|---|
| Owner/profile photo | Have (supplied). Needs 800×1000 About crop |
| Logo | Placeholder SVG drawn by me; real logo not supplied |
| Hero visual | Missing |
| Cylinder / rental / refill / regulator & mask / delivery / patient-assistance thumbnails | Missing (poster images look AI-generated, so not used as real) |
| Real ambulance photo | Missing |
| Location visual / office photo | Missing |
| Open Graph 1200×630 | Missing |
| Favicon | Simple inline SVG only; no PNG set |

## 7. Implementation priorities

**P0 (trust and safety)**
1. Remove or confirm the unverified copy in section 5.
2. Fix WhatsApp button contrast.
3. Get owner confirmations (section 8).

**P1 (master-plan completeness)**
4. Restructure to the 14-section layout; add Home/About/Contact nav, top emergency bar with WhatsApp and location, trust section, patient-assistance card, ambulance section, 4-step process, About, expanded FAQ, richer footer.
5. Extend booking form with ambulance pickup + destination (shown only when ambulance selected).
6. Apply the master colour system and design tokens; split into `index.html`, `css/style.css`, `js/main.js`, `assets/…` folders.

**P2 (assets and SEO)**
7. Original SVG icon set and illustrative graphics, clearly labelled as illustrations; slots for real photos with manifest.
8. SEO: title/H1 keyword alignment, canonical (after domain), og:image, og:locale.

**P3 (verification)**
9. Test at 320, 360, 375, 390, 414, 768, 1024, 1366, 1440 px; produce PASS/FAIL/NOT TESTED QA report.

## 8. Information still needed from the owner

1. Is WhatsApp active on 01710037613?
2. Is the service truly 24/7 (including ambulance)?
3. Confirm or correct the five copy items in section 5.
4. Which areas besides Naogaon Sadar do you serve? (leave blank if none)
5. Your Google Maps share link for the shop.
6. Real photos: cylinders (each size), regulators, masks, ambulance, shop/location, team. And your real logo.
7. Your name and approved title for the About section. Do you approve "Trusted Service Provider"?
8. Is there any older version of the website I should audit?
9. Payment methods, rental conditions and refill rules for the FAQ, only if you want them shown.

## 9. Limits of this audit

No browser was available, so layout, icons, fonts, links and the form flow were checked in code only, not visually. Nothing here should be read as "tested and working".
