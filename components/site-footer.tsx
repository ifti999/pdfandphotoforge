import { Lock } from 'lucide-react'
import { Logo } from './logo'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card/50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        <Logo />
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Lock className="size-4 shrink-0 text-success" aria-hidden="true" />
          {
            '100% Free - Files are processed locally in your browser for maximum privacy.'
          }
        </p>
        <p className="text-xs text-muted-foreground">
          {`© ${new Date().getFullYear()} PDF&PhotoForge`}
        </p>
      </div>
    </footer>
  )
}
