# Zaeem — Design Direction (Phase 1) · LOCKED

> **Locked Direction:** **"Mallu-Arab Editorial"** — Mockup C as base + Mockup B's charcoal Al-Faham chapter + Mockup A's dish chapter layout.
> Updated strictly against `docs/BRIEF.md` (Sections 3, 8, and 11).

---

## 1. Reference Takeaways & Exclusions

### 1a. klimtwine.com — Numbered Product Chapters
- **Take 1 — Sequential numbering creates curation:** Labelling the nine dishes `01`–`09` makes a concise menu read as deliberate craft.
- **Take 2 — Backdrop shift for rhythm:** Distinct section colour marks a narrative transition. Applied once: `--charcoal` for Al-Faham while the rest of the page stays `--rice`.
- **Take 3 — One primary action rhythm per chapter:** Keep actions uncluttered (`Order this on WhatsApp` + `Add to bill`).
- **Avoid:** Art Nouveau curves and European gold filigree — replaced by the Arab/Mappila arch mask and geometric jaali divider bands.

### 1b. alt-portfolio.framer.website — Receipt / Ticket UI
- **Take 1 — Receipt metaphor is instantly readable:** Perforated top edge, dashed dividers, tabular right-aligned prices, and a clean subtotal line.
- **Take 2 — Microcopy personality:** Header note `"Your Zaeem bill · ചൂടോടെ"` (handwritten Chilanka badge).
- **Take 3 — Minimal chrome:** Typography carries the bill drawer without heavy boxes.
- **Avoid:** Tiny 10px monospace or faint grey text; all bill rows meet WCAG AA contrast and 44px touch targets.

### 1c. Dribbble — "Foody" (Screenshot 144846)
- **Take 1 — Split hero on desktop:** Headline + Malayalam tagline + CTAs + proof left, single hero dish right.
- **Take 2 — Proof right in the first screen:** Real Google rating + review count directly beneath the hero CTAs (placeholder until owner confirms).
- **Take 3 — Compact dish cards for dense scanning:** Adapted for the abundance strip without Western drop-shadows or floating garnish.
- **Avoid:** Pinkish backgrounds, floating basil leaves, off-menu dishes, and any `"Book a Table"` CTA.

### 1d. Dribbble — "NexUX / Uber Eats Dark" (Screenshots 144814–144829)
- **Take 1 — Dark charcoal framing:** Makes grilled meat, embers, and rising smoke pop. Used exclusively for the Al-Faham chapter.
- **Take 2 — Scale contrast:** Oversized serif headline paired with one restrained accent.
- **Take 3 — Layered variety cues:** Small thumbnails or structured chapter links hinting at the rest of The Nine.
- **Avoid:** Fast-food 3D floating ingredients and dark-everywhere styling that hides rice and curry dishes.

### 1e. Phase-1 Mockup Audit — Deleted per Section 11
Everything generated in the Phase-1 exploration mockups (`references/mockup-A/B/C`) that violates `docs/BRIEF.md` Section 11 is explicitly purged from the product design:
- **Invented stats & counts:** Deleted fake Google rating counts, fabricated nightly order numbers, and unverified star scores.
- **Invented locations:** Deleted fabricated kitchen/city names and labels.
- **Renamed dishes:** Deleted unofficial variants/rebrandings; only the owner's nine dish names from Section 6/8 are permitted.
- **Invented ingredients & prices:** Deleted unverified spice/garnish lists and invented rupee prices (`null` → `"Price on WhatsApp"` until confirmed).
- **Off-menu food:** Deleted sadya/thali spreads, fried fish, chai, and Western pasta from hero, chapters, and abundance strip.
- **Unbriefed CTAs & AI people:** Deleted `"Book a Table"` and AI-generated human portraits/chefs.
- **Over-ornamentation from Mockup C:** Deleted heavy double-line corner brackets around hero/dish frames (replaced by at most one thin brass rule + arched photo mask).

---

## 2. Colour Tokens (Refined & WCAG-Verified)

