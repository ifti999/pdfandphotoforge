import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Privacy Policy — PDF&PhotoForge',
  description:
    'Learn how PDF&PhotoForge protects your privacy with 100% local browser file processing, zero server uploads, and transparent Google AdSense cookie disclosures.',
  alternates: {
    canonical: '/privacy-policy/',
  },
}

export default function PrivacyPolicyPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-14 text-muted-foreground">
        <Link href="/" className="text-sm text-primary hover:underline">
          ← Back to Home
        </Link>

        <div className="mt-6 rounded-2xl border border-border/60 bg-card/60 p-6 sm:p-10">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm">Last updated: December 2026</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-foreground">
                1. 100% Client-Side File Processing (Zero Uploads)
              </h2>
              <p className="mt-2">
                At <strong>PDF&amp;PhotoForge</strong> (<code>pdfandphotoforge.com</code>), your
                document and photo privacy comes first. Every PDF and image tool on our website
                runs directly inside your web browser using client-side JavaScript technologies.
                Your PDFs, photos, signatures, and spreadsheets are{' '}
                <strong className="text-foreground">
                  never uploaded to, stored on, or viewed by our servers
                </strong>
                . Once you close or refresh your browser tab, your files are automatically cleared
                from local device memory.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground">
                2. Optional Third-Party AI Features
              </h2>
              <p className="mt-2">
                If you choose to enter your own personal Google Gemini API key inside our AI
                Summarizer or Translate PDF tools, your browser sends the extracted text directly
                to Google&apos;s Generative Language API over HTTPS using your key. We do not log,
                collect, or store your API key or document text.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground">
                3. Cookies &amp; Google AdSense Advertising
              </h2>
              <p className="mt-2">
                To keep all 23 tools free with no daily limits or watermarks, we partner with
                third-party advertising networks, including <strong>Google AdSense</strong>.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>
                  Third-party vendors, including Google, use cookies to serve ads based on a
                  user&apos;s prior visits to this website or other websites on the Internet.
                </li>
                <li>
                  Google&apos;s use of advertising cookies (such as the DoubleClick cookie) enables
                  it and its partners to serve ads to our visitors based on their visit to{' '}
                  <code>pdfandphotoforge.com</code> and/or other sites on the Internet.
                </li>
                <li>
                  Users may opt out of personalized advertising by visiting{' '}
                  <a
                    href="https://google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline"
                  >
                    Google Ads Settings
                  </a>{' '}
                  or by visiting{' '}
                  <a
                    href="https://aboutads.info"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline"
                  >
                    www.aboutads.info
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground">
                4. Analytics &amp; Log Information
              </h2>
              <p className="mt-2">
                We use privacy-friendly aggregated web analytics to understand general page
                traffic, device types, and tool popularity so we can improve site speed and
                usability. This data does not include the contents of any files you process.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground">
                5. Your Privacy Rights &amp; Browser Controls
              </h2>
              <p className="mt-2">
                You can control or disable cookies at any time through your web browser settings.
                Because PDF&amp;PhotoForge does not require accounts or store personal files on a
                backend database, no personal document records are retained on our infrastructure.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground">6. Contact Us</h2>
              <p className="mt-2">
                If you have any questions about this Privacy Policy or how our browser tools work,
                please reach out through our{' '}
                <Link href="/contact/" className="font-medium text-primary underline">
                  Contact Us
                </Link>{' '}
                page or email{' '}
                <a href="mailto:lm10ifti@gmail.com" className="font-medium text-primary underline">
                  lm10ifti@gmail.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
