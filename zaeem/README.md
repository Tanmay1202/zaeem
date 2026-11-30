# Zaeem — Web App (`zaeem/`)

Vite + React + TypeScript storefront for Zaeem.

## Local Development

```bash
cd zaeem
npm ci
npm test
npm run lint
npm run build
```

## Deploying to Vercel

This project includes Vercel SPA routing, cache headers, and dynamic site-origin metadata injection out of the box:

### Option A — Vercel Dashboard / Git Import (Recommended)
1. Import the repository into Vercel and set **Root Directory** to `zaeem`.
2. Vercel auto-detects `zaeem/vercel.json` (`framework: vite`, `npm run build`, output `dist`, Node `22.x` via `.nvmrc`).
3. *(Optional)* Set `VITE_SITE_URL` (e.g. `https://zaeem.example.com`) once the custom domain is attached; otherwise builds automatically use Vercel's `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` for `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD, `sitemap.xml`, and `robots.txt`.

> Note: A root `../vercel.json` + `../.vercelignore` are also provided if you deploy from the repository root without setting Root Directory.

### Option B — Vercel CLI
```bash
cd zaeem
vercel          # Preview deployment
vercel --prod   # Production deployment
```

No server-side environment secrets are required.
