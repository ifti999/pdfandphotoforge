export default function AboutUs() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-foreground">
      <a href="/" className="text-sm text-primary hover:underline">
        ← Back to Home
      </a>
      <h1 className="mt-4 text-3xl font-bold">About PDF&amp;PhotoForge</h1>

      <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
        <p>
          <strong className="text-foreground">PDF&amp;PhotoForge</strong> was built to provide fast, free, and private PDF and image tools without paywalls or mandatory sign-ups.
        </p>
        <h2 className="pt-2 text-xl font-semibold text-foreground">
          Why Choose PDF&amp;PhotoForge?
        </h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong className="text-foreground">100% Private:</strong> Files are processed directly in your browser and never leave your device.
          </li>
          <li>
            <strong className="text-foreground">Instant Speed:</strong> Zero upload or server queue wait times.
          </li>
          <li>
            <strong className="text-foreground">Completely Free:</strong> No daily file limits or subscriptions.
          </li>
        </ul>
      </div>
    </main>
  )
}
