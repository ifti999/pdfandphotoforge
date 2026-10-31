import { Megaphone } from 'lucide-react'
import { cn } from '@/lib/utils'

type AdSlotProps = {
  variant: 'leaderboard' | 'square'
  className?: string
}

const VARIANTS = {
  leaderboard: {
    size: '728 × 90',
    className: 'h-[72px] w-full max-w-[728px] sm:h-[90px] flex-row gap-3',
  },
  square: {
    size: '300 × 300',
    className: 'aspect-square w-full max-w-[300px] flex-col gap-2',
  },
} as const

export function AdSlot({ variant, className }: AdSlotProps) {
  const config = VARIANTS[variant]

  return (
    <aside
      aria-label="Advertisement"
      className={cn(
        'relative mx-auto flex items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-muted/60 text-muted-foreground',
        config.className,
        className,
      )}
    >
      {/* Replace this placeholder with your AdSense <ins class="adsbygoogle" /> unit. */}
      <span className="absolute top-1.5 left-2.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/70">
        Ad
      </span>
      <Megaphone className="size-4 shrink-0 opacity-60" aria-hidden="true" />
      <div
        className={cn(
          'flex',
          variant === 'square' ? 'flex-col items-center gap-1' : 'items-baseline gap-2',
        )}
      >
        <p className="text-sm font-medium">Advertisement Area (AdSense)</p>
        <p className="font-mono text-xs text-muted-foreground/70">{config.size}</p>
      </div>
    </aside>
  )
}
