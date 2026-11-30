'use client'

import { useRouter } from 'next/navigation'
import { ChevronDown, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { TOOLS, getTool } from '@/lib/tools'
import { ASMRStaticBackground } from '@/components/ui/asmr-background'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ToolWorkspace } from '@/components/tool-workspace'

export function ToolPageClient({ slug }: { slug: string }) {
  const router = useRouter()
  const tool = getTool(slug)

  if (!tool) return null

  const relatedTools = TOOLS.filter(
    (t) => t.category === tool.category && t.id !== tool.id,
  ).slice(0, 6)

  function handleSelectTool(id: string) {
    router.push(`/tools/${id}`)
    window.scrollTo({ top: 0 })
  }

  function handleHome() {
    router.push('/')
  }

  return (
    <div className="relative flex min-h-dvh flex-col">
      <ASMRStaticBackground />
      <SiteHeader
        isHome={false}
        category="all"
        onNavigate={handleHome}
        onSelectTool={handleSelectTool}
      />

      <main className="flex-1">
        {/* Your exact existing ToolWorkspace — 100% unchanged */}
        <ToolWorkspace
          key={tool.id}
          tool={tool}
          onSelectTool={handleSelectTool}
          onHome={handleHome}
        />

        {/* Sleek, compact 3-card strip + collapsible FAQs */}
        <section className="mx-auto max-w-4xl space-y-6 px-4 pb-14 pt-4 sm:px-6">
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

          <div className="rounded-xl border border-border/50 bg-card/40 p-5 backdrop-blur-xs">
            <h2 className="text-sm font-semibold text-foreground">
              About {tool.name} &amp; FAQs
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {tool.description} Select your file above, choose your preferred settings, and download your processed file instantly right inside your browser.
            </p>

            <div className="mt-4 divide-y divide-border/50 border-t border-border/50 text-xs">
              <details className="group py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-foreground">
                  Is {tool.name} safe for private documents?
                  <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Yes. All processing runs 100% locally inside your web browser. Your files never leave your phone or computer.
                </p>
              </details>

              <details className="group py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-foreground">
                  Does {tool.name} work on mobile and slow internet?
                  <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Yes. Once the page loads, all processing happens offline on your device without uploading heavy files.
                </p>
              </details>
            </div>

            {relatedTools.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/50 pt-4">
                <span className="text-xs text-muted-foreground">More tools:</span>
                {relatedTools.map((rel) => (
                  <a
                    key={rel.id}
                    href={`/tools/${rel.id}/`}
                    className="rounded-full border border-border/60 bg-background/50 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                  >
                    {rel.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
