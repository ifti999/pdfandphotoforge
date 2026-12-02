import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { TOOLS, getRelatedTools, getTool, getToolSeo } from '@/lib/tools'
import { ToolPageClient } from './tool-page-client'

export function generateStaticParams() {
  return TOOLS.map((tool) => ({
    slug: tool.id,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const tool = getTool(slug)

  if (!tool) {
    return { title: 'Tool Not Found - PDF&PhotoForge' }
  }

  const seo = getToolSeo(tool)

  return {
    title: seo.seoTitle,
    description: `${tool.description} Runs 100% locally in your web browser with zero server uploads, no watermarks, and no daily limits.`,
    keywords: seo.keywords,
    alternates: {
      canonical: `/tools/${tool.id}/`,
    },
    openGraph: {
      title: seo.seoTitle,
      description: tool.description,
      url: `https://pdfandphotoforge.com{tool.id}/`,
      siteName: 'PDF&PhotoForge',
      type: 'website',
    },
  }
}

export default async function ToolSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const tool = getTool(slug)

  if (!tool) {
    notFound()
  }

  const seo = getToolSeo(tool)
  const relatedTools = getRelatedTools(tool, 6)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: tool.name,
      description: tool.description,
      url: `https://pdfandphotoforge.com{tool.id}/`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: seo.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageClient slug={tool.id} />

      <section className="mx-auto max-w-4xl px-6 pb-16 pt-6 text-muted-foreground">
        <div className="rounded-2xl border border-border/60 bg-card/60 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">
            How to Use {tool.name} Free Online (100% Private)
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm leading-relaxed sm:text-base">
            <li>
              Choose or drag and drop your files into the <strong>{tool.name}</strong> workspace above.
            </li>
            <li>
              Select your preferred settings—all processing happens directly in your browser with zero server uploads.
            </li>
            <li>
              Click the action button and download your finished file immediately with no watermarks.
            </li>
          </ol>

          <h2 className="mt-8 text-xl font-bold text-foreground sm:text-2xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4">
            {seo.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-border/50 bg-background/60 p-4"
              >
                <h3 className="font-semibold text-foreground">{faq.question}</h3>
                <p className="mt-1.5 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold text-foreground">
            Related Free Browser Tools
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((related) => (
              <Link
                key={related.id}
                href={`/tools/${related.id}/`}
                className="rounded-xl border border-border/60 bg-card/60 p-4 transition hover:border-primary/50 hover:bg-card"
              >
                <div className="font-semibold text-foreground">{related.name}</div>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                  {related.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
