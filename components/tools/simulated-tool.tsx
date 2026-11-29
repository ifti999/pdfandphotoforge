'use client'

import { useState } from 'react'
import { ArrowRight, Check, Download, FileText, Plus, RefreshCw, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  downloadBlob,
  formatBytes,
  processToolFiles,
  type ProcessResult,
} from '@/lib/files'
import type { SimulatedConfig, Tool } from '@/lib/tools'
import { Button } from '@/components/ui/button'
import { FileDropzone } from './file-dropzone'
import { ProcessingView } from './processing-view'

type Phase = 'select' | 'processing' | 'done'

const TEXT_INPUT_TOOLS: Record<string, { label: string; placeholder: string }> = {
  'sign-pdf': { label: 'Your Signature Name', placeholder: 'e.g. Iftikhar Ahmad' },
  'watermark-pdf': { label: 'Custom Watermark Text (optional)', placeholder: 'e.g. CONFIDENTIAL' },
  'edit-pdf': { label: 'Annotation / Header Note', placeholder: 'Type text to stamp on page 1...' },
}

export function SimulatedTool({ tool, config }: { tool: Tool; config: SimulatedConfig }) {
  const [files, setFiles] = useState<File[]>([])
  const [phase, setPhase] = useState<Phase>('select')
  const [optionId, setOptionId] = useState(config.defaultOption ?? config.options?.at(0)?.id)
  const [customText, setCustomText] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [result, setResult] = useState<ProcessResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const totalSize = files.reduce((sum, file) => sum + file.size, 0)
  const needsMultiple = tool.id === 'merge-pdf' || tool.id === 'compare-pdf'
  const canProcess = files.length > 0 && (!needsMultiple || files.length >= 2)
  const textPrompt = TEXT_INPUT_TOOLS[tool.id]
  const isAiTool = tool.id === 'ai-summarizer' || tool.id === 'translate-pdf'

  function addFiles(next: File[]) {
    setError(null)
    setFiles((current) => (config.multiple ? [...current, ...next] : next))
  }

  function removeFile(index: number) {
    setFiles((current) => current.filter((_, i) => i !== index))
  }

  function reset() {
    setFiles([])
    setResult(null)
    setError(null)
    setPhase('select')
  }

  async function startProcessing() {
    setError(null)
    setPhase('processing')
    try {
      const processed = await processToolFiles({
        toolId: tool.id,
        files,
        optionId,
        customText,
        apiKey,
        outputSuffix: config.outputSuffix,
      })
      setResult(processed)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong processing your file.')
      setPhase('select')
    }
  }

  function download() {
    if (!result) return
    downloadBlob(result.blob, result.filename)
  }

  if (phase === 'processing') {
    return (
      <ProcessingView
        stageLabel={config.stageLabel}
        onComplete={() => {
          if (result) setPhase('done')
        }}
      />
    )
  }

  if (phase === 'done' && result) {
    const outputSize = result.blob.size
    const savedPct =
      tool.id === 'compress-pdf' && outputSize < totalSize
        ? Math.max(1, Math.round((1 - outputSize / totalSize) * 100))
        : null

    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-card px-6 py-14 text-center shadow-xs animate-in fade-in zoom-in-95 duration-300 sm:py-20">
        <span className="relative flex size-20 items-center justify-center">
          <span
            className="absolute inset-0 animate-ping rounded-full bg-success/20 [animation-iteration-count:1]"
            aria-hidden="true"
          />
          <span className="relative flex size-20 items-center justify-center rounded-full bg-success text-success-foreground shadow-lg shadow-success/30">
            <Check className="size-10" strokeWidth={3} aria-hidden="true" />
          </span>
        </span>
        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-foreground">
          {config.successTitle}
        </h2>
        <p className="mt-2 text-muted-foreground">Your file is ready to download.</p>

        {savedPct !== null ? (
          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-muted/60 px-6 py-4">
            <div>
              <p className="text-xs text-muted-foreground">Before</p>
              <p className="font-mono font-medium text-foreground line-through decoration-muted-foreground/50">
                {formatBytes(totalSize)}
              </p>
            </div>
            <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
            <div>
              <p className="text-xs text-muted-foreground">After</p>
              <p className="font-mono font-semibold text-foreground">{formatBytes(outputSize)}</p>
            </div>
            <span className="rounded-full bg-success/15 px-2.5 py-1 text-sm font-semibold text-success">
              -{savedPct}%
            </span>
          </div>
        ) : (
          <div className="mt-8 flex items-center gap-3 rounded-2xl bg-muted/60 px-5 py-3.5 text-left">
            <FileText className="size-5 text-primary" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-foreground">{result.filename}</p>
              <p className="text-xs text-muted-foreground">
                {formatBytes(outputSize)} · From {files.length} file{files.length > 1 ? 's' : ''}
              </p>
            </div>
          </div>
        )}

        {result.summaryText && (
          <div className="mt-6 max-h-60 w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-muted/40 p-4 text-left text-sm whitespace-pre-wrap text-foreground">
            {result.summaryText}
          </div>
        )}

        <Button
          onClick={download}
          className="mt-8 h-14 rounded-2xl px-8 text-base shadow-lg shadow-primary/25 hover:bg-primary/90"
        >
          <Download className="size-5" aria-hidden="true" />
          Download Processed File
        </Button>
        <Button variant="ghost" onClick={reset} className="mt-3 h-10 rounded-xl text-muted-foreground">
          <RefreshCw aria-hidden="true" />
          Start over
        </Button>
      </div>
    )
  }

  if (!files.length) {
    return (
      <FileDropzone
        accept={config.accept}
        acceptLabel={config.acceptLabel}
        multiple={config.multiple}
        onFiles={addFiles}
      />
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section aria-label="Selected files" className="flex flex-col gap-4">
        <ul className="flex flex-col gap-3">
          {files.map((file, index) => (
            <li
              key={file.name + '-' + index}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-xs animate-in fade-in slide-in-from-bottom-2"
            >
              <span className="flex h-14 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-[10px] font-bold uppercase text-primary">
                {file.name.split('.').pop()}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeFile(index)}
                aria-label={'Remove ' + file.name}
              >
                <X />
              </Button>
            </li>
          ))}
        </ul>
        {config.multiple && (
          <FileDropzone
            compact
            accept={config.accept}
            acceptLabel="Add more files"
            multiple
            onFiles={addFiles}
          />
        )}
        {!config.multiple && (
          <Button variant="outline" onClick={reset} className="h-10 self-start rounded-xl">
            <Plus aria-hidden="true" />
            Choose a different file
          </Button>
        )}
      </section>

      <section
        aria-label={tool.name + ' options'}
        className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 shadow-xs"
      >
        <div>
          <h2 className="font-semibold text-foreground">{config.optionsTitle ?? 'Ready to go'}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {config.options
              ? 'Choose how your file should be processed.'
              : files.length + ' file' + (files.length > 1 ? 's' : '') + ' selected · ' + formatBytes(totalSize)}
          </p>
        </div>

        {config.options && (
          <div role="radiogroup" aria-label={config.optionsTitle} className="flex flex-col gap-2.5">
            {config.options.map((item) => {
              const selected = item.id === optionId
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setOptionId(item.id)}
                  className={cn(
                    'flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                    selected
                      ? 'border-primary bg-accent/60 shadow-sm'
                      : 'border-border hover:border-primary/40',
                  )}
                >
                  <span
                    className={cn(
                      'flex size-5 shrink-0 items-center justify-center rounded-full border-2',
                      selected ? 'border-primary' : 'border-input',
                    )}
                  >
                    {selected && <span className="size-2.5 rounded-full bg-primary" />}
                  </span>
                  <span className="min-w-0 flex-1">
{item.label}
{item.description}

{item.quality && <QualityMeter level={item.quality} />}

)
})}

)}
{textPrompt && (
{textPrompt.label}
<input
type="text"
value={customText}
onChange={(e) => setCustomText(e.target.value)}
placeholder={textPrompt.placeholder}
className="h-10 rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-primary"
/>

)}
{isAiTool && (
Google Gemini API Key (Optional)
<input
type="password"
value={apiKey}
onChange={(e) => setApiKey(e.target.value)}
placeholder="AIza... (leave blank for basic mode)"
className="h-10 rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-primary"
/>
Runs locally in your browser; your key is never stored on a server.
)}
{needsMultiple && files.length < 2 && (
{tool.id === 'compare-pdf'
? 'Add a second PDF file to compare.'
: 'Add at least one more PDF to merge.'}
)}
{error && {error}}
{config.actionLabel}



)
}
function QualityMeter({ level }: { level: number }) {
return (
<span className="flex items-end gap-0.5" aria-label={'Quality ' + level + ' of 3'} role="img">
{Array.of(1, 2, 3).map((bar) => (
<span
key={bar}
className={cn(
'w-1.5 rounded-sm',
bar === 1 ? 'h-2' : bar === 2 ? 'h-3' : 'h-4',
bar <= level ? 'bg-primary' : 'bg-muted',
)}
/>
))}

)
}
