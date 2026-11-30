export default function TermsOfUse() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-foreground">
      <a href="/" className="text-sm text-primary hover:underline">
        ← Back to Home
      </a>
      <h1 className="mt-4 text-3xl font-bold">Terms of Use</h1>
      <p className="mt-2 text-sm text-muted-foreground">Effective Date: November 2026</p>

      <div className="mt-6 space-y-6 leading-relaxed text-muted-foreground">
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
  )
}
