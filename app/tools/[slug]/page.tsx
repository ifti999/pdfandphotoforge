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
    description: `${tool.description} Runs locally in your web browser with zero server uploads, no watermarks, and no daily limits.`,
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
      description: seo.overview,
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

      {/* Interactive Tool Workspace */}
      <ToolPageClient slug={tool.id} />

      {/* Rich Editorial Guide & Technical Documentation */}
      <article className="mx-auto max-w-4xl px-6 pb-16 pt-6 text-muted-foreground">
        <div className="rounded-2xl border border-border/60 bg-card/60 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">
            What Is {tool.name} and When Should You Use It?
          </h2>
          <p className="mt-3 text-sm leading-relaxed sm:text-base">
            {seo.overview}
          </p>

          <h2 className="mt-8 text-xl font-bold text-foreground sm:text-2xl">
            How to Use {tool.name} Step by Step
          </h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-6 text-sm leading-relaxed sm:text-base">
            {seo.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <h2 className="mt-8 text-xl font-bold text-foreground sm:text-2xl">
            Privacy, File Limits &amp; Output Quality
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed sm:text-base">
            <li>
              <strong className="text-foreground">Local Browser Execution:</strong>{' '}
              Your files are processed directly inside your device&apos;s memory using client-side web technologies—no documents are uploaded to external storage servers.
            </li>
            <li>
              <strong className="text-foreground">Clean, Unbranded Output:</strong>{' '}
              Exported files contain zero added watermarks, banners, or locked restrictions.
            </li>
            <li>
              <strong className="text-foreground">Recommended File Sizes:</strong>{' '}
              Works smoothly on desktop and mobile browsers for standard documents and photos up to 50MB–100MB depending on available device RAM.
            </li>
          </ul>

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

          <div className="mt-8 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">
            <strong className="text-foreground">Need more detailed walkthroughs?</strong>{' '}
            Visit our{' '}
            <Link href="/guides/" className="font-medium text-primary underline">
              Step-by-Step PDF &amp; Photo Guides
            </Link>{' '}
            for tutorials on optimizing exam photos (20KB–50KB), shrinking PDFs without losing sharpness, and managing sensitive documents offline.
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
      </article>
    </>
  )
}
