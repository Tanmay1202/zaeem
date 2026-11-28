# Zaeem — Project Brief (single source of truth)

> Save this as `docs/BRIEF.md` in the repo. Every agent prompt starts with "Read docs/BRIEF.md first."
> If something here conflicts with your instinct, this file wins.
> Anything marked **OWNER-CONFIRM** must never be filled with a guess — use a visible placeholder and log it in `docs/owner-questions.md`.

---

## 1. What this is

A pitch-ready website for **Zaeem**, a popular Kerala (Malabar-style) restaurant. It will first be shown to the owners **on a phone**, then launched.

Two audiences:

- **Owners** — want to see *their* food, *their* name, abundance, credibility, and a reason to believe it brings orders.
- **Customers** (largely Malayali) — want to see the food, know what to order, and order fast on WhatsApp.

## 2. The design problem in one line

**Editorial structure, abundant content.** Whitespace frames the food; it never replaces it.

**The owner test:** on a 390px-wide phone, no scroll position may show only text and empty space. Every screen-height contains at least one of: food imagery, an action, or proof (rating, reviews, location).

## 3. Design direction — "Malabar Editorial"

**Mood:** warm, appetising, confident. An editorial food magazine crossed with a Malabar eatery. Not Western fine dining. Not a Kerala-tourism brochure.

**Avoid clichés:** Kathakali faces, houseboats, temple motifs, coconut-tree silhouettes, "God's Own Country". The menu is Malabar / Arab-influenced (al-faham, shawarma, ghee rice, biriyani), so visual cues come from *that* world: clay chatti, banana leaf, charcoal and smoke, steel and brass serveware, handwritten hotel bill pads, subtle geometric lattice patterns.

