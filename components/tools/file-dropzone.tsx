'use client'

import { useRef, useState, type DragEvent } from 'react'
import { CloudUpload, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getExtension } from '@/lib/files'
import { Button } from '@/components/ui/button'

type FileDropzoneProps = {
  accept: string[]
  acceptLabel: string
  multiple?: boolean
  onFiles: (files: File[]) => void
  compact?: boolean
}

export function FileDropzone({
  accept,
  acceptLabel,
  multiple,
  onFiles,
  compact,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleFiles(list: FileList | null) {
    if (!list?.length) return
    const all = Array.from(list)
    const valid = all.filter((file) => accept.includes(getExtension(file.name)))
    if (!valid.length) {
      setError(`Unsupported file type. Please choose ${accept.join(', ')} files.`)
      return
    }
    setError(
      valid.length < all.length
        ? `${all.length - valid.length} unsupported file(s) were skipped.`
        : null,
    )
    onFiles(multiple ? valid : valid.slice(0, 1))
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setDragging(false)
    handleFiles(event.dataTransfer.files)
  }

  return (
    <div>
      <div
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-card text-center transition-all',
          compact ? 'px-6 py-8' : 'px-6 py-16 sm:py-20',
          dragging
            ? 'scale-[1.01] border-primary bg-accent/60'
            : 'border-border hover:border-primary/50 hover:bg-accent/30',
        )}
      >
        <input
          ref={inputRef}
          type="file"
          className="sr-only"
          tabIndex={-1}
          accept={accept.join(',')}
          multiple={multiple}
          onChange={(event) => {
            handleFiles(event.target.files)
            event.target.value = ''
          }}
        />
        <span
          className={cn(
            'flex items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:-translate-y-1',
            compact ? 'size-12' : 'size-16',
          )}
        >
          <CloudUpload className={compact ? 'size-6' : 'size-8'} aria-hidden="true" />
        </span>
        <p className={cn('font-semibold text-foreground', compact ? 'mt-4' : 'mt-6 text-lg')}>
          {dragging ? 'Drop to upload' : multiple ? 'Drag & drop your files here' : 'Drag & drop your file here'}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">or</p>
        <Button
          type="button"
          size="lg"
          className="mt-3 h-11 rounded-xl px-6 text-sm shadow-md shadow-primary/20 hover:bg-primary/90"
          onClick={(event) => {
            event.stopPropagation()
            inputRef.current?.click()
          }}
        >
          {multiple ? 'Select files' : 'Select file'}
        </Button>
        <p className="mt-4 text-xs text-muted-foreground">{acceptLabel}</p>
        {!compact && (
          <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-success">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Files stay on your device
          </p>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
