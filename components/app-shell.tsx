'use client'

import { useState, useSyncExternalStore } from 'react'
import { getTool } from '@/lib/tools'
import { HomeView } from './home-view'
import { SiteFooter } from './site-footer'
import { SiteHeader, type CategoryFilter } from './site-header'
import { ToolWorkspace } from './tool-workspace'

function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

const getHash = () => window.location.hash.replace('#', '')
const getServerHash = () => ''

export function AppShell() {
  const hash = useSyncExternalStore(subscribe, getHash, getServerHash)
  const [category, setCategory] = useState<CategoryFilter>('all')
  const activeTool = getTool(hash)

  function openTool(id: string) {
    window.location.hash = id
    window.scrollTo({ top: 0 })
  }

  function goHome(nextCategory: CategoryFilter = 'all') {
    setCategory(nextCategory)
    if (window.location.hash) {
      history.pushState(null, '', window.location.pathname)
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader
        isHome={!activeTool}
        category={category}
        onNavigate={goHome}
      />
      <main className="flex-1">
        {activeTool ? (
          <ToolWorkspace
            key={activeTool.id}
            tool={activeTool}
            onSelectTool={openTool}
            onHome={() => goHome('all')}
          />
        ) : (
          <HomeView
            category={category}
            onCategoryChange={setCategory}
            onSelectTool={openTool}
          />
        )}
      </main>
      <SiteFooter />
    </div>
  )
}
