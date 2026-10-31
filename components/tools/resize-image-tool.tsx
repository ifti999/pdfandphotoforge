'use client'

import { useEffect, useRef, useState } from 'react'
import { CircleCheck, Download, Link2, Link2Off, LoaderCircle, RefreshCw, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { downloadBlob, formatBytes, getBaseName } from '@/lib/files'
import { Button } from '@/components/ui/button'
import { FileDropzone } from './file-dropzone'

const MAX_DIMENSION = 10000
const PRESETS = [25, 50, 75, 100]

type LoadedImage = {
  file: File
  url: string
  element: HTMLImageElement
  width: number
  height: number
}

type ResizeResult = { filename: string; size: number; width: number; height: number }

function parseDimension(value: string) {
  const number = Number(value)
  return Number.isInteger(number) && number >= 1 && number <= MAX_DIMENSION ? number : null
}

function stepDownSource(image: HTMLImageElement, targetW: number, targetH: number) {
  let source: CanvasImageSource = image
  let width = image.naturalWidth
  let height = image.naturalHeight
  while (width / 2 >= targetW && height / 2 >= targetH) {
    const step = document.createElement('canvas')
    step.width = Math.round(width / 2)
    step.height = Math.round(height / 2)
    const ctx = step.getContext('2d')
    if (!ctx) break
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(source, 0, 0, step.width, step.height)
    source = step
    width = step.width
    height = step.height
  }
  return source
}

export function ResizeImageTool() {
  const [image, setImage] = useState<LoadedImage | null>(null)
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [lockRatio, setLockRatio] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [result, setResult] = useState<ResizeResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const urlRef = useRef<string | null>(null)

  useEffect(() => () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
  }, [])

  function loadFile([file]: File[]) {
    const url = URL.createObjectURL(file)
    const element = new Image()
    element.onload = () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
      urlRef.current = url
      setImage({ file, url, element, width: element.naturalWidth, height: element.naturalHeight })
      setWidth(String(element.naturalWidth))
      setHeight(String(element.naturalHeight))
      setResult(null)
      setError(null)
    }
    element.onerror = () => {
      URL.revokeObjectURL(url)
      setError('This image could not be read. Please try another file.')
    }
    element.src = url
  }

  function reset() {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = null
    setImage(null)
    setResult(null)
    setError(null)
  }

  if (!image) {
    return (
      <div>
        <FileDropzone
          accept={['.jpg', '.jpeg', '.png']}
          acceptLabel="JPG or PNG images · processed entirely in your browser"
          onFiles={loadFile}
        />
        {error && (
          <p role="alert" className="mt-3 text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
    )
  }

  const ratio = image.width / image.height
  const targetW = parseDimension(width)
  const targetH = parseDimension(height)
  const valid = targetW !== null && targetH !== null
  const scale = targetW ? Math.round((targetW / image.width) * 100) : null

  function handleWidth(value: string) {
    setWidth(value)
    setResult(null)
    const next = parseDimension(value)
    if (lockRatio && next) setHeight(String(Math.max(1, Math.round(next / ratio))))
  }

  function handleHeight(value: string) {
    setHeight(value)
    setResult(null)
    const next = parseDimension(value)
    if (lockRatio && next) setWidth(String(Math.max(1, Math.round(next * ratio))))
  }

  function applyPreset(percent: number) {
    setResult(null)
    setWidth(String(Math.max(1, Math.round((image!.width * percent) / 100))))
    setHeight(String(Math.max(1, Math.round((image!.height * percent) / 100))))
  }

  function toggleLock(checked: boolean) {
    setLockRatio(checked)
    if (checked && targetW) setHeight(String(Math.max(1, Math.round(targetW / ratio))))
  }

  function resizeAndDownload() {
    if (!image || !targetW || !targetH) return
    setProcessing(true)
    setError(null)
    const mime = image.file.type === 'image/png' ? 'image/png' : 'image/jpeg'
    const extension = mime === 'image/png' ? 'png' : 'jpg'

    requestAnimationFrame(() => {
      const canvas = document.createElement('canvas')
      canvas.width = targetW
      canvas.height = targetH
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        setProcessing(false)
        setError('Your browser does not support canvas rendering.')
        return
      }
      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, targetW, targetH)
      }
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(stepDownSource(image.element, targetW, targetH), 0, 0, targetW, targetH)
      canvas.toBlob(
        (blob) => {
          setProcessing(false)
          if (!blob) {
            setError('Something went wrong while resizing. Please try again.')
            return
          }
          const filename = `${getBaseName(image.file.name)}-${targetW}x${targetH}.${extension}`
          downloadBlob(blob, filename)
          setResult({ filename, size: blob.size, width: targetW, height: targetH })
        },
        mime,
        0.92,
      )
    })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section
        aria-label="Image preview"
        className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{image.file.name}</p>
            <p className="text-xs text-muted-foreground">
              {`${image.width} × ${image.height} px · ${formatBytes(image.file.size)}`}
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={reset} aria-label="Remove image">
            <X />
          </Button>
        </div>
        <div className="flex min-h-72 flex-1 items-center justify-center bg-[repeating-conic-gradient(var(--muted)_0_25%,transparent_0_50%)] bg-[length:20px_20px] p-6 sm:min-h-96">
          {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
          <img
            src={image.url}
            alt={`Preview of ${image.file.name}`}
            className="max-h-[28rem] max-w-full rounded-lg object-contain shadow-lg"
          />
        </div>
      </section>

      <section
        aria-label="Resize settings"
        className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 shadow-xs"
      >
        <div>
          <h2 className="font-semibold text-foreground">Resize settings</h2>
          <p className="mt-1 text-sm text-muted-foreground">Set your exact output size in pixels.</p>
        </div>

        <div className="flex items-end gap-2">
          <DimensionInput id="resize-width" label="Width (px)" value={width} onChange={handleWidth} />
          <span
            className={cn(
              'mb-2.5 flex size-6 shrink-0 items-center justify-center',
              lockRatio ? 'text-primary' : 'text-muted-foreground',
            )}
            aria-hidden="true"
          >
            {lockRatio ? <Link2 className="size-4" /> : <Link2Off className="size-4" />}
          </span>
          <DimensionInput id="resize-height" label="Height (px)" value={height} onChange={handleHeight} />
        </div>

        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-border px-3.5 py-3 transition-colors hover:bg-muted/50">
          <input
            type="checkbox"
            checked={lockRatio}
            onChange={(event) => toggleLock(event.target.checked)}
            className="size-4 rounded accent-primary"
          />
          <span className="flex-1">
            <span className="block text-sm font-medium text-foreground">Aspect Ratio Lock</span>
            <span className="block text-xs text-muted-foreground">Keep original proportions</span>
          </span>
        </label>

        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Quick scale
          </p>
          <div className="grid grid-cols-4 gap-2">
            {PRESETS.map((percent) => (
              <button
                key={percent}
                type="button"
                onClick={() => applyPreset(percent)}
                className={cn(
                  'rounded-lg border py-2 text-sm font-medium transition-colors',
                  scale === percent && lockRatio
                    ? 'border-primary bg-accent text-accent-foreground'
                    : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground',
                )}
              >
                {`${percent}%`}
              </button>
            ))}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 rounded-xl bg-muted/60 p-3.5 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">Original</dt>
            <dd className="font-mono text-foreground">{`${image.width}×${image.height}`}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">New size</dt>
            <dd className="font-mono text-foreground">
              {valid ? `${targetW}×${targetH}` : '—'}
            </dd>
          </div>
        </dl>

        {!valid && (
          <p role="alert" className="-mt-3 text-sm text-destructive">
            {`Enter whole numbers between 1 and ${MAX_DIMENSION.toLocaleString()}.`}
          </p>
        )}
        {error && (
          <p role="alert" className="-mt-3 text-sm text-destructive">
            {error}
          </p>
        )}

        <div className="mt-auto flex flex-col gap-3">
          {result && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-success/30 bg-success/10 p-3.5"
            >
              <CircleCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
              <div className="min-w-0 text-sm">
                <p className="font-medium text-foreground">Image resized &amp; downloaded</p>
                <p className="truncate text-muted-foreground">
                  {`${result.filename} · ${formatBytes(result.size)}`}
                </p>
              </div>
            </div>
          )}
          <Button
            onClick={resizeAndDownload}
            disabled={!valid || processing}
            className="h-12 rounded-xl text-base shadow-md shadow-primary/20 hover:bg-primary/90"
          >
            {processing ? (
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="size-5" aria-hidden="true" />
            )}
            {processing ? 'Resizing...' : 'Resize & Download'}
          </Button>
          <Button variant="outline" onClick={reset} className="h-10 rounded-xl">
            <RefreshCw aria-hidden="true" />
            Choose another image
          </Button>
        </div>
      </section>
    </div>
  )
}

function DimensionInput({
  id,
  label,
  value,
  onChange,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="flex-1">
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={1}
        max={MAX_DIMENSION}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-xl border border-input bg-background px-3 font-mono text-sm text-foreground outline-none transition-shadow focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
      />
    </div>
  )
}
