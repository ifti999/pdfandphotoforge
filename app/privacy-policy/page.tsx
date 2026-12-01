import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export default function PrivacyPolicy() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-primary/5 via-transparent to-transparent"
      />
      <SiteHeader
        isHome={false}
        category="all"
        onNavigate={() => { window.location.href = '/' }}
      />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14">
