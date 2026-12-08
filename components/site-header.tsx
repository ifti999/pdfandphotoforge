'use client'

import React, { useEffect, useRef, useState } from 'react'
import { ChevronDown, LayoutGrid, Menu, ShieldCheck, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getTool, type ToolCategory } from '@/lib/tools'
import { Logo } from './logo'
import { ThemeToggle } from './theme-toggle'

export type CategoryFilter = 'all' | ToolCategory

type SiteHeaderProps = {
  isHome?: boolean
  category?: CategoryFilter
  onNavigate?: (category: CategoryFilter) => void
  onSelectTool?: (id: string) => void
}

const DIRECT_LINKS = [
  { id: 'merge-pdf', label: 'MERGE PDF' },
  { id: 'split-pdf', label: 'SPLIT PDF' },
  { id: 'compress-pdf', label: 'COMPRESS PDF' },
]

const CONVERT_GROUPS = [
  {
    title: 'CONVERT TO PDF',
    ids: ['jpg-to-pdf', 'word-to-pdf', 'excel-to-pdf', 'scan-pdf'],
  },
  {
    title: 'CONVERT FROM PDF',
    ids: ['pdf-to-jpg', 'pdf-to-powerpoint'],
  },
]

const IMAGE_GROUPS = [
  {
    title: 'EDIT & OPTIMIZE IMAGES',
    ids: ['resize-image', 'compress-image-20kb-50kb'],
  },
  {
    title: 'IMAGE & PDF CONVERSION',
    ids: ['jpg-to-pdf', 'pdf-to-jpg', 'scan-pdf'],
  },
]

const ALL_TOOLS_GROUPS = [
  {
    title: 'ORGANIZE PDF',
    ids: ['merge-pdf', 'split-pdf', 'organize-pdf', 'rotate-pdf', 'crop-pdf'],
  },
  {
    title: 'OPTIMIZE & EDIT',
    ids: ['compress-pdf', 'edit-pdf', 'sign-pdf', 'watermark-pdf', 'page-numbers'],
  },
  {
    title: 'AI & SECURITY',
    ids: ['ai-summarizer', 'translate-pdf', 'compare-pdf', 'pdf-forms', 'protect-pdf'],
  },
  {
    title: 'IMAGE & CONVERT',
    ids: ['resize-image', 'compress-image-20kb-50kb', 'jpg-to-pdf', 'pdf-to-jpg', 'word-to-pdf', 'excel-to-pdf', 'pdf-to-powerpoint'],
  },
]

