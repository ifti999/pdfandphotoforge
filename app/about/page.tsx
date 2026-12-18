import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'About Us — PDF&PhotoForge | Private Browser-Based PDF & Image Tools',
  description:
    'Learn how PDF&PhotoForge was built in Ladakh, India by Iftikhar Hussain to provide fast, free, and 100% browser-based PDF and image utilities.',
}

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
            <strong className="text-foreground">PDF&amp;PhotoForge</strong> was created to make
            everyday document and image management effortless, private, and accessible to
            everyone—whether you are working on high-speed fiber or a mobile data connection.
          </p>
          <p>
            Born and built in <strong className="text-foreground">Ladakh, India</strong> by{' '}
            <strong className="text-foreground">Iftikhar Hussain</strong>, PDF&amp;PhotoForge
            runs directly inside your web browser. The idea started from a simple frustration:
            completing basic tasks like resizing a passport photo to 20KB–50KB for an exam portal
            or merging a few PDF pages often meant uploading sensitive personal documents to
            unfamiliar remote servers—or dealing with slow, bandwidth-heavy uploads.
          </p>

          <h2 className="pt-2 text-xl font-semibold text-foreground">
            How PDF&amp;PhotoForge Works
          </h2>
          <p>
            Unlike traditional online converters that transmit your files across the internet to
            external cloud servers, PDF&amp;PhotoForge uses modern browser-based processing
            (HTML5 Canvas, WebAssembly, and client-side PDF libraries) to handle your files
            locally on your own device.
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong className="text-foreground">Complete Privacy:</strong> Your IDs, bank
              statements, academic certificates, and personal photos remain on your computer or
              phone.
            </li>
            <li>
              <strong className="text-foreground">Instant Speed:</strong> Because there are no
              file upload or download queues, processing starts the moment you click.
            </li>
            <li>
              <strong className="text-foreground">Always Free &amp; Unlimited:</strong> No
              account registration, no watermarks stamped onto your files, and no daily usage
              caps.
            </li>
          </ul>

          <h2 className="pt-2 text-xl font-semibold text-foreground">
            Tools &amp; Practical Guides
          </h2>
          <p>
            Our platform brings together over 20 focused utilities—from{' '}
            <a href="/tools/compress-image-20kb-50kb/" className="text-primary hover:underline">
              Compress Image 20KB–50KB
            </a>{' '}
            and{' '}
            <a href="/tools/resize-image/" className="text-primary hover:underline">
              Resize Image
            </a>{' '}
            to{' '}
            <a href="/tools/merge-pdf/" className="text-primary hover:underline">
              Merge PDF
            </a>
            ,{' '}
            <a href="/tools/compress-pdf/" className="text-primary hover:underline">
              Compress PDF
            </a>
            , and{' '}
            <a href="/tools/sign-pdf/" className="text-primary hover:underline">
              Sign PDF
            </a>
            . Alongside our tools, our{' '}
            <a href="/guides/" className="text-primary hover:underline">
              Guides section
            </a>{' '}
            provides step-by-step tutorials to help students, job applicants, and professionals
            meet strict formatting requirements without losing visual clarity.
          </p>

          <h2 className="pt-2 text-xl font-semibold text-foreground">Our Commitment</h2>
          <p>
            We continuously maintain, test, and expand PDF&amp;PhotoForge based on real user
            feedback—adding clearer instructions, improving mobile responsiveness, and keeping
            core document workflows fast and reliable.
          </p>

          <div className="border-t border-border/60 pt-6">
            <h2 className="text-xl font-semibold text-foreground">Get in Touch</h2>
            <p className="mt-2">
              Have a question, bug report, or feature request? Reach out anytime via our{' '}
              <a href="/contact/" className="text-primary hover:underline">
                Contact page
              </a>{' '}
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