| Token | Value | Role & Verified Contrast |
|---|---|---|
| `--rice` | `#F6F1E7` | Primary light background (brief token retained; warm paper tone). |
| `--ink` | `#1C1A17` | Primary body & heading text on `--rice` (**15.42:1**). |
| `--chilli` | `#B23A1F` | Primary CTA background (`#FFFFFF` text on `--chilli` = **5.97:1**) and active text/links on `--rice` (**5.30:1**, passes AA). |
| `--turmeric` | `#D9A21B` | Small non-text highlights only (**2.04:1** on `--rice`; never used for text). |
| `--leaf` | `#2F5D3A` | Secondary accent, Malayalam dish names, and tags on `--rice` (**6.72:1**, passes AA). |
| `--charcoal` | `#14110E` | Background for the **single** dark Al-Faham grill chapter. |
| `--smoke` | `#3A3530` | Subtle dark surface / hover state and caption text on `--rice` (**10.6:1+**). |
| `--brass` | `#C9A84C` | Thin decorative borders, jaali dividers (≤ 8% opacity), and large numerals on `--charcoal` (**8.23:1**). |
| `--brass-numeral` | `#9C781C` | Large chapter numerals (`01`–`09`, ≥ 32px) on `--rice` (**3.65:1**, passes AA large text). |
| `--brass-text` | `#826212` | Small uppercase eyebrows/labels on `--rice` (**5.04:1**, passes AA normal text). |
| `--leaf-on-dark` | `#7DB88A` | Lightened banana-leaf green for Malayalam dish names on `--charcoal` (**8.15:1**). |
| `--chilli-on-dark` | `#E87A5D` | Lightened chilli for placeholders/links on `--charcoal` (**6.61:1**). |

---

## 3. Typography & Bilingual Roles

### Font Roles
- **Display Serif:** `Instrument Serif` (400) — high vertical contrast, crisp magazine authority, lighter asset footprint than multi-axis variable alternatives.
- **UI / Body Sans:** `Manrope` (400, 500, 600, 700) — clean geometric legibility with `tabular-nums` for bill and price columns.
- **Malayalam Primary:** `Manjari` (400, 700) — preloaded Malayalam subset `.woff2`, `font-display: swap`, paired with a `size-adjust` fallback (`Manjari Fallback`).
- **Malayalam Editorial Alt:** `Noto Serif Malayalam` (400) — reserved for long-form editorial notes if needed.
- **Malayalam Handwritten:** `Chilanka` (400) — **only** inside the hotel-bill cart header and small handwritten notes.

### Type Scale (Mobile 390px → Desktop 1440px)

| Role | Mobile (390px) | Desktop (1440px) | Font & Usage |
|---|---|---|---|
| `--display-1` | `40px` / `1.1` | `72px` / `1.05` | Instrument Serif — Hero headline |
| `--display-2` | `32px` / `1.15` | `56px` / `1.1` | Instrument Serif — Section titles |
| `--heading-1` | `24px` / `1.2` | `36px` / `1.15` | Instrument Serif — Dish names (English) |
| `--ml-dish` | `13px` / `1.65` | `20px` / `1.6` | Manjari 400 (`~0.55×` English dish size, `--leaf`) |
| `--heading-2` | `20px` / `1.3` | `28px` / `1.25` | Instrument Serif / Manrope — Subheadings |
| `--body` | `16px` / `1.6` | `18px` / `1.55` | Manrope 400 — Dish descriptions, story |
| `--body-small` | `14px` / `1.5` | `15px` / `1.5` | Manrope 400/500 — Variants, bill line items |
| `--label` | `12px` / `1.4` | `13px` / `1.4` | Manrope 700 — Uppercase eyebrows |
| `--price` | `18px` / `1.3` | `22px` / `1.3` | Manrope 600 — Tabular numerals |
| `--ml-display` | `28px` / `1.6` | `44px` / `1.6` | Manjari 700 — Single Malayalam hero tagline |
| `--ml-body` | `16px` / `1.7` | `18px` / `1.65` | Manjari 400 — Story eyebrow, bill badge |

**Malayalam rules:** Zero `letter-spacing`, zero `text-transform`, zero synthetic bold/italic, `line-height >= 1.6`, explicit `lang="ml"` on every Malayalam span.

---

## 4. Home Page Layout — Mobile First (390px) & Owner Test

> **Owner test rule:** At 390px wide, no screen-height (~700px) shows only text and empty space. Every viewport shows food imagery, an action, or proof.
> **Surface rule:** `--rice` throughout, except **one** full-bleed `--charcoal` chapter for Al-Faham.

