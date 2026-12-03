'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function RotatePdfRedirectPage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/tools/rotate-pdf/')
  }, [router])

  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-lg font-semibold">Redirecting to Rotate PDF...</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        If you are not redirected automatically,{' '}
        <a href="/tools/rotate-pdf/" className="underline">
          open Rotate PDF here
        </a>
        .
      </p>
    </main>
  )
}
