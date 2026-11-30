import type { MetadataRoute } from 'next'
import { TOOLS } from '@/lib/tools'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://pdfandphotoforge.com'

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/about/`, lastModified: new Date(), priority: 0.6 },
    { url: `${baseUrl}/privacy-policy/`, lastModified: new Date(), priority: 0.5 },
    { url: `${baseUrl}/terms/`, lastModified: new Date(), priority: 0.5 },
    { url: `${baseUrl}/contact/`, lastModified: new Date(), priority: 0.5 },
  ]

  const toolPages: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${baseUrl}/tools/${tool.id}/`,
    lastModified: new Date(),
    priority: 0.8,
  }))

  return [...staticPages, ...toolPages]
}
