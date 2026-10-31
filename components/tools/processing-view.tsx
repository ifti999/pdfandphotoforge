'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, LoaderCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const DURATION = 3000

type ProcessingViewProps = {
  stageLabel: string
  onComplete: () => void
}

export function ProcessingView({ stageLabel, onComplete }: ProcessingViewProps) {
  const [progress, setProgress] = useState(0)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION)
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
      setProgress(eased)
      if (t < 1) frame = requestAnimationFrame(tick)
      else onCompleteRef.current()
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  const stages = ['Processing file...', stageLabel, 'Finalizing...']
  const stageIndex = progress < 0.4 ? 0 : progress < 0.88 ? 1 : 2
  const percent = Math.round(progress * 100)
  const circumference = 2 * Math.PI * 52

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center rounded-2xl border border-border bg-card px-6 py-14 text-center shadow-xs sm:py-20"
    >
      <div className="relative size-36">
        <div className="absolute inset-4 animate-pulse rounded-full bg-primary/10 blur-xl" aria-hidden="true" />
        <svg viewBox="0 0 120 120" className="relative size-full -rotate-90" aria-hidden="true">
          <circle cx="60" cy="60" r="52" fill="none" strokeWidth="8" className="stroke-muted" />
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            className="stroke-primary"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-mono text-2xl font-semibold text-foreground">
          {`${percent}%`}
        </span>
      </div>

      <p className="mt-8 text-lg font-semibold text-foreground">{stages[stageIndex]}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Hang tight — this happens right on your device.
      </p>

      <div className="mt-8 h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ol className="mt-8 flex flex-col gap-2.5 text-left text-sm sm:flex-row sm:gap-6">
        {stages.map((stage, index) => {
          const done = index < stageIndex
          const current = index === stageIndex
          return (
            <li
              key={stage}
              className={cn(
                'flex items-center gap-2',
                done || current ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              <span
                className={cn(
                  'flex size-5 items-center justify-center rounded-full',
                  done && 'bg-success text-success-foreground',
                  current && 'bg-primary/15 text-primary',
                  !done && !current && 'bg-muted',
                )}
              >
                {done ? (
                  <Check className="size-3" aria-hidden="true" />
                ) : current ? (
                  <LoaderCircle className="size-3 animate-spin" aria-hidden="true" />
                ) : null}
              </span>
              {stage.replace('...', '')}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
