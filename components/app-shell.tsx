```ts
'use client'

import React, { useState, useSyncExternalStore } from 'react'
import { getTool } from '@/lib/tools'
import { ASMRStaticBackground } from '@/components/ui/asmr-background'
import { ParticleTextEffect } from '@/components/ui/particle-text-effect'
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

  return React.createElement(
    'div',
    { className: 'relative flex min-h-dvh flex-col' },
    React.createElement(ASMRStaticBackground, null),
    React.createElement(SiteHeader, {
      isHome: !activeTool,
      category: category,
      onNavigate: goHome,
      onSelectTool: openTool,
    }),
    React.createElement(
      'main',
      { className: 'flex-1' },
      activeTool
        ? React.createElement(ToolWorkspace, {
            key: activeTool.id,
            tool: activeTool,
            onSelectTool: openTool,
            onHome: () => goHome('all'),
          })
        : React.createElement(
            React.Fragment,
            null,
            React.createElement(
              'div',
              { className: 'mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6' },
              React.createElement(ParticleTextEffect, null),
            ),
            React.createElement(HomeView, {
              category: category,
              onCategoryChange: setCategory,
              onSelectTool: openTool,
            }),
          ),
    ),
    React.createElement(SiteFooter, null),
  )
}