export function SiteHeader({
  isHome = false,
  category = 'all',
  onNavigate,
  onSelectTool,
}: SiteHeaderProps) {
  const [openMenu, setOpenMenu] = useState<'convert' | 'image' | 'all' | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLDivElement | null>(null)

  function navigateToCategory(nextCategory: CategoryFilter) {
    if (onNavigate) {
      onNavigate(nextCategory)
    } else {
      window.location.href = '/'
    }
  }

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  function openToolById(id: string) {
    setOpenMenu(null)
    setMobileOpen(false)
    if (onSelectTool) {
      onSelectTool(id)
    } else {
      window.location.href = `/tools/${id}/`
    }
  }

  function renderToolButton(id: string) {
    const tool = getTool(id)
    if (!tool) return null
    const Icon = tool.icon
    return React.createElement(
      'button',
      {
        key: id,
        type: 'button',
        onClick: () => openToolById(id),
        className:
          'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-semibold tracking-wide text-foreground transition-colors hover:bg-accent hover:text-primary',
      },
      React.createElement(
        'span',
        {
          className:
            'flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary',
        },
        React.createElement(Icon, { className: 'size-4', 'aria-hidden': 'true' }),
      ),
      React.createElement('span', { className: 'truncate' }, tool.name),
    )
  }

  return React.createElement(
    'header',
    {
      ref: navRef,
      className: 'sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl',
    },
    React.createElement(
      'div',
      {
        className:
          'mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8',
      },
      React.createElement(
        'button',
        {
          type: 'button',
          onClick: () => {
            setOpenMenu(null)
            setMobileOpen(false)
            navigateToCategory('all')
          },
          className:
            'shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
          'aria-label': 'PDF&PhotoForge home',
        },
        React.createElement(Logo, null),
      ),
      React.createElement(
        'nav',
        { 'aria-label': 'Main', className: 'hidden items-center gap-1 lg:flex' },
        DIRECT_LINKS.map((link) =>
          React.createElement(
            'button',
            {
              key: link.id,
              type: 'button',
              onClick: () => openToolById(link.id),
              className:
                'rounded-lg px-3 py-2 text-xs font-bold tracking-wider text-foreground transition-colors hover:bg-accent hover:text-primary',
            },
            link.label,
          ),
        ),
        React.createElement(
          'div',
          {
            className: 'relative',
            onMouseEnter: () => setOpenMenu('convert'),
            onMouseLeave: () => setOpenMenu(null),
          },
          React.createElement(
            'button',
            {
              type: 'button',
              onClick: () => setOpenMenu(openMenu === 'convert' ? null : 'convert'),
              'aria-expanded': openMenu === 'convert',
              className: cn(
                'inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold tracking-wider transition-colors hover:bg-accent hover:text-primary',
                openMenu === 'convert' ? 'bg-accent text-primary' : 'text-foreground',
              ),
            },
            'CONVERT PDF',
            React.createElement(ChevronDown, {
              className: cn(
                'size-3.5 transition-transform duration-200',
                openMenu === 'convert' ? 'rotate-180' : '',
              ),
              'aria-hidden': 'true',
            }),
          ),
          openMenu === 'convert'
            ? React.createElement(
                'div',
                {
                  className:
                    'absolute left-0 top-full w-[440px] pt-2 animate-in fade-in slide-in-from-top-1 duration-150',
                },
                React.createElement(
                  'div',
                  {
                    className:
                      'grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card p-4 shadow-xl',
                  },
                  CONVERT_GROUPS.map((group) =>
                    React.createElement(
                      'div',
                      { key: group.title, className: 'flex flex-col gap-1' },
                      React.createElement(
                        'p',
                        {
                          className:
                            'px-2.5 pb-1.5 text-[11px] font-bold tracking-wider text-muted-foreground',
                        },
                        group.title,
                      ),
                      group.ids.map((id) => renderToolButton(id)),
                    ),
                  ),
                ),
              )
            : null,
        ),
        React.createElement(
          'div',
          {
            className: 'relative',
            onMouseEnter: () => setOpenMenu('image'),
            onMouseLeave: () => setOpenMenu(null),
          },
          React.createElement(
            'button',
            {
              type: 'button',
              onClick: () => setOpenMenu(openMenu === 'image' ? null : 'image'),
              'aria-expanded': openMenu === 'image',
              className: cn(
                'inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold tracking-wider transition-colors hover:bg-accent hover:text-primary',
                openMenu === 'image' ? 'bg-accent text-primary' : 'text-foreground',
              ),
            },
            'IMAGE TOOLS',
            React.createElement(ChevronDown, {
              className: cn(
                'size-3.5 transition-transform duration-200',
                openMenu === 'image' ? 'rotate-180' : '',
              ),
              'aria-hidden': 'true',
            }),
          ),
          openMenu === 'image'
            ? React.createElement(
                'div',
                {
                  className:
                    'absolute left-0 top-full w-[460px] pt-2 animate-in fade-in slide-in-from-top-1 duration-150',
                },
                React.createElement(
                  'div',
                  {
                    className:
                      'grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card p-4 shadow-xl',
                  },
                  IMAGE_GROUPS.map((group) =>
                    React.createElement(
                      'div',
                      { key: group.title, className: 'flex flex-col gap-1' },
                      React.createElement(
                        'p',
                        {
                          className:
                            'px-2.5 pb-1.5 text-[11px] font-bold tracking-wider text-muted-foreground',
                        },
                        group.title,
                      ),
                      group.ids.map((id) => renderToolButton(id)),
                    ),
                  ),
                ),
              )
            : null,
        ),
        React.createElement(
          'div',
          {
            className: 'relative',
            onMouseEnter: () => setOpenMenu('all'),
            onMouseLeave: () => setOpenMenu(null),
          },
          React.createElement(
            'button',
            {
              type: 'button',
              onClick: () => setOpenMenu(openMenu === 'all' ? null : 'all'),
              'aria-expanded': openMenu === 'all',
className: cn(
'inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold tracking-wider transition-colors hover:bg-accent hover:text-primary',
openMenu === 'all' ? 'bg-accent text-primary' : 'text-foreground',
),
},
'ALL TOOLS',
React.createElement(ChevronDown, {
className: cn(
'size-3.5 transition-transform duration-200',
openMenu === 'all' ? 'rotate-180' : '',
),
'aria-hidden': 'true',
}),
),
openMenu === 'all'
? React.createElement(
'div',
{
className:
'absolute right-0 top-full w-[780px] pt-2 animate-in fade-in slide-in-from-top-1 duration-150',
},
React.createElement(
'div',
{
className:
'grid grid-cols-4 gap-4 rounded-2xl border border-border bg-card p-5 shadow-xl',
},
ALL_TOOLS_GROUPS.map((group) =>
React.createElement(
'div',
{ key: group.title, className: 'flex flex-col gap-1' },
React.createElement(
'p',
{
className:
'px-2.5 pb-1.5 text-[11px] font-bold tracking-wider text-muted-foreground',
},
group.title,
),
group.ids.map((id) => renderToolButton(id)),
),
),
),
)
: null,
),
),
React.createElement(
'div',
{ className: 'flex items-center gap-2' },
React.createElement(
'span',
{
className:
'hidden items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-xs font-medium text-success xl:inline-flex',
},
React.createElement(ShieldCheck, { className: 'size-3.5', 'aria-hidden': 'true' }),
'Local processing',
),
!isHome
? React.createElement(
'button',
{
type: 'button',
onClick: () => navigateToCategory('all'),
className:
'inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted lg:hidden',
},
React.createElement(LayoutGrid, { className: 'size-3.5', 'aria-hidden': 'true' }),
'All Tools',
)
: null,
React.createElement(ThemeToggle, null),
React.createElement(
'button',
{
type: 'button',
onClick: () => setMobileOpen(!mobileOpen),
'aria-label': 'Toggle tools menu',
'aria-expanded': mobileOpen,
className:
'inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-muted lg:hidden',
},
mobileOpen
? React.createElement(X, { className: 'size-4' })
: React.createElement(Menu, { className: 'size-4' }),
),
),
),
mobileOpen
? React.createElement(
'div',
{
className:
'max-h-[80vh] overflow-y-auto border-t border-border bg-card px-4 py-4 shadow-xl lg:hidden',
},
React.createElement(
'div',
{ className: 'grid gap-5 sm:grid-cols-2' },
ALL_TOOLS_GROUPS.map((group) =>
React.createElement(
'div',
{ key: group.title, className: 'flex flex-col gap-1' },
React.createElement(
'p',
{
className:
'px-2.5 pb-1 text-[11px] font-bold tracking-wider text-muted-foreground',
},
group.title,
),
group.ids.map((id) => renderToolButton(id)),
),
),
),
)
: null,
)
}
