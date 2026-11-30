'use client'

import { ArrowLeft, ChevronRight, LayoutGrid } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TOOLS, type Tool } from '@/lib/tools'
import { ToolIcon } from './tool-card'
import { AdSlot } from './ad-slot'
import { ResizeImageTool } from './tools/resize-image-tool'
import { CompressImageTool } from './tools/compress-image-tool'
import { SimulatedTool } from './tools/simulated-tool'

type ToolWorkspaceProps = {
  tool: Tool
  onSelectTool: (id: string) => void
  onHome: () => void
}

const GROUPS = [
  { label: 'PDF tools', category: 'pdf' },
  { label: 'Image tools', category: 'image' },
] as const

export function ToolWorkspace({ tool, onSelectTool, onHome }: ToolWorkspaceProps) {
  return (
    <div className="mx-auto flex max-w-screen-2xl gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <aside className="hidden w-60 shrink-0 lg:block">
        <nav aria-label="Tools" className="sticky top-24 flex flex-col gap-6">
          <button
            type="button"
            onClick={onHome}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <LayoutGrid className="size-4 text-muted-foreground" aria-hidden="true" />
            All Tools
          </button>
          {GROUPS.map((group) => (
            <div key={group.category}>
              <p className="px-3 pb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {group.label}
              </p>
              <ul className="flex flex-col gap-0.5">
                {TOOLS.filter((t) => t.category === group.category).map((item) => {
                  const active = item.id === tool.id
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onSelectTool(item.id)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors',
                          active
                            ? 'bg-accent font-medium text-accent-foreground'
                            : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                        )}
                      >
                        <item.icon className="size-4" aria-hidden="true" />
                        {item.name}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm">
          <button
            type="button"
            onClick={onHome}
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 lg:hidden" aria-hidden="true" />
            All Tools
          </button>
          <ChevronRight className="size-3.5 text-muted-foreground/60" aria-hidden="true" />
          <span className="font-medium text-foreground" aria-current="page">
            {tool.name}
          </span>
        </nav>

        <header className="mb-8 flex items-start gap-4">
          <ToolIcon tool={tool} size="lg" />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {tool.name}
            </h1>
            <p className="mt-1.5 max-w-2xl text-pretty text-muted-foreground">
              {tool.description}
            </p>
          </div>
        </header>

        {tool.kind === 'resize' ? (
          <ResizeImageTool />
        ) : tool.kind === 'compress-image' ? (
          <CompressImageTool />
        ) : (
          tool.simulated && <SimulatedTool tool={tool} config={tool.simulated} />
        )}

        <AdSlot variant="square" className="mt-10 xl:hidden" />
      </div>

      <div className="hidden w-[300px] shrink-0 xl:block">
        <div className="sticky top-24">
          <AdSlot variant="square" />
        </div>
      </div>
    </div>
  )
}
