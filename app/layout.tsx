import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import Script from 'next/script'
import './globals.css'

const geistSans = Geist({ 
  subsets: ['latin'], 
  variable: '--font-geist-sans' 
})

const geistMono = Geist_Mono({ 
  subsets: ['latin'], 
  variable: '--font-geist-mono', 
})

export const metadata: Metadata = {
  title: 'PDF&PhotoForge — Free PDF & Image Tools',
  description: 'Resize images, compress PDFs, convert Word to PDF and more. 100% free, and files are processed locally in your browser for maximum privacy.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '--font-geist-mono' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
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
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        {/* Only runs AdSense in true production environments so it doesn't break your v0 preview canvas */}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script
              async
              src="https://googlesyndication.com"
              crossOrigin="anonymous"
              strategy="afterInteractive"
            />
            <Script id="adsense-init" strategy="afterInteractive">
              {`(window.adsbygoogle = window.adsbygoogle || []).push({});`}
            </Script>
          </>
        )}

        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

