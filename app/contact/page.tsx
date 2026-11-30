import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export default function ContactUs() {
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
        <h1 className="mt-6 text-3xl font-bold">Contact Us</h1>

        <div className="mt-6 space-y-4 rounded-2xl border border-border/60 bg-card/60 p-6 leading-relaxed text-muted-foreground shadow-xs sm:p-8">
          <p>
            Have a question, feedback, or a request for a new PDF or image tool? Reach out to us anytime:
          </p>
          <p>
            <strong className="text-foreground">Email:</strong>{' '}
            <a href="mailto:lm10ifti@gmail.com" className="text-primary hover:underline">
              lm10ifti@gmail.com
            </a>
          </p>
          <p>We aim to respond to all inquiries within 24–48 hours.</p>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
