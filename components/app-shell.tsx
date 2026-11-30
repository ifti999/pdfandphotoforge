'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getTool } from '@/lib/tools'
import { ASMRStaticBackground } from '@/components/ui/asmr-background'
import { ParticleTextEffect } from '@/components/ui/particle-text-effect'
import { HomeView } from './home-view'
import { SiteFooter } from './site-footer'
import { SiteHeader, type CategoryFilter } from './site-header'

export function AppShell() {
  const router = useRouter()
  const [category, setCategory] = useState<CategoryFilter>('all')

  // Redirect legacy #tool-id links to their real SEO URLs
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash && getTool(hash)) {
      router.replace(`/tools/${hash}`)
    }
  }, [router])

  function openTool(id: string) {
    router.push(`/tools/${id}`)
    window.scrollTo({ top: 0 })
  }

  function goHome(nextCategory: CategoryFilter = 'all') {
    setCategory(nextCategory)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="relative flex min-h-dvh flex-col">
      <ASMRStaticBackground />
      <SiteHeader
        isHome={true}
        category={category}
        onNavigate={goHome}
        onSelectTool={openTool}
      />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6">
          <ParticleTextEffect />
        </div>
        <HomeView
          category={category}
          onCategoryChange={setCategory}
          onSelectTool={openTool}
        />
      </main>
      <SiteFooter />
    </div>
  )
}