**LOCKED DIRECTION — "Mallu-Arab Editorial" (mockup C as base + mockup B's grill chapter):**

- Base: C's light rice background, banana-leaf green as the secondary colour, brass/gold numerals.
- **Mallu-Arab cues, used with restraint:**
  - Jaali / lattice pattern — thin divider bands and faint section backgrounds only (≤ 8% opacity), never behind text you need to read.
  - **Arched image masks** (the Arab/Mappila arch) on dish photos in The Nine — rounded-arch top, square bottom. This is the single strongest Mallu-Arab signal; use it consistently.
  - Banana leaf, brass, clay chatti, steel tumblers as photo props.
- Drop from C: the heavy double-line corner brackets around the hero and images — they read as wedding-card kitsch. Keep one thin brass rule at most.
- Take from B: **one** full-bleed dark charcoal chapter for Al-Faham (charcoal, embers, smoke). The rest of the page stays light. This contrast is the page's rhythm.
- Take from A: the dish chapter layout — big numeral, name, description, variant pills (Quarter / Half / Full), full-width "Add to bill".
- Hero image: a Zaeem dish (biriyani or chatti choru), **not** a sadya/thali spread — Zaeem doesn't serve sadya and the photo must not promise it.

**Palette (starting tokens — refine in Phase 1):**

| Token | Value | Use |
|---|---|---|
| `--rice` | `#F6F1E7` | base background |
| `--ink` | `#1C1A17` | text |
| `--chilli` | `#B23A1F` | primary CTA, accents |
| `--turmeric` | `#D9A21B` | small highlights only |
| `--leaf` | `#2F5D3A` | secondary accent |
| `--charcoal` | `#14110E` | dark "grill" sections for rhythm |

**Type:**

- Display: one high-contrast serif with character (try Fraunces or Instrument Serif — choose in Phase 1).
- UI / body: one clean sans (Inter or Manrope).
- Malayalam: **Manjari** (primary), **Noto Serif Malayalam** (editorial alternative), **Chilanka** (handwritten — only on the bill/cart and small notes).

**Signature ideas (these are the soul of the site — build them):**

1. **"The Nine."** The menu is nine dishes. Present it as a curated, numbered collection (01–09), each dish with its own editorial moment. A short menu becomes a statement of confidence, not a weakness. *(Taken from klimtwine.com's numbered product chapters.)*
2. **Hotel-bill cart.** The cart drawer looks like a Kerala hotel bill / order slip: perforated edge, handwritten-style line items, Parcel / Dine-in / Delivery toggle, estimated total, then "Send order on WhatsApp". *(Taken from alt-portfolio's receipt / "Table: 4 · Dine In" language.)*
3. **Bilingual dish names + bilingual signatures.** Every dish name is a two-line lockup: English name (display serif) on top, Malayalam name directly below (Manjari, ~0.55× the English size, `--leaf` colour). This applies in The Nine, the menu page, dish cards and the bill. Beyond dish names, Malayalam appears only in: the logo lockup, one hero line, and the Story eyebrow. It's systematic, not sprinkled — that's what makes it read as identity rather than decoration.
4. **Abundance moment.** One dense, full-bleed collage or slow marquee of all dishes on the home page. This is the direct answer to an owner saying "there's nothing in it".

**Motion:** subtle. Staggered reveals, image parallax ≤ 8%, gentle hover lift on dish cards. No scroll-jacking, no smooth-scroll libraries that fight mobile, no loader screen longer than 1s. Respect `prefers-reduced-motion`.

## 4. References — what to take, what to leave

Screenshots live in `references/` (Dribbble often blocks automated browsing; use the screenshots if the pages don't load).

- **klimtwine.com** — take: numbered product chapters (01/02/03), the product as the hero object, large editorial type, calm palette, one clear buy CTA.
- **alt-portfolio.framer.website** — take: receipt / order-ticket UI, handwritten side-notes, personality in microcopy.
- **Dribbble 15856926 (Foody), 27458508, 22007304** — agent: open or read the screenshots and list three concrete takeaways per shot in `docs/design-direction.md`.

**Leave:** anything that hides food behind typography, long loaders, horizontal-scroll sections on mobile, tiny grey text, stock-looking food.

## 5. Site map

**Home (one long page):**

1. **Header** — logo lockup (English + Malayalam), nav (Menu · Story · Visit), bill button with item count, "Order on WhatsApp".
2. **Hero** — real signature-dish photo, English headline + Malayalam tagline, two CTAs (View the menu / Order on WhatsApp), proof chip (Google rating · review count — real data only).
3. **The Nine** — numbered dish chapters. Each: photo, name, Malayalam name where natural, 15–30 word description, price / variants, `Add to bill` with − / + stepper, `Order this on WhatsApp`.
4. **Abundance strip** — full-bleed collage or marquee.
5. **Story** — short owner story, kitchen / team photos.
6. **Proof** — real Google reviews (verbatim, attributed, only with owner's OK), Instagram link or grid.
7. **Visit** — address, map embed, hours, tap-to-call, directions.
8. **Footer.**

**Routes:** `/`, `/menu` (full menu with category filter), `/about`, 404.

**Mobile:** sticky bottom bar with "View bill (n)" once the cart has items.

## 6. Menu data

One typed source: `src/data/menu.ts`. All UI reads from it.

```ts
type Dish = {
  id: string; slug: string;
  name: string;
  nameMl?: string;            // OWNER-CONFIRM
  category: 'rice' | 'grill' | 'breads-curries' | 'meals' | 'rolls';
  description: string;
  tags: ('signature' | 'spicy' | 'bestseller')[];
  variants: { label: string; price: number | null }[];  // e.g. Quarter / Half / Full
  image: { src: string; alt: string; source: 'zaeem' | 'ai-demo' | 'licensed' };
  status: 'verified' | 'needs-owner-confirmation';
};
```

**What's known (research done before this brief):**

- **Chatti Choru** — clay-pot rice meal: rice served in a chatti with several accompaniments (chatti = pot, choru = rice). Zaeem's exact components: **OWNER-CONFIRM**. Spelling (written as "Chatti Choram" in the brief from Tan): **OWNER-CONFIRM**.
- **Pallikettu** — *not* identifiable as a standard dish in research. **Do not guess.** Placeholder description, `needs-owner-confirmation`.
- **Appam Kolichedi** — *not* identifiable. **Do not guess.** Same treatment.
- **Al-Faham Chicken** — Arabian-style spiced chicken grilled over charcoal, widely popular in Kerala. Portions (quarter / half / full) and sides: **OWNER-CONFIRM**.
- **Kerala Biriyani (Chicken / Mutton)** — Malabar-style biriyani commonly uses short-grain aromatic rice rather than long basmati. Confirm what Zaeem uses before mentioning rice type.
- **Ghee Rice Chicken, Chicken Curry Parotta, Shawarma** — write from general knowledge; no invented specifics.

**Prices:** for the demo, take them from Zaeem's public Swiggy / Zomato listing if one exists and mark `needs-owner-confirmation`. Otherwise `null`, and the UI shows "Price on WhatsApp".

**Copy rules:** 15–30 words per description. Sensory and specific (texture, smoke, heat, what it's eaten with). Banned: "mouth-watering", "delectable", "burst of flavours", "authentic taste of Kerala", "secret recipe". Never invent ingredients, origin stories, founding years, awards, or reviews.

## 7. Imagery

**Priority:**

1. **Zaeem's real photos** — a shoot, or their own Instagram / Google listing photos (with owner permission).
2. **AI demo images** (Nano Banana) — allowed for the pitch build. Where possible, pass Zaeem's own photos as reference images so the generated dish actually resembles theirs. Mark `source: 'ai-demo'`. Replace before launch unless the owner explicitly approves them.
3. **Licensed stock** — atmosphere only (textures, spices, banana leaf, charcoal). Never as a specific Zaeem dish.

**One art direction for all dishes (consistency beats individual brilliance):**

- Warm, directional soft light from the left; gentle shadows; steam visible on hot dishes.
- Surfaces: dark wood or rough stone for grill / rice dishes; off-white linen for breads.
- Vessels: banana leaf, clay chatti, steel thali / plates, brass where it fits.
- Angles: overhead for spreads (chatti choru, biriyani); 45° for single dishes (al-faham, parotta); side-on for shawarma.
- No text, no logos, no hands, no cutlery clutter, no garnish that isn't on the real dish.

**AI prompt template:**

```
Professional food photograph of [DISH — precise, physical description],
served on/in [VESSEL] on [SURFACE], [ANGLE], soft directional window light
from the left, warm natural colour grade, shallow depth of field,
[steam rising], garnish: [ONLY real garnish], props: [max 2, e.g. small
steel bowl of raita, folded banana leaf], negative space on the [side]
for text overlay, photorealistic, no text, no logos, no hands, 4:5 ratio.
```

Reject and regenerate any image with: plastic-looking sheen, impossible food geometry, wrong rice type, garbled text, duplicated garnish patterns.

**Technical:**

- Locked aspect ratios: cards 4:5; dish chapters 3:2 desktop / 4:5 mobile; hero 16:9 desktop / 4:5 mobile.
- AVIF + WebP with `srcset`/`sizes`; explicit width/height; lazy-load below the fold; hero `fetchpriority="high"`; hero ≤ 250 KB on mobile.
- A dev-only page `/dev/contact-sheet` shows all dish images side by side for a consistency check.
- Log every image in `docs/asset-sources.md`: file, source type, original URL or generation prompt, permission status.

## 8. Malayalam

- Any Malayalam produced by an AI model is a **draft** until a native speaker (ideally the owner) approves it. Store all Malayalam strings in `src/data/strings-ml.ts` with a `status` field.
- How "Zaeem" is written in Malayalam script: copy it exactly from the restaurant's signboard / menu — **OWNER-CONFIRM**. Do not transliterate it yourself.
- Draft tagline / label candidates (verify before use):
  - **വയറും മനസ്സും നിറയും** — *vayarum manassum nirayum* — "Your stomach and your heart, both full." (hero tagline candidate)
  - **ചൂടോടെ** — *choodode* — "Piping hot." (small badge on grill / fresh items)
  - **നമ്മുടെ കഥ** — *nammude katha* — "Our story." (Story section eyebrow)
- **Dish names in Malayalam (drafts — owner must confirm the spelling his staff and boards actually use):**

  | English | Malayalam (draft) | Note |
  |---|---|---|
  | Al-Faham Chicken | അൽഫാം ചിക്കൻ | Kerala boards often write അൽഫാം; confirm |
  | Chicken Curry Parotta | ചിക്കൻ കറി & പൊറോട്ട | |
  | Ghee Rice Chicken | നെയ്ച്ചോറ് & ചിക്കൻ | "neychoru" is what Malayalis actually call ghee rice |
  | Chatti Choru | ചട്ടിച്ചോറ് | |
  | Kerala Biriyani — Chicken | കോഴി ബിരിയാണി | |
  | Kerala Biriyani — Mutton | മട്ടൻ ബിരിയാണി | |
  | Shawarma | ഷവർമ | |
  | Pallikettu | OWNER-CONFIRM | |
  | Appam Kolichedi | OWNER-CONFIRM | |

- **Mockup images cannot show Malayalam reliably** — image models garble Indic script. Never judge or ship Malayalam from a generated image. Malayalam is only ever live HTML text in Manjari, and is reviewed on the `/dev/type` specimen page.
- **Optional, owner-confirm only:** a trilingual logo lockup (English · Malayalam · Arabic زعيم), echoing Malabar restaurant signboards. Only if the owner already uses Arabic on his board.
- Typography rules: never apply `letter-spacing`, `text-transform`, or synthetic bold/italic to Malayalam. Body line-height ≥ 1.6. Mark spans with `lang="ml"`. Preload a subset Manjari woff2; `font-display: swap` with a size-adjusted fallback. Screenshot every Malayalam string at 3 sizes and check that conjuncts and chillu letters render correctly.
- English stays primary. The site must be fully usable without reading Malayalam.

## 9. Ordering (WhatsApp)

- Number: **OWNER-CONFIRM**, in `src/config.ts` as `WHATSAPP_NUMBER` (international format, no `+`, e.g. `91XXXXXXXXXX`).
- Link: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
- Cart state: Zustand with `persist` to localStorage (wrapped in try/catch). Add, increment, decrement, auto-remove at 0. Variant-aware: "Al-Faham (Half)" and "Al-Faham (Full)" are separate lines.
- **From a dish:** primary "Order this on WhatsApp" opens WhatsApp with that dish pre-filled; secondary "Add to bill" adds it to the cart.

  ```
  Hi Zaeem! I'd like to order:
  • Al-Faham Chicken (Half) × 1

  Name:
  Parcel / Dine-in / Delivery:
  ```

- **From the bill (cart drawer):** fields — name (required), Parcel / Dine-in / Delivery toggle, address (only when Delivery), notes. Message:

  ```
  Hi Zaeem! New order:
  • Kerala Biriyani – Chicken × 2 — ₹___
  • Al-Faham Chicken (Half) × 1 — ₹___
  Estimated total: ₹___
  Name: ___
  Type: Parcel
  Notes: ___
  ```

  UI states clearly: "Prices are estimates — Zaeem confirms on WhatsApp."
- After sending: keep the bill (customer may come back); offer "Clear bill".
- Test: Android Chrome, iOS Safari, desktop (opens WhatsApp Web), a 10-line order, special characters (₹, ×, Malayalam) survive encoding.

## 10. Tech

- Vite + React + TypeScript + Tailwind, react-router, Motion (framer-motion), Zustand. Deploy on Vercel.
- **SEO / sharing:** per-route title + meta description; designed **OG image 1200×630** — this is the card that appears when the link is shared on WhatsApp, i.e. the owner's literal first impression; JSON-LD `Restaurant` + `Menu` + `openingHoursSpecification`; sitemap.xml; favicon set.
- **Performance:** Lighthouse mobile ≥ 90 performance, ≥ 95 accessibility. LCP < 2.5s on throttled 4G.
- **Accessibility:** AA contrast (check chilli-on-rice and text over photos), visible focus states, tap targets ≥ 44px, alt text that describes the actual dish, cart fully keyboard-operable.

## 11. Never

Fabricate reviews, ratings, review counts, order counts, awards, founding years, locations ("Kozhikode Kitchen"), prices, or ingredients. Rename dishes ("Malabar Dum Biriyani" is not on the menu — use the owner's names). Show off-menu food (chai, fish fry, sadya) anywhere, including the abundance strip. Add CTAs outside the brief ("Book a Table"). Show AI-generated people. Use competitors' photos. Hotlink images. Present AI images as real photos at launch. Put Malayalam everywhere. Use emoji as UI icons.

## 12. Owner questions — keep `docs/owner-questions.md` current

1. What exactly are **Pallikettu** and **Appam Kolichedi**? (components, how they're served)
2. Correct spelling: Chatti Choru / Choram? What comes in it?
3. Prices and portion options for every dish (Al-Faham quarter/half/full? Biriyani sizes?).
4. WhatsApp number for orders. Parcel / dine-in / delivery — which do they take? Delivery radius?
5. Address, hours, phone, Google Maps link.
6. The story: who started it, when, why. Any photos of the kitchen / team.
7. Permission to use their Instagram / Google photos, or a time for a photo shoot.
8. How "Zaeem" is written in Malayalam on their board. Pick a tagline from the drafts.
9. Google rating / review count, and which reviews they're happy to feature.