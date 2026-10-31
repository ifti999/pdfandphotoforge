'use client'

import { LayoutGrid, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ToolCategory } from '@/lib/tools'
import { Logo } from './logo'
import { ThemeToggle } from './theme-toggle'

export type CategoryFilter = 'all' | ToolCategory

const NAV_ITEMS: { label: string; value: CategoryFilter }[] = [
  { label: 'All Tools', value: 'all' },
  { label: 'PDF Tools', value: 'pdf' },
  { label: 'Image Tools', value: 'image' },
]

type SiteHeaderProps = {
  isHome: boolean
  category: CategoryFilter
  onNavigate: (category: CategoryFilter) => void
}

export function SiteHeader({ isHome, category, onNavigate }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('all')}
          className="rounded-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-label="PDF&PhotoForge home"
        >
          <Logo />
        </button>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
            {NAV_ITEMS.map((item) => {
              const active = isHome && category === item.value
              return (
                <li key={item.value}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.value)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                      active
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-xs font-medium text-success lg:inline-flex">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Local processing
          </span>
          {!isHome && (
            <button
              type="button"
              onClick={() => onNavigate('all')}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted md:hidden"
            >
              <LayoutGrid className="size-4" aria-hidden="true" />
              All Tools
            </button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