1. **Header + Hero (0–700px):**
   - Sticky 56px header: `"Zaeem"` + `[OWNER-CONFIRM]` Malayalam signboard placeholder, nav trigger, bill button with count, `"Order on WhatsApp"`.
   - Hero dish photograph (`4:5` mobile / `16:9` desktop): real Zaeem Biriyani or Chatti Choru photo (never sadya/thali).
   - Headline (`--display-1`), single Malayalam hero line (`വയറും മനസ്സും നിറയും` — Option A), two CTAs (`View the menu`, `Order on WhatsApp`), and `[Google rating · review count — OWNER-CONFIRM]` proof chip.
   - **Owner test:** Food + two CTAs + proof placeholder.

2. **The Nine — Intro + Dish 01 (700–1400px):**
   - Eyebrow `"THE NINE"` (`--brass-text`), concise intro, immediately into **01** so food enters the second viewport without a text-only gap.
   - Dish 01: large numeral (`01`), **arched image mask** (`4:5` mobile / `3:2` desktop), two-line bilingual dish lockup, 15–30 word sensory description (no invented ingredients), variant pills (`Price on WhatsApp` until confirmed), `"Order this on WhatsApp"` + `"Add to bill"`, followed by a **jaali divider band** (`<= 8%` opacity).
   - **Owner test:** Food + ordering actions.

3. **Dishes 02–09 + Single Charcoal Grill Chapter (1400–6500px):**
   - Light `--rice` chapters (`Chatti Choru`, `Kerala Biriyani — Chicken`, `Kerala Biriyani — Mutton`, `Ghee Rice Chicken`, `Chicken Curry Parotta`, `Shawarma`, `Pallikettu`, `Appam Kolichedi`).
   - **Al-Faham Chicken (`അൽഫാം ചിക്കൻ`)** transitions full-bleed to `--charcoal` (`#14110E`) with `--rice` headline, `--leaf-on-dark` Malayalam subtitle, `--brass` numeral, and arched charcoal-grill photography. Returns to `--rice` immediately afterward.
   - **Owner test:** Every viewport contains arched food imagery and ordering actions.

4. **Abundance Strip (Light `--rice` with subtle warm border / thin `--brass` rule):**
   - Edge-to-edge slow two-row marquee containing **only the nine actual dishes** (no off-menu items). Clicking any tile jumps to that dish's chapter.
   - **Owner test:** Dense multi-dish visual proof without repeating the dark charcoal section.

5. **Story (`OUR STORY · നമ്മുടെ കഥ`):**
   - Owner-confirmed story copy + real kitchen/team photo placeholder (never AI people).

6. **Proof:**
   - Real Google rating + verbatim owner-approved reviews + Instagram link (all visible `OWNER-CONFIRM` placeholders until confirmed).

7. **Visit & Footer:**
   - Address, hours, tap-to-call, map embed, directions, WhatsApp CTA, and footer lockup on `--rice`.

---

## 5. Signature Components

1. **The Nine & Arched Mask:** Every dish photo in The Nine uses a rounded-arch top with square bottom (`border-radius: 50% 50% 0 0 / 40% 40% 0 0` on `4:5` mobile; `50% 50% 0 0 / 50% 50% 0 0` on `3:2` desktop) and no heavy corner brackets. Desktop alternates photo/text columns left-to-right across chapters.
2. **Jaali Divider Band:** A 24px horizontal lattice SVG strip rendered at `<= 8%` opacity between chapters, never behind readable text.
3. **Hotel-Bill Cart Drawer:** Bottom sheet on mobile (`<= 85vh`), 400px right drawer on desktop. Warm receipt paper tint (`#F8F4EC`), serrated/perforated top edge, dashed line-item dividers, Chilanka `"ചൂടോടെ · Your Zaeem bill"` header, Manrope tabular figures, variant-aware quantity steppers (`−` / `+`), `Parcel / Dine-in / Delivery` toggle (address shown only on Delivery), name + optional notes, explicit `"Prices are estimates — Zaeem confirms on WhatsApp."` notice, and `"Send order on WhatsApp"` primary `--chilli` CTA.
4. **Bilingual Signatures:** Systematic two-line dish lockup (`Instrument Serif` + `Manjari ~0.55×` in `--leaf` / `--leaf-on-dark`) everywhere a dish appears; Malayalam elsewhere strictly limited to logo lockup, single hero tagline, Story eyebrow (`നമ്മുടെ കഥ`), and bill badge (`ചൂടോടെ`).
5. **Abundance Strip:** Two-row continuous marquee of the nine menu dishes only, tapping through to chapters.
