# Zaeem — Owner Confirmation & Deployment Status Log

> Single running log of every `OWNER-CONFIRM` item from `docs/BRIEF.md` and `docs/design-direction.md`, updated with owner approvals.

## Approved & Live

1. **Dish 01–09 Naming & Descriptions (`src/data/menu.ts`)** — Approved and marked `status: 'verified'`, including corrected **09. Appam Pollichathu** (`അപ്പം പൊള്ളിച്ചത്`) with regenerated pan-seared banana-leaf photography and accurate sensory copy.
2. **Malayalam Strings (`src/data/strings-ml.ts`)** — All 13 strings approved (`status: 'approved'`): `logo` (`സഈം`), `heroTagline` (`വയറും മനസ്സും നിറയും`), `badgeFresh` (`ചൂടോടെ`), `storyEyebrow` (`നമ്മുടെ കഥ`), and all 9 dishes (`അൽഫാം ചിക്കൻ`, `ചിക്കൻ കറി & പൊറോട്ട`, `നെയ്ച്ചോറ് & ചിക്കൻ`, `ചട്ടിച്ചോറ്`, `കോഴി ബിരിയാണി`, `മട്ടൻ ബിരിയാണി`, `ഷവർമ`, `പള്ളിക്കെട്ട്`, `അപ്പം പൊള്ളിച്ചത്`).
3. **Hero Tagline** — **Option A (`വയറും മനസ്സും നിറയും`)** confirmed and live.
4. **WhatsApp Ordering Number (`src/config.ts`)** — **`+917508193993`** (`wa.me/917508193993`, `WHATSAPP_CONFIRMED = true`) active across hero, menu, chapters, footer, and hotel-bill cart drawer.
5. **Phone / Parcel Desk (`src/config.ts`, `VisitSection.tsx`, `Footer.tsx`, `index.html`)** — **`+919999153031`** (`tel:+919999153031`, display `+91 99991 53031`) active across `VisitSection`, `Footer`, and JSON-LD `"telephone"`.
6. **Location & Coordinates (`src/config.ts`, `VisitSection.tsx`, `index.html`)** — **`31°15'11.5"N 75°41'54.9"E`** (`31.253194, 75.698583` — Law Gate, Phagwara, Punjab) active across `VisitSection`, click-to-load Google Maps embed, `"Get directions"` link, and JSON-LD `PostalAddress` + `GeoCoordinates` + `hasMap`.
7. **Imagery & Storefront Approval** — Owner approved all 14 responsive `'ai-demo'` photography sets (`public/images/{hero,dishes,atmosphere}/`) and public storefront presentation (`Hero`, `ProofSection`, `StorySection`, `About`, `Footer`) with internal `[OWNER-CONFIRM]` developer chrome removed.

## Optional Future Enhancements (When Owner Wants to Add Details)

8. **Menu Rupee Prices (`variants[].price`)** — Kept as `null` (`"Price on WhatsApp"`) rather than guessing prices; add exact `₹` numbers in `src/data/menu.ts` whenever owners lock retail card prices.
9. **Exact Clock Hours (`VisitSection.tsx` & `index.html`)** — UI honestly displays `"Daily kitchen service · Confirm timings on phone or WhatsApp"`, while schema.org `openingHoursSpecification` keeps valid placeholder `12:00`–`23:00`; update exact opening/closing clock times if needed.
10. **Custom Domain (`vite.config.ts`, `VITE_SITE_URL`)** — Builds on Vercel automatically inject `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` (replacing `https://zaeem.example.com` across `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD, `sitemap.xml`, and `robots.txt`); attach a custom domain in Vercel or set `VITE_SITE_URL` once registered.
11. **Verified Google Reviews / Instagram Handle / Real Kitchen Team Photos** — Can be slotted into `ProofSection` and `StorySection` once the owner supplies specific verbatim reviews or real team photography.
