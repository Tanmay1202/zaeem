import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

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

export default defineConfig({
  plugins: [react(), tailwindcss(), inlineEntryCss()],
})
