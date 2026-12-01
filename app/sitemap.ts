import type { MetadataRoute } from 'next'
import { TOOLS } from '@/lib/tools'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.pdfandphotoforge.com'
  const staticRoutes = ['/', '/about/', '/privacy-policy/', '/terms/', '/contact/']
  const toolRoutes = TOOLS.map((tool) => `/tools/${tool.id}/`)

  return [...staticRoutes, ...toolRoutes].map((route) => ({
    url: `${base}${route === '/' ? '' : route}`,
    lastModified: new Date('2026-12-01'),
    changeFrequency: 'weekly',
    priority: route === '/' ? 1 : route.startsWith('/tools/') ? 0.8 : 0.5,
  }))
}
