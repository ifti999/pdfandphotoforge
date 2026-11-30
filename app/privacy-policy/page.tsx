import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export default function PrivacyPolicy() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-primary/5 via-transparent to-transparent"
      />
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14">
        <a href="/" className="text-sm text-primary hover:underline">
          ← Back to Home
        </a>
        <h1 className="mt-6 text-3xl font-bold">Privacy Policy</h1>
        <p className="mt-2 text-sm text-muted-foreground">Effective Date: November 2026</p>

        <div className="mt-6 space-y-6 rounded-2xl border border-border/60 bg-card/60 p-6 leading-relaxed text-muted-foreground shadow-xs sm:p-8">
          <p>
            At <strong className="text-foreground">PDF&amp;PhotoForge</strong> (https://pdfandphotoforge.com), your privacy is our top priority.
          </p>
          <div>
            <h2 className="text-xl font-semibold text-foreground">1. 100% Browser-Based Processing</h2>
            <p className="mt-2">
              All PDF and image tools run locally inside your web browser. Your files are never uploaded to, stored on, or viewed by our servers.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">2. Information We Collect</h2>
            <p className="mt-2">
              Because we do not require accounts or file uploads, we do not collect your personal documents. We may collect basic non-personal analytics (browser type, device, and page views) to improve site performance.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">3. Cookies and Google AdSense</h2>
            <p className="mt-2">
              We use third-party advertising partners, including Google AdSense, to keep our tools free. Google uses cookies to serve ads based on your visits to this and other websites. You can opt out of personalized ads via Google Ads Settings.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">4. Contact Us</h2>
            <p className="mt-2">
              If you have questions about this policy, email us at{' '}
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
