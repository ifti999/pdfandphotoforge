import { Layers } from 'lucide-react'

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/30">
        <Layers className="size-4" aria-hidden="true" />
      </span>
      <span className="text-[15px] font-semibold tracking-tight text-foreground">
        PDF<span className="text-primary">&amp;</span>PhotoForge
      </span>
    </span>
  )
}
