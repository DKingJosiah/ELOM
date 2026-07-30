import { createFileRoute } from '@tanstack/react-router'
import { config } from '../lib/config'

export const Route = createFileRoute('/robots/txt')({
  component: Robots,
})

function Robots() {
  const txt = `User-agent: *
Allow: /
Disallow: /admin

Sitemap: ${config.siteUrl}/sitemap.xml
`
  return new Response(txt, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
