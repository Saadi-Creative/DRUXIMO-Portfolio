import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import content from './src/data/content.json' with { type: 'json' }
import type { ContentData } from './src/data/content.js'

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function seoFiles(): Plugin {
  return {
    name: 'druximo-seo-files',
    generateBundle() {
      const configuredCanonical: ContentData['seo']['canonicalUrl'] = content.seo.canonicalUrl
      let sitemapLine = ''
      if (configuredCanonical) {
        let canonical: URL
        try {
          canonical = new URL(configuredCanonical)
        } catch {
          this.error('seo.canonicalUrl must be an absolute HTTPS URL to generate the sitemap.')
        }
        if (canonical.protocol !== 'https:') {
          this.error('seo.canonicalUrl must use HTTPS to generate the sitemap.')
        }
        canonical.hash = ''
        canonical.search = ''
        const location = escapeXml(canonical.href)
        const sitemap = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          `  <url><loc>${location}</loc></url>`,
          '</urlset>',
        ].join('\n')
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
        sitemapLine = `Sitemap: ${canonical.origin}/sitemap.xml\n`
      }

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${sitemapLine}`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles()],
})
