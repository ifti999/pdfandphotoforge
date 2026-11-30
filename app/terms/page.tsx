import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export default function TermsOfUse() {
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
        <h1 className="mt-6 text-3xl font-bold">Terms of Use</h1>
        <p className="mt-2 text-sm text-muted-foreground">Effective Date: November 2026</p>

        <div className="mt-6 space-y-6 rounded-2xl border border-border/60 bg-card/60 p-6 leading-relaxed text-muted-foreground shadow-xs sm:p-8">
          <p>
            By using <strong className="text-foreground">PDF&amp;PhotoForge</strong> (https://pdfandphotoforge.com), you agree to these terms:
          </p>
          <div>
            <h2 className="text-xl font-semibold text-foreground">1. Permitted Use</h2>
            <p className="mt-2">
              PDF&amp;PhotoForge offers free browser-based PDF and image utilities for personal, educational, and commercial use. You agree not to misuse the site or disrupt its operation.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">2. File Responsibility</h2>
            <p className="mt-2">
              All file processing happens locally on your device. You retain full responsibility for your files and should keep backups of important documents before editing.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">3. Disclaimer</h2>
            <p className="mt-2">
              Tools are provided &quot;as-is&quot; without warranties of any kind. We are not liable for any data loss or formatting issues arising from tool use.
            </p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
