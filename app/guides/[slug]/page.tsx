import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { GUIDES, getGuide } from '@/lib/guides'
import { getTool } from '@/lib/tools'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export function generateStaticParams() {
  return GUIDES.map((guide) => ({
    slug: guide.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) return { title: 'Guide Not Found - PDF&PhotoForge' }

  return {
    title: `${guide.title} | PDF&PhotoForge`,
    description: guide.description,
    alternates: {
      canonical: `/guides/${guide.slug}/`,
    },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: `https://pdfandphotoforge.com{guide.slug}/`,
      siteName: 'PDF&PhotoForge',
      type: 'article',
    },
  }
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) notFound()

  const relatedTool = getTool(guide.relatedToolId)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    author: {
      '@type': 'Person',
      name: 'Iftikhar Hussain',
    },
    publisher: {
      '@type': 'Organization',
      name: 'PDF&PhotoForge',
      url: 'https://pdfandphotoforge.com',
    },
    mainEntityOfPage: `https://pdfandphotoforge.com{guide.slug}/`,
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14 text-muted-foreground">
        <Link
          href="/guides/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to all guides
        </Link>

        <article className="mt-6 rounded-2xl border border-border/60 bg-card/60 p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className="rounded-md bg-primary/10 px-2.5 py-1 text-primary">
              {guide.category}
            </span>
            <span>•</span>
            <span>{guide.readTime}</span>
            <span>•</span>
            <span>By Iftikhar Hussain</span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed">{guide.description}</p>

          <div className="mt-8 space-y-8 text-sm leading-relaxed sm:text-base">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold text-foreground">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {relatedTool && (
            <div className="mt-10 rounded-xl border border-primary/30 bg-primary/5 p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Try the Free Browser Tool
              </p>
              <h3 className="mt-1 text-lg font-bold text-foreground">
                {relatedTool.name}
              </h3>
              <p className="mt-1 text-sm">{relatedTool.description}</p>
              <Link
                href={`/tools/${relatedTool.id}/`}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Open {relatedTool.name}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          )}
        </article>
      </main>

      <SiteFooter />
    </div>
  )
}
