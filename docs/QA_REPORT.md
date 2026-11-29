# QA report: 2026-11-29

Environment: headless Chromium 157 (Playwright), opened from local files, sandbox with **no internet**. Not a real phone.

## PASS (tested)
| Check | Result |
|---|---|
| No horizontal overflow at 320, 360, 375, 390, 414, 768, 1024, 1101, 1366, 1440 px | PASS (0 px at every width) |
| Header stays one line at all widths (69 px) after fix; burger shows <= 1100 px | PASS |
| Local files referenced by index.html all exist (20 refs); no missing anchors | PASS |
| All `<img>` have alt; one H1; JSON-LD parses as valid JSON | PASS |
| Portrait loads (800 px natural width) after lazy-load scroll | PASS |
| Form: empty submit shows name and phone errors; invalid phone rejected; no WhatsApp opened on invalid | PASS |
| Form: valid submit builds `https://wa.me/8801710037613?text=...`; Bangla message decodes correctly, incl. ambulance pickup + destination | PASS |
| Ambulance fields hidden by default, shown when "অ্যাম্বুলেন্স সার্ভিস" selected; service-card links preselect the service | PASS |
| Mobile menu opens/closes, `aria-expanded` updates, closes after link click | PASS |
| FAQ opens one item at a time | PASS |
| Reviews section hidden | PASS |
| JavaScript console errors | PASS: none from our code. Only error: Google Fonts request failed because the sandbox is offline |
| Colour contrast (calculated): white on deep green 8.21, white on red 4.80, mute text 5.22 (white) / 4.81 (pale), red text on white 4.80; one failing pair (green #0B8F4B subtitle text, 4.16) was changed to deep green | PASS after fix |

Visual review done on screenshots: 390 px full page, 320 px header, 1024 px header + About, 1440 px first screen.

## FAIL / fixed during testing
- Header brand text wrapped to 3 lines at 390 px and was overlapped at 320 px: fixed (nowrap, smaller buttons, header WhatsApp hidden <= 360 px; floating button still available).
- Menu and call button text wrapped at 1024 px: fixed (burger menu up to 1100 px, nowrap).

## NOT TESTED
- Real phones/tablets, Safari, Firefox, Edge
- Hind Siliguri and Inter fonts (offline; system fallback was used in screenshots)
- Actual WhatsApp opening, whether 8801710037613 has WhatsApp, `tel:` dialling
- Google Maps link position accuracy
- Keyboard walk-through beyond first Tab, screen reader, zoom 200%
- Lighthouse speed score, Google Rich Results validator
- Visual review of 360, 375, 414, 768 and 1366 px (overflow checked only)
- Reduced-motion behaviour (CSS present, not run)
