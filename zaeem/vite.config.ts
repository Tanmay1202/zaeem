import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

const PLACEHOLDER_ORIGIN = 'https://zaeem.example.com'

function resolveSiteOrigin(): string {
  const explicit = process.env.VITE_SITE_URL?.trim()
  if (explicit) return explicit.replace(/\/+$/, '')

  const prodHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (prodHost) return `https://${prodHost.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`

  const previewHost = process.env.VERCEL_URL?.trim()
  if (previewHost) return `https://${previewHost.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`

  return ''
}

/**
 * Inline the main entry stylesheet into index.html during production build so
 * mobile first paint does not block on an extra render-blocking network round-trip.
 */
function inlineEntryCss(): Plugin {
  return {
    name: 'inline-entry-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const htmlAsset = bundle['index.html']
      if (!htmlAsset || htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') return

      let html = htmlAsset.source
      const linkRe = /<link\s+rel="stylesheet"[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>\s*/i
      const match = html.match(linkRe)
      if (!match) return

      const bundleKey = match[1].replace(/^\//, '')
      const cssAsset = bundle[bundleKey]
      if (!cssAsset || cssAsset.type !== 'asset') return

      const cssSource = typeof cssAsset.source === 'string'
        ? cssAsset.source
        : new TextDecoder().decode(cssAsset.source)

      html = html.replace(match[0], `<style>${cssSource}</style>\n`)
      htmlAsset.source = html
      delete bundle[bundleKey]
    },
  }
}

/**
 * Rewrite placeholder canonical, Open Graph image, sitemap, and robots URLs to the
 * live Vercel deployment origin (or explicit VITE_SITE_URL) during build.
 */
function vercelSiteOrigin(siteOrigin: string): Plugin {
  let outDir = 'dist'
  return {
    name: 'vercel-site-origin',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    generateBundle(_, bundle) {
      if (!siteOrigin) return
      const htmlAsset = bundle['index.html']
      if (!htmlAsset || htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') return

      htmlAsset.source = htmlAsset.source
        .replaceAll(PLACEHOLDER_ORIGIN, siteOrigin)
        .replaceAll('content="/og-image.png"', `content="${siteOrigin}/og-image.png"`)
    },
    closeBundle() {
      if (!siteOrigin) return
      for (const file of ['sitemap.xml', 'robots.txt']) {
        const target = path.join(outDir, file)
        if (!fs.existsSync(target)) continue
        const next = fs.readFileSync(target, 'utf8').replaceAll(PLACEHOLDER_ORIGIN, siteOrigin)
        fs.writeFileSync(target, next, 'utf8')
      }
    },
  }
}

const siteOrigin = resolveSiteOrigin()

export default defineConfig({
  define: {
    'import.meta.env.VITE_RESOLVED_SITE_URL': JSON.stringify(siteOrigin),
  },
  plugins: [react(), tailwindcss(), inlineEntryCss(), vercelSiteOrigin(siteOrigin)],
})
