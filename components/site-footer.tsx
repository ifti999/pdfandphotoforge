import { Coffee, Lock } from 'lucide-react'
import { Logo } from './logo'

// Replace with your PayPal or Buy Me a Coffee link.
const DONATION_URL = '#'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card/50">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-10 text-center sm:px-6 lg:px-8">
        <a
          href={DONATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-2.5 text-sm font-bold text-amber-950 shadow-md shadow-amber-500/25 ring-1 ring-amber-500/40 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-105 hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transform-none motion-reduce:transition-none"
        >
          <Coffee
            className="size-4 transition-transform duration-300 group-hover:-rotate-12"
            aria-hidden="true"
          />
          Buy me a coffee
        </a>

        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Lock className="size-4 shrink-0 text-success" aria-hidden="true" />
          {
            '100% Free - Files are processed locally in your browser for maximum privacy.'
          }
        </p>

        <div className="flex w-full flex-col items-center justify-between gap-3 border-t border-border/60 pt-5 sm:flex-row">
          <Logo />
          <p className="text-xs text-muted-foreground">
            {`© ${new Date().getFullYear()} PDF&PhotoForge`}
          </p>
        </div>
      </div>
    </footer>
  )
}
