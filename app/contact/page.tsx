export default function ContactUs() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-foreground">
      <a href="/" className="text-sm text-primary hover:underline">
        ← Back to Home
      </a>
      <h1 className="mt-4 text-3xl font-bold">Contact Us</h1>

      <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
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
  )
}
