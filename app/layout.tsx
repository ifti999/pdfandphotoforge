import React from 'react'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

const FAVICON_SVG =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<defs>' +
      '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#3b82f6"/>' +
      '<stop offset="100%" stop-color="#2563eb"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<rect width="64" height="64" rx="16" fill="url(#g)"/>' +
      '<g fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' +
      '<polygon points="32 15 49 24 32 33 15 24 32 15"/>' +
      '<polyline points="15 32 32 41 49 32"/>' +
      '<polyline points="15 40 32 49 49 40"/>' +
      '</g>' +
      '</svg>',
  )

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pdfandphotoforge.com'),
  title: {
    default: 'PDF&PhotoForge — Free PDF & Image Tools',
    template: '%s | PDF&PhotoForge',
  },
  description:
    'Resize images, compress PDFs, convert Word to PDF and more. 100% free, and files are processed locally in your browser for maximum privacy.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'PDF&PhotoForge',
    title: 'PDF&PhotoForge — Free PDF & Image Tools',
    description:
      'Free browser-based PDF and image tools. Process your files privately without uploads or sign-ups.',
  },
  twitter: {
    card: 'summary',
    title: 'PDF&PhotoForge — Free PDF & Image Tools',
    description: 'Free private PDF and image tools for everyday tasks.',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: FAVICON_SVG, type: 'image/svg+xml' },
    ],
    shortcut: '/icon-light-32x32.png',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f9fc' },
    { media: '(prefers-color-scheme: dark)', color: '#11131b' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return React.createElement(
    'html',
    {
      lang: 'en',
      suppressHydrationWarning: true,
      className: geistSans.variable + ' ' + geistMono.variable,
    },
    React.createElement(
      'body',
      { className: 'antialiased' },
      React.createElement(Script, {
        async: true,
        src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9399903932595440',
        crossOrigin: 'anonymous',
        strategy: 'afterInteractive',
      }),
      React.createElement(
        ThemeProvider,
        {
          attribute: 'class',
          defaultTheme: 'system',
          enableSystem: true,
          disableTransitionOnChange: true,
        },
        children,
      ),
      process.env.NODE_ENV === 'production' ? React.createElement(Analytics, null) : null,
    ),
  )
}
