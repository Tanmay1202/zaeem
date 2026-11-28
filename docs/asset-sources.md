# Zaeem — Asset Sources & Generation Log

> Every visual asset used in `public/images/` is logged below per `docs/BRIEF.md` Section 7.
> - All **9 dishes**, **hero signature image**, and **4 atmosphere textures** (14 responsive image sets total) are exported at **480 / 768 / 1200 / 1920** widths in both **AVIF** and **WebP** via `zaeem/scripts/export-images.mjs` (raw `.png` originals preserved outside `dist/` in `raw-images/`).
> - **`source: 'ai-demo'`** assets below must be replaced with Zaeem's real photography (or receive explicit owner sign-off) before public launch.
> - Hero mobile check: `public/images/hero/hero-signature-768.webp` = **35.5 KB** (`hero-signature-480.avif` = **11.2 KB**, `<= 250 KB` budget).

---

## 1. Dishes (`public/images/dishes/`)

| Dish | Files (`public/images/dishes/`) | Source Type | Reference Used | Status & Permission |
|---|---|---|---|---|
| 01. Chatti Choru | `chatti-choru-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`1024×1024`) | **Active `'ai-demo'`** · Verify sides (`owner-questions.md` #3) & replace with real Zaeem photo before launch |
| 02. Kerala Biriyani — Chicken | `kerala-biriyani-chicken-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`1024×1024`) | **Active `'ai-demo'`** · Replace with real Zaeem photo or owner approval before launch |
| 03. Kerala Biriyani — Mutton | `kerala-biriyani-mutton-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`1024×1024`) | **Active `'ai-demo'`** · Confirm rice variety (`#12`) & replace with real Zaeem photo before launch |
| 04. Al-Faham Chicken | `al-faham-chicken-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`1024×1024`) | **Active `'ai-demo'`** · Replace with real Zaeem photo or owner approval before launch |
| 05. Ghee Rice Chicken | `ghee-rice-chicken-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`1024×1024`) | **Active `'ai-demo'`** · Replace with real Zaeem photo or owner approval before launch |
| 06. Chicken Curry Parotta | `chicken-curry-parotta-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`1024×1024`) | **Active `'ai-demo'`** · Replace with real Zaeem photo or owner approval before launch |
| 07. Shawarma | `shawarma-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`1024×1024`) | **Active `'ai-demo'`** · Replace with real Zaeem photo or owner approval before launch |
| 08. Pallikettu | `pallikettu-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`Steaming Chicken Pallikettu on Banana Leaf.png`) | **Active `'ai-demo'`** · Confirm kitchen plating & replace with real Zaeem photo before launch |
| 09. Appam Kolichedi | `appam-kolichedi-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`Kerala Appam and Chicken Curry Feast.png`) | **Active `'ai-demo'`** · Confirm kitchen plating & replace with real Zaeem photo before launch |

---

## 2. Hero (`public/images/hero/`)

| Asset | Files (`public/images/hero/`) | Source Type | Reference Used | Status & Permission |
|---|---|---|---|---|
| Hero — Signature Dish | `hero-signature-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`1376×768`) | **Active `'ai-demo'`** (`768.webp` = `35.5 KB`) · Replace with real Zaeem photo or owner approval before launch |

---

## 3. Atmosphere (`public/images/atmosphere/`)

| Asset | Files (`public/images/atmosphere/`) | Source Type | Reference Used | Status & Permission |
|---|---|---|---|---|
| Banana Leaf | `banana-leaf-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`928×1152`) | **Active `'ai-demo'`** · Atmospheric support texture |
| Charcoal Grill | `charcoal-grill-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`928×1152`) | **Active `'ai-demo'`** · Atmospheric support texture |
| Whole Malabar Spices | `spices-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`928×1152`) | **Active `'ai-demo'`** · Atmospheric support texture |
| Clay Chatti | `clay-chatti-{480,768,1200,1920}.{avif,webp}` | `ai-demo` | User-supplied AI demo render (`928×1152`) | **Active `'ai-demo'`** · Atmospheric support texture |

---

## 4. Brand, SEO & Legacy Placeholder Assets

| Asset ID / Slot | Type / Origin | Output Paths | Status & Notes |
|---|---|---|---|
| `og-image` | Designed typographic card (`node` Playwright Chromium SVG->PNG render, not a site screenshot) | `zaeem/public/og-image.png` (`1200×630`, `211 KB`) | Active OG/Twitter share card (`--rice` / `--charcoal` / `--brass` / `--chilli` editorial lockup). Optionally layer real hero dish photo once confirmed. |
| `favicon-svg` | Designed geometric arch + brass monogram (`SVG`) | `zaeem/public/favicon.svg` (`476 B`) | Active browser icon. |
| `favicon-png-32` | Rendered from geometric brand mark (`PNG`) | `zaeem/public/favicon-32x32.png` (`32×32`, `791 B`) | Active legacy PNG favicon. |
| `apple-touch-icon` | Rendered from geometric brand mark (`PNG`) | `zaeem/public/apple-touch-icon.png` (`180×180`, `4.6 KB`) | Active iOS/home-screen icon. |
| `pending-dish-placeholder` | Designed editorial arch card (`SVG`, `source: 'licensed'`) | `zaeem/public/images/dishes/pending-dish-placeholder.svg` | Legacy/fallback SVG kept on disk; all 9 dishes now use active responsive `.avif`/`.webp` assets. |

**Summary of `'ai-demo'` Slots (`14` total active responsive assets — all export sets present in `public/images/`):**
- `dishes`: `chatti-choru`, `kerala-biriyani-chicken`, `kerala-biriyani-mutton`, `al-faham-chicken`, `ghee-rice-chicken`, `chicken-curry-parotta`, `shawarma`, `pallikettu`, `appam-kolichedi`
- `hero`: `hero-signature`
- `atmosphere`: `banana-leaf`, `charcoal-grill`, `spices`, `clay-chatti`
