'use client'

import { useState } from 'react'
import { Check, Coffee, Copy, Lock, X } from 'lucide-react'
import { Logo } from './logo'

const UPI_ID = 'criftikhar07-1@okicici'
const UPI_PAY_URL = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent('PDFandPhotoForge')}&cu=INR`

export function SiteFooter() {
  const [showQR, setShowQR] = useState(false)
  const [copied, setCopied] = useState(false)

  function handleSupportClick(e: React.MouseEvent<HTMLAnchorElement>) {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    if (isMobile) {
      // Let the native <a href="upi://pay..."> link launch GPay / Paytm / PhonePe directly
      return
    }
    // On desktop laptops, prevent the upi:// link and open the QR code modal instead
    e.preventDefault()
    setShowQR(true)
  }

  async function copyUpiId() {
    try {
      await navigator.clipboard.writeText(UPI_ID)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Fallback handled by select-all text
    }
  }

  return (
    <footer className="border-t border-border/70 bg-card/50">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-10 text-center sm:px-6 lg:px-8">
        <a
          href={UPI_PAY_URL}
          onClick={handleSupportClick}
          className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-amber-400 px-6 py-2.5 text-sm font-bold text-amber-950 shadow-md shadow-amber-500/25 ring-1 ring-amber-500/40 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-105 hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Coffee
            className="size-4 transition-transform duration-300 group-hover:-rotate-12"
            aria-hidden="true"
          />
          Buy me a coffee (UPI / GPay)
        </a>

        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Lock className="size-4 shrink-0 text-success" aria-hidden="true" />
          100% Free - Files are processed locally in your browser for maximum privacy.
        </p>

        <div className="flex w-full flex-col items-center justify-between gap-4 border-t border-border/60 pt-5 sm:flex-row">
          <Logo />

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-5 text-xs text-muted-foreground"
          >
            <a href="/guides/" className="transition-colors hover:text-foreground">
              Guides
            </a>
            <a href="/about/" className="transition-colors hover:text-foreground">
              About Us
            </a>
            <a href="/privacy-policy/" className="transition-colors hover:text-foreground">
              Privacy Policy
            </a>
            <a href="/terms/" className="transition-colors hover:text-foreground">
              Terms of Use
            </a>
            <a href="/contact/" className="transition-colors hover:text-foreground">
              Contact
            </a>
          </nav>

          <p className="text-xs text-muted-foreground">
            {`©️ ${new Date().getFullYear()} PDF&PhotoForge`}
          </p>
        </div>
      </div>

      {showQR && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setShowQR(false)}
        >
          <div
            className="relative w-full max-w-xs rounded-2xl border border-border bg-card p-6 text-center shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowQR(false)}
              aria-label="Close"
              className="absolute top-3 right-3 rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>

            <h3 className="text-base font-semibold text-foreground">
              Support PDF&amp;PhotoForge
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Scan with Google Pay, PhonePe, Paytm, or any UPI app
            </p>

            <div className="mx-auto my-4 overflow-hidden rounded-xl border border-border bg-white p-2">
              <img
                src="/gpay-qr.jpeg"
                alt="Google Pay UPI QR Code"
                className="mx-auto h-52 w-52 object-contain"
              />
            </div>

            <div className="flex items-center justify-center gap-2 rounded-xl border border-border bg-muted/50 px-3 py-2">
              <span className="select-all text-xs font-medium text-primary">
                {UPI_ID}
              </span>
              <button
                type="button"
                onClick={copyUpiId}
                aria-label="Copy UPI ID"
                className="inline-flex items-center gap-1 rounded-lg bg-background px-2 py-1 text-[11px] font-semibold text-foreground shadow-xs hover:bg-accent"
              >
                {copied ? (
                  <>
                    <Check className="size-3 text-success" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  )
}
