import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Terms of Use — PDF&PhotoForge',
  description:
    'Read the Terms of Use and Disclaimer for PDF&PhotoForge free browser-based PDF and image utilities.',
  alternates: {
    canonical: '/terms/',
  },
}

export default function TermsOfUse() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-primary/5 via-transparent to-transparent"
      />
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14">
        <Link href="/" className="text-sm text-primary hover:underline">
          ← Back to Home
        </Link>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">Terms of Use</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last Updated: December 2026</p>

        <div className="mt-6 space-y-6 rounded-2xl border border-border/60 bg-card/60 p-6 leading-relaxed text-muted-foreground shadow-xs sm:p-8">
          <p>
            Welcome to <strong className="text-foreground">PDF&amp;PhotoForge</strong> (
            <code>pdfandphotoforge.com</code>). By accessing or using our website, browser-based
            utilities, and educational guides, you agree to comply with and be bound by the
            following Terms of Use.
          </p>

          <div>
            <h2 className="text-xl font-semibold text-foreground">1. Permitted Use</h2>
            <p className="mt-2">
              All PDF and image tools on PDF&amp;PhotoForge are provided free of charge for
              lawful personal, academic, and commercial document workflows. You agree not to
              automate excessive requests, reverse-engineer site infrastructure, or use any tool
              to process unlawful or infringing material.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">
              2. Client-Side Processing &amp; User File Responsibility
            </h2>
            <p className="mt-2">
              Core file transformations run locally inside your web browser. You retain full
              ownership and legal responsibility for all PDFs, photographs, and documents you
              select or export. Always keep backup copies of important original documents before
              compressing, cropping, or modifying them.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">
              3. Optional Third-Party AI Integrations
            </h2>
            <p className="mt-2">
              Certain optional features (such as AI Summarizer and Translate PDF) allow you to
              connect your own personal Google Gemini API key. When using these features, your
              usage is also subject to Google&apos;s applicable API terms of service, and you are
              responsible for managing your own API key and quota.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">
              4. Disclaimer of Warranties &amp; Limitation of Liability
            </h2>
            <p className="mt-2">
              All utilities, guides, and information on PDF&amp;PhotoForge are provided on an
              &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any
              kind, express or implied. While we test our tools carefully, PDF&amp;PhotoForge and
              its creator shall not be liable for any direct, indirect, or incidental damages,
              formatting discrepancies, or data loss resulting from the use of this website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">5. Updates &amp; Contact</h2>
            <p className="mt-2">
              We may revise these Terms of Use periodically to reflect new tools or policy
              updates. If you have any questions regarding these terms, please contact us via our{' '}
              <Link href="/contact/" className="text-primary hover:underline">
                Contact page
              </Link>{' '}
              or email{' '}
              <a href="mailto:lm10ifti@gmail.com" className="text-primary hover:underline">
                lm10ifti@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
