import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export default function AboutUs() {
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

        <div className="mt-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">Our Story</h1>
          <p className="mt-3 text-base text-muted-foreground">
            Built in Ladakh, India • Fast, Free &amp; 100% Private
          </p>
        </div>

        <div className="mt-10 space-y-6 rounded-2xl border border-border/60 bg-card/60 p-6 text-base leading-relaxed text-muted-foreground shadow-xs sm:p-8">
          <p>
            <strong className="text-foreground">PDF&amp;PhotoForge</strong> is here to make managing your documents and images effortless. From firsthand experience, we know how frustrating dealing with PDFs and strict photo file-size limits can be—especially when you just need a quick fix without subscriptions, watermarks, or privacy risks.
          </p>

          <p>
            Born and built in <strong className="text-foreground">Ladakh, India</strong> by{' '}
            <strong className="text-foreground">Iftikhar Hussain</strong>, our goal has always been to offer a{' '}
            <strong className="text-foreground">free, accessible, and top-quality</strong> toolkit that works instantaneously right inside your web browser. Living and working in the Himalayas, where mobile and broadband connections can sometimes be slow or unpredictable, highlighted a major flaw in most online file editors: they force you to upload heavy files to remote servers before doing even the simplest edit.
          </p>

          <p>
            What started as a personal project to compress documents, merge PDFs, and resize ID photos reliably—even on low-bandwidth connections—is growing into an everyday utility for students, job seekers, office professionals, and creators across India and around the world.
          </p>

          <h2 className="pt-2 text-xl font-semibold text-foreground">
            How PDF&amp;PhotoForge Works
          </h2>
          <p>
            Unlike traditional online tools that send your sensitive resumes, certificates, tax forms, and personal photos to unknown cloud servers, every tool on PDF&amp;PhotoForge runs{' '}
            <strong className="text-foreground">100% locally inside your web browser</strong>. Your device does the processing directly, which means:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong className="text-foreground">Complete Privacy:</strong> Your files never leave your phone or computer—nothing is ever uploaded or stored on a server.
            </li>
            <li>
              <strong className="text-foreground">Instant Speed:</strong> Zero upload queues or waiting bars, even when working with larger PDFs and high-resolution images.
            </li>
            <li>
              <strong className="text-foreground">Always Free &amp; Unlimited:</strong> No mandatory sign-ups, no daily task caps, and no hidden paywalls.
            </li>
          </ul>

          <h2 className="pt-2 text-xl font-semibold text-foreground">
            Our Commitment
          </h2>
          <p>
            We are continuously improving existing tools and building new ones based on real user feedback—from exact KB compressors for online application portals to everyday format converters. Our promise is to keep PDF&amp;PhotoForge fast, clean, and free for everyone who relies on it.
          </p>

          <div className="border-t border-border/60 pt-6">
            <h2 className="text-xl font-semibold text-foreground">Get in Touch</h2>
            <p className="mt-2">
              Have a suggestion for a new tool, spotted a bug, or just want to say hello? Write to us anytime at{' '}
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
