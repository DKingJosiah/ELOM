import { createFileRoute } from '@tanstack/react-router'
import { config } from '../lib/config'

export const Route = createFileRoute('/sitemap/xml')({
  component: Sitemap,
})

function Sitemap() {
  const baseUrl = config.siteUrl
  const urls = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/programs', changefreq: 'monthly', priority: '0.8' },
    { path: '/about', changefreq: 'monthly', priority: '0.8' },
    { path: '/donate', changefreq: 'monthly', priority: '0.9' },
    { path: '/contact', changefreq: 'monthly', priority: '0.6' },
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls
    .map(
      (u) => `<url>
    <loc>${baseUrl}${u.path}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
    )
    .join('\n  ')}
</urlset>`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
