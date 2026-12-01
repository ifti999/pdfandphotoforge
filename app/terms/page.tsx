import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export default function TermsOfUse() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-primary/5 via-transparent to-transparent"
      />
      <SiteHeader isHome={false} category="all" onNavigate={() => { window.location.href = '/' }} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14">
        <a href="/" className="text-sm text-primary hover:underline">← Back to Home</a>
        <h1 className="mt-6 text-3xl font-bold">Terms of Use</h1>
        <p className="mt-2 text-sm text-muted-foreground">Effective Date: November 2026</p>
        <div className="mt-6 space-y-6 rounded-2xl border border-border/60 bg-card/60 p-6 leading-relaxed text-muted-foreground shadow-xs sm:p-8">
          <p>By using <strong className="text-foreground">PDF&amp;PhotoForge</strong>, you agree to these terms.</p>
          <div><h2 className="text-xl font-semibold text-foreground">1. Permitted Use</h2><p className="mt-2">The tools are offered for personal, educational, and commercial use. Do not misuse or disrupt the site.</p></div>
          <div><h2 className="text-xl font-semibold text-foreground">2. File Responsibility</h2><p className="mt-2">Processing happens locally on your device. Keep backups of important documents.</p></div>
          <div><h2 className="text-xl font-semibold text-foreground">3. Disclaimer</h2><p className="mt-2">Tools are provided as-is without warranties. We are not liable for data loss or formatting issues.</p></div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
