'use client'

import React, { useState } from 'react'
import { ArrowRight, Check, Download, FileText, Plus, RefreshCw, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { downloadBlob, formatBytes, processToolFiles, type ProcessResult } from '@/lib/files'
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
      const processed = await processToolFiles({ toolId: tool.id, files, optionId, customText, apiKey, outputSuffix: config.outputSuffix })
      setResult(processed)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong processing your file.')
      setPhase('select')
    }
  }

  function download() {
    if (result) downloadBlob(result.blob, result.filename)
  }

  if (phase === 'processing') {
    return <ProcessingView stageLabel={config.stageLabel} onComplete={() => { if (result) setPhase('done') }} />
  }

  if (phase === 'done' && result) {
    const outputSize = result.blob.size
    const savedPct = tool.id === 'compress-pdf' && outputSize < totalSize
      ? Math.max(1, Math.round((1 - outputSize / totalSize) * 100))
      : null

    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-card px-6 py-14 text-center shadow-xs sm:py-20">
        <Check className="size-16 text-success" />
        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-foreground">{config.successTitle}</h2>
        <p className="mt-2 text-muted-foreground">Your file is ready to download.</p>
        {savedPct !== null && <p className="mt-4 text-success">Saved {savedPct}%</p>}
        {result.summaryText && <pre className="mt-6 max-h-60 w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-muted/40 p-4 text-left text-sm whitespace-pre-wrap text-foreground">{result.summaryText}</pre>}
        <Button onClick={download} className="mt-8 h-14 rounded-2xl px-8"><Download className="size-5" />Download Processed File</Button>
        <Button variant="ghost" onClick={reset} className="mt-3 h-10 rounded-xl"><RefreshCw />Start over</Button>
      </div>
    )
  }

  if (!files.length) {
    return <FileDropzone accept={config.accept} acceptLabel={config.acceptLabel} multiple={config.multiple} onFiles={addFiles} />
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section aria-label="Selected files" className="flex flex-col gap-4">
        <ul className="flex flex-col gap-3">
          {files.map((file, index) => (
            <li key={file.name + '-' + index} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-xs">
              <span className="flex h-14 w-11 items-center justify-center rounded-lg border border-border bg-muted text-[10px] font-bold uppercase text-primary">{file.name.split('.').pop()}</span>
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-foreground">{file.name}</p><p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p></div>
              <Button variant="ghost" size="icon" onClick={() => removeFile(index)} aria-label={'Remove ' + file.name}><X /></Button>
            </li>
          ))}
        </ul>
        {config.multiple
          ? <FileDropzone compact accept={config.accept} acceptLabel="Add more files" multiple onFiles={addFiles} />
          : <Button variant="outline" onClick={reset} className="h-10 self-start rounded-xl"><Plus />Choose a different file</Button>}
      </section>

      <section aria-label={tool.name + ' options'} className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 shadow-xs">
        <div><h2 className="font-semibold text-foreground">{config.optionsTitle ?? 'Ready to go'}</h2></div>
        {config.options && (
          <div role="radiogroup" aria-label={config.optionsTitle} className="flex flex-col gap-2.5">
            {config.options.map((item) => {
              const selected = item.id === optionId
              return (
                <button key={item.id} type="button" role="radio" aria-checked={selected} onClick={() => setOptionId(item.id)} className={cn('flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all', selected ? 'border-primary bg-accent/60' : 'border-border hover:border-primary/40')}>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-foreground">{item.label}</span><span className="block text-xs text-muted-foreground">{item.description}</span></span>
                </button>
              )
            })}
          </div>
        )}
        {textPrompt && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-foreground">{textPrompt.label}</label>
            <input type="text" value={customText} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomText(e.target.value)} placeholder={textPrompt.placeholder} className="h-10 rounded-xl border border-input bg-background px-3 text-sm" />
          </div>
        )}
        {isAiTool && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-foreground">Google Gemini API Key (Optional)</label>
            <input type="password" value={apiKey} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setApiKey(e.target.value)} placeholder="AIza..." className="h-10 rounded-xl border border-input bg-background px-3 text-sm" />
          </div>
        )}
        {needsMultiple && files.length < 2 && <p className="text-sm text-muted-foreground">{tool.id === 'compare-pdf' ? 'Add a second PDF file to compare.' : 'Add at least one more PDF to merge.'}</p>}
        {error && <p className="text-sm font-medium text-destructive">{error}</p>}
        <Button onClick={startProcessing} disabled={!canProcess} className="mt-auto h-12 rounded-xl">{config.actionLabel}<ArrowRight className="size-5" /></Button>
      </section>
    </div>
  )
}
