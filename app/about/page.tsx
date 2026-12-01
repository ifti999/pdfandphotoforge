import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export default function AboutUs() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-primary/5 via-transparent to-transparent"
      />
      <SiteHeader isHome={false} category="all" onNavigate={() => { window.location.href = '/' }} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14">
        <a href="/" className="text-sm text-primary hover:underline">← Back to Home</a>
        <div className="mt-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">Our Story</h1>
          <p className="mt-3 text-base text-muted-foreground">Built in Ladakh, India • Fast, Free &amp; 100% Private</p>
        </div>
        <div className="mt-10 space-y-6 rounded-2xl border border-border/60 bg-card/60 p-6 text-base leading-relaxed text-muted-foreground shadow-xs sm:p-8">
          <p><strong className="text-foreground">PDF&amp;PhotoForge</strong> makes document and image management effortless, private, and accessible.</p>
          <p>Born and built in <strong className="text-foreground">Ladakh, India</strong> by <strong className="text-foreground">Iftikhar Hussain</strong>, PDF&amp;PhotoForge works directly in your browser.</p>
          <p>Every tool processes files locally, keeping your documents and photos private.</p>
          <h2 className="pt-2 text-xl font-semibold text-foreground">How PDF&amp;PhotoForge Works</h2>
          <p>Unlike traditional online tools, PDF&amp;PhotoForge does not upload your sensitive files to unknown cloud servers. Processing happens on your device.</p>
          <ul className="list-disc space-y-2 pl-6">
            <li><strong className="text-foreground">Complete Privacy:</strong> Files never leave your browser.</li>
            <li><strong className="text-foreground">Instant Speed:</strong> No upload queues or waiting bars.</li>
            <li><strong className="text-foreground">Always Free &amp; Unlimited:</strong> No sign-ups or hidden paywalls.</li>
          </ul>
          <h2 className="pt-2 text-xl font-semibold text-foreground">Our Commitment</h2>
          <p>We continuously improve existing tools and build new ones based on real user feedback.</p>
          <div className="border-t border-border/60 pt-6">
            <h2 className="text-xl font-semibold text-foreground">Get in Touch</h2>
            <p className="mt-2">Questions or suggestions? Email <a href="mailto:lm10ifti@gmail.com" className="text-primary hover:underline">lm10ifti@gmail.com</a>.</p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
