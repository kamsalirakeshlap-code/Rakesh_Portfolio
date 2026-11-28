import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site } from './src/data/config'

/**
 * Injects SEO metadata from the central site config into index.html at
 * build/dev time, so personal details only ever live in one place.
 */
function htmlMeta(): Plugin {
  return {
    name: 'html-meta-from-config',
    transformIndexHtml(html) {
      const title = `${site.name} — ${site.role}`
      const url = site.siteUrl.replace(/\/+$/, '')
      let out = html
        .replaceAll('{{title}}', title)
        .replaceAll('{{description}}', site.metaDescription)
        .replaceAll('{{name}}', site.name)
        .replaceAll('{{siteUrl}}', url)
      if (!url) {
        // No production domain configured yet — drop absolute-URL tags.
        out = out.replace(/\s*<link rel="canonical"[^>]*>/, '')
        out = out.replace(/\s*<meta property="og:url"[^>]*>/, '')
      }
      return out
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), htmlMeta()],
  server: {
    host: true, // bind 0.0.0.0 so the sandbox live preview can reach it
    port: 5173,
    allowedHosts: true, // allow the proxied preview hostname
  },
  preview: {
    host: true,
    port: 4173,
    allowedHosts: true,
  },
  build: {
    target: 'es2020',
    sourcemap: false,
  },
})
