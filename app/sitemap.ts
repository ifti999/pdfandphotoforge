import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://pdfandphotoforge.com'
  const routes = [
    '',
    '/resize-image',
    '/compress-image',
    '/compress-pdf',
    '/merge-pdf',
    '/split-pdf',
    '/edit-pdf',
    '/sign-pdf',
    '/rotate-pdf',
    '/watermark-pdf',
    '/word-to-pdf',
    '/excel-to-pdf',
    '/pdf-to-powerpoint',
    '/pdf-to-jpg',
    '/jpg-to-pdf',
    '/organize-pdf',
    '/scan-pdf',
    '/page-numbers',
    '/crop-pdf',
    '/ai-summarizer',
    '/translate-pdf',
    '/pdf-forms',
    '/compare-pdf',
    '/protect-pdf',
    '/about',
    '/privacy',
    '/terms',
    '/contact',
  ]

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date('2026-11-30'),
    priority: route === '' ? 1 : 0.8,
  }))
}
