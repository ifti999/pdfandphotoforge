import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import { GUIDES } from '@/lib/guides'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'PDF & Photo Guides — Practical Tutorials & Tips | PDF&PhotoForge',
  description:
    'Learn how to compress photos to 20KB–50KB, merge PDFs privately in your browser, sign documents electronically, and optimize file formats.',
  alternates: {
    canonical: '/guides/',
  },
}

export default function GuidesIndexPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-14">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <BookOpen className="size-3.5" />
            Guides &amp; Tutorials
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Practical Guides for PDFs &amp; Photos
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Step-by-step tutorials to help you resize exam photos, reduce PDF file sizes, and keep sensitive documents private in your browser.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}/`}
              className="group flex flex-col justify-between rounded-2xl border border-border/60 bg-card/60 p-6 transition hover:border-primary/50 hover:bg-card"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span className="rounded-md bg-muted px-2 py-0.5 text-foreground">
                    {guide.category}
                  </span>
                  <span>•</span>
                  <span>{guide.readTime}</span>
                </div>
                <h2 className="mt-3 text-xl font-bold text-foreground group-hover:text-primary">
                  {guide.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {guide.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Read guide
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
