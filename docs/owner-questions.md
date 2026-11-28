# Zaeem — Owner Confirmation Questions

> Single running log of every `OWNER-CONFIRM` item from `docs/BRIEF.md` and `docs/design-direction.md`.
> Never fill any item below with a guess.

1. **Pallikettu** — Confirm dish details, price/portions (`variants`), and Malayalam spelling (`text` in `src/data/strings-ml.ts`). Image currently uses `'ai-demo'` steamed banana-leaf chicken parcel visual.
2. **Appam Kolichedi** — Confirm dish details, price/portions (`variants`), and Malayalam spelling (`text` in `src/data/strings-ml.ts`). Image currently uses `'ai-demo'` appam & chicken curry visual.
3. **Chatti Choru / Chatti Choram** — Confirm exact English spelling (`Chatti Choru` vs `Chatti Choram`) and exact accompaniments served in Zaeem's pot.
4. **Malayalam spellings (`src/data/strings-ml.ts`)** — Approved (`status: 'approved'`) for `heroTagline` (`വയറും മനസ്സും നിറയും`), `badgeFresh` (`ചൂടോടെ`), `storyEyebrow` (`നമ്മുടെ കഥ`), and the 7 core dishes (`അൽഫാം ചിക്കൻ`, `ചിക്കൻ കറി & പൊറോട്ട`, `നെയ്ച്ചോറ് & ചിക്കൻ`, `ചട്ടിച്ചോറ്`, `കോഴി ബിരിയാണി`, `മട്ടൻ ബിരിയാണി`, `ഷവർമ`). Still pending: Malayalam script for `Zaeem` logo, `Pallikettu`, and `Appam Kolichedi`.
5. **Logo Malayalam & Arabic script** — Exact Malayalam spelling of "Zaeem" from their signboard/menu, and whether Arabic (`زعيم`) appears on their board for an optional trilingual lockup.
6. **Prices & portions** — Confirm exact prices (`₹`) and portion options (`Quarter / Half / Full`, etc.) for all 9 dishes.
7. **Malayalam hero tagline** — Confirmed **Option A (`വയറും മനസ്സും നിറയും`)** in `src/data/strings-ml.ts`; final sign-off with owner/native reader alongside signboard review.
8. **WhatsApp ordering details** — Dedicated `WHATSAPP_NUMBER`, accepted order types (`Parcel / Dine-in / Delivery`), and delivery radius if delivery is supported.
9. **Location & contact** — Street address, opening hours, phone number, Google Maps link.
10. **Story & photography** — Who started Zaeem, when, why; real kitchen/team photos; permission to use existing Instagram/Google photos or schedule a shoot.
11. **Proof** — Real Google rating, real review count, and specific customer reviews the owners approve featuring verbatim.
12. **Biriyani rice type** — Confirm whether Zaeem uses short-grain rice (e.g. kaima/jeerakasala) or basmati before mentioning rice variety in copy.


---

### Added in Phase 6 Strict QA Audit (Placeholder / Schema / Meta Items to Confirm)

13. **Live Domain URL (`https://zaeem.example.com`)**: Used as placeholder in `index.html` (`<link rel="canonical">`, `og:url`, JSON-LD `url` & `image`), `public/robots.txt` (`Sitemap:`), and `public/sitemap.xml` (`<loc>`). Replace with Zaeem's real production domain before launch.
14. **JSON-LD Opening Hours (`openingHoursSpecification`)**: `index.html` schema.org `Restaurant` currently sets placeholder `opens: "12:00"`, `closes: "23:00"` (`Monday`–`Sunday`) with note `"OWNER-CONFIRM exact service hours"` so structured data validates syntactically. Replace with Zaeem's real opening hours and closed days (if any).
15. **JSON-LD Contact & Location Fields (`index.html`)**: `telephone`, `priceRange`, `address.streetAddress`, and `address.addressLocality` are currently set to `"OWNER-CONFIRM"` inside the `Restaurant` JSON-LD script.
16. **WhatsApp Receiving Number (`src/config.ts`)**: Currently configured with placeholder `91XXXXXXXXXX` (`WHATSAPP_CONFIRMED = false`) for testing the encoded `wa.me` flow; replace with Zaeem's active WhatsApp ordering number before launch.
17. **Designed OG Card (`public/og-image.png`)**: Currently uses Zaeem editorial typography and palette (`1200×630`) without dish photography because hero/dish photos are blocked (`HTTP 429` + missing `references/zaeem-photos/`). Optionally layer Zaeem's hero dish photo once delivered.
18. **Remaining `null` Malayalam Strings (`src/data/strings-ml.ts`)**: `heroTagline`, `badgeFresh`, `storyEyebrow`, and all 7 core dish spellings are marked `'approved'`; `logo` Malayalam signboard script plus Malayalam spellings for `Pallikettu` and `Appam Kolichedi` remain `null` (`OWNER-CONFIRM`).
19. **Active `'ai-demo'` Photography & Story Kitchen Slot**: All 9 dishes (`01`–`09`), `hero-signature`, and the `4` atmosphere tiles now render exported `'ai-demo'` responsive AVIF/WebP imagery (replace with Zaeem's real kitchen photos or confirm demo approval before public launch); the **Story Kitchen / Team photograph** (real photos only, never AI people) still renders a placeholder awaiting owner photos.
