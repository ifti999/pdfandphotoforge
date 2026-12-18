'use client'

import { useRouter } from 'next/navigation'
import { ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { getTool } from '@/lib/tools'
import { ASMRStaticBackground } from '@/components/ui/asmr-background'
import { SiteHeader } from '@/components/site-header'
import { ToolWorkspace } from '@/components/tool-workspace'

export function ToolPageClient({ slug }: { slug: string }) {
  const router = useRouter()
  const tool = getTool(slug)

  if (!tool) return null

  function handleSelectTool(id: string) {
    router.push(`/tools/${id}/`)
    window.scrollTo({ top: 0 })
  }

  function handleHome() {
    router.push('/')
  }

  return (
    <>
      <ASMRStaticBackground />
      <SiteHeader
        isHome={false}
        category="all"
        onNavigate={handleHome}
        onSelectTool={handleSelectTool}
      />

      <main className="flex-1">
        <ToolWorkspace
          key={tool.id}
          tool={tool}
          onSelectTool={handleSelectTool}
          onHome={handleHome}
        />

        <section className="mx-auto max-w-4xl px-4 pb-4 pt-2 sm:px-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border/50 bg-card/40 p-4 backdrop-blur-xs">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <ShieldCheck className="size-4 text-primary" />
                100% Browser Private
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Files stay on your device—never uploaded to any server.
              </p>
            </div>

            <div className="rounded-xl border border-border/50 bg-card/40 p-4 backdrop-blur-xs">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Zap className="size-4 text-primary" />
                Instant Processing
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Runs locally in seconds with zero upload wait times.
              </p>
            </div>

            <div className="rounded-xl border border-border/50 bg-card/40 p-4 backdrop-blur-xs">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Sparkles className="size-4 text-primary" />
                Free &amp; Unlimited
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                No sign-ups, no watermarks, and no daily file limits.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
