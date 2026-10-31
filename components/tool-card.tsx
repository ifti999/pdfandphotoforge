import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Tool } from '@/lib/tools'

export function ToolIcon({ tool, size = 'md' }: { tool: Tool; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center',
        tool.category === 'pdf'
          ? 'bg-primary/10 text-primary'
          : 'bg-info/10 text-info',
        size === 'sm' && 'size-8 rounded-lg [&_svg]:size-4',
        size === 'md' && 'size-11 rounded-xl [&_svg]:size-5',
        size === 'lg' && 'size-12 rounded-2xl [&_svg]:size-6',
      )}
    >
      <tool.icon aria-hidden="true" />
    </span>
  )
}

export function ToolCard({
  tool,
  onSelect,
}: {
  tool: Tool
  onSelect: (id: string) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(tool.id)}
      className="group relative flex w-full flex-col rounded-2xl border border-border bg-card p-5 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="flex items-start justify-between">
        <ToolIcon tool={tool} />
        {tool.badge ? (
          <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground">
            {tool.badge}
          </span>
        ) : (
          <ArrowUpRight
            className="size-4 text-muted-foreground opacity-0 transition-all group-hover:opacity-100"
            aria-hidden="true"
          />
        )}
      </div>
      <h3 className="mt-5 font-semibold tracking-tight text-foreground">
        {tool.name}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {tool.description}
      </p>
      <span className="mt-auto pt-5 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        {'Open tool →'}
      </span>
    </button>
  )
}
