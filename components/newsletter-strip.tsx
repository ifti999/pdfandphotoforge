'use client'

import { useId, useState, type FormEvent } from 'react'
import { ArrowRight, Check, FileText, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

// Replace with your real login route when authentication is added.
const LOGIN_URL = '#'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = 'idle' | 'submitting' | 'success'

export function NewsletterStrip() {
  const inputId = useId()
  const errorId = useId()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status !== 'idle') return
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    setError('')
    setStatus('submitting')
    window.setTimeout(() => setStatus('success'), 900)
  }

  const isSuccess = status === 'success'

  return (
    <section aria-labelledby={`${inputId}-label`} className="mx-auto w-full max-w-3xl">
      <form
        noValidate
        onSubmit={handleSubmit}
        className={cn(
          'group/strip flex flex-col gap-2 rounded-xl border bg-card p-2 shadow-xs transition-[border-color,box-shadow] duration-200 sm:flex-row sm:items-center',
          error
            ? 'border-destructive/60'
            : 'border-border focus-within:border-ring focus-within:shadow-[0_0_0_4px_color-mix(in_oklch,var(--ring)_18%,transparent)]',
        )}
      >
        <label
          id={`${inputId}-label`}
          htmlFor={inputId}
          className="flex shrink-0 items-center gap-2 px-2 pt-1 text-sm font-semibold text-foreground sm:pt-0"
        >
          <FileText
            className="size-4 text-primary transition-transform duration-200 group-focus-within/strip:-rotate-6"
            aria-hidden="true"
          />
          Get the Free Blueprint
        </label>

        <span aria-hidden="true" className="hidden h-6 w-px bg-border sm:block" />

        <input
          id={inputId}
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          disabled={status !== 'idle'}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => {
            setEmail(event.target.value)
            if (error) setError('')
          }}
          className="h-11 min-w-0 flex-1 rounded-lg bg-muted/60 px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground hover:bg-muted focus:bg-transparent disabled:opacity-60 sm:h-10 sm:bg-transparent sm:hover:bg-muted/60"
        />

        <button
          type="submit"
          disabled={status !== 'idle'}
          className={cn(
            'group/btn inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-all duration-150 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] disabled:cursor-default sm:h-10',
            isSuccess
              ? 'bg-emerald-600 text-white'
              : 'bg-foreground text-background hover:-translate-y-px hover:shadow-md hover:shadow-foreground/20 active:translate-y-0',
          )}
        >
          {status === 'idle' && (
            <>
              Get Instant Access
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
          {status === 'submitting' && (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          )}
          {isSuccess && (
            <>
              <Check className="size-4" aria-hidden="true" />
              {"You're in!"}
            </>
          )}
        </button>
      </form>

      <div className="mt-2 flex flex-col items-center justify-between gap-1 px-1 text-xs sm:flex-row">
        <p
          id={errorId}
          role="status"
          aria-live="polite"
          className={cn(error ? 'text-destructive' : 'text-muted-foreground')}
        >
          {error ||
            (isSuccess
              ? `Check ${email.trim()} for your blueprint.`
              : 'No spam. Unsubscribe anytime.')}
        </p>
        <a
          href={LOGIN_URL}
          className="rounded text-muted-foreground underline-offset-4 transition-colors outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          Already have an account?{' '}
          <span className="font-medium text-primary">Log in here</span>
        </a>
      </div>
    </section>
  )
}
