'use client'

import { useState } from 'react'
import { Infinity as InfinityIcon, Search, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TOOLS } from '@/lib/tools'
import type { CategoryFilter } from './site-header'
import { ToolCard } from './tool-card'
import { AdSlot } from './ad-slot'
import { NewsletterStrip } from './newsletter-strip'

const FILTERS: { label: string; value: CategoryFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'PDF', value: 'pdf' },
  { label: 'Image', value: 'image' },
]

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Private by design',
    text: 'Your files never leave your device. Everything runs in your browser.',
  },
  {
    icon: Zap,
    title: 'Instant results',
    text: 'No uploads, no queues. Processing starts the moment you click.',
  },
  {
    icon: InfinityIcon,
    title: 'Free, no limits',
    text: 'No sign-up, no watermarks, and no daily usage caps.',
  },
]

type HomeViewProps = {
  category: CategoryFilter
  onCategoryChange: (category: CategoryFilter) => void
  onSelectTool: (id: string) => void
}

export function HomeView({
  category,
  onCategoryChange,
  onSelectTool,
}: HomeViewProps) {
  const [query, setQuery] = useState('')
  const normalized = query.trim().toLowerCase()
  const tools = TOOLS.filter(
    (tool) =>
      (category === 'all' || tool.category === category) &&
      (!normalized ||
        tool.name.toLowerCase().includes(normalized) ||
        tool.description.toLowerCase().includes(normalized)),
  )

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <AdSlot variant="leaderboard" />
      </div>
      <section className="relative mx-auto max-w-3xl px-4 pt-12 pb-10 text-center sm:px-6 sm:pt-16">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">
          <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
          Free · Private · Lightning fast
        </span>
        <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Every tool you need for{' '}
          <span className="text-primary">PDFs &amp; photos</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Resize, compress, convert and organize your files in seconds — right
          in your browser, with nothing to install.
        </p>
      </section>

      <section
        aria-labelledby="tools-heading"
        className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
      >
        <h2 id="tools-heading" className="sr-only">
          All tools
        </h2>
        <div className="mb-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter tools by category"
            className="inline-flex self-center rounded-full border border-border bg-card p-1 sm:self-auto"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={category === filter.value}
                onClick={() => onCategoryChange(filter.value)}
                className={cn(
                  'rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                  category === filter.value
                    ? 'bg-foreground text-background'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <label className="relative block sm:w-72">
            <span className="sr-only">Search tools</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search tools..."
              className="h-10 w-full rounded-full border border-input bg-card pr-4 pl-10 text-sm text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
            />
          </label>
        </div>

        {tools.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((tool) => (
              <li key={tool.id} className="flex">
                <ToolCard tool={tool} onSelect={onSelectTool} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
            {`No tools match "${query}".`}
          </div>
        )}

        <ul className="mt-16 grid gap-6 border-t border-border pt-12 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <feature.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-medium text-foreground">{feature.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {feature.text}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 border-t border-border pt-12">
          <NewsletterStrip />
        </div>
      </section>
    </div>
  )
}
