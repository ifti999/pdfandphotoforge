'use client'

import React, { useRef, useState } from 'react'
import { ArrowRight, Check, Download, Eraser, ImagePlus, PenTool, Plus, RefreshCw, Type, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { downloadBlob, formatBytes, processToolFiles, type ProcessResult } from '@/lib/files'
import type { SimulatedConfig, Tool } from '@/lib/tools'
import { Button } from '@/components/ui/button'
import { FileDropzone } from './file-dropzone'
import { ProcessingView } from './processing-view'

type Phase = 'select' | 'processing' | 'done'
type SignMode = 'draw' | 'upload' | 'type'

const TEXT_INPUT_TOOLS: Record<string, { label: string; placeholder: string }> = {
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

  const [signMode, setSignMode] = useState<SignMode>('draw')
  const [typedSignature, setTypedSignature] = useState('')
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const totalSize = files.reduce((sum, file) => sum + file.size, 0)
  const needsMultiple = tool.id === 'merge-pdf' || tool.id === 'compare-pdf'
  const canProcess = files.length > 0 && (!needsMultiple || files.length >= 2)
  const textPrompt = TEXT_INPUT_TOOLS[tool.id]
  const isAiTool = tool.id === 'ai-summarizer' || tool.id === 'translate-pdf'

  function getCanvasCoords(e: React.MouseEvent | React.TouchEvent) {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height),
    }
  }

  function startDraw(e: React.MouseEvent | React.TouchEvent) {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    setIsDrawing(true)
    const { x, y } = getCanvasCoords(e)
    ctx.strokeStyle = '#0f172a'
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  function draw(e: React.MouseEvent | React.TouchEvent) {
    if (!isDrawing) return
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    const { x, y } = getCanvasCoords(e)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  function stopDraw() {
    if (!isDrawing) return
    setIsDrawing(false)
    if (canvasRef.current) {
      setCustomText(canvasRef.current.toDataURL('image/png'))
    }
  }

  function clearCanvas() {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      setCustomText('')
    }
  }

  function handleSignatureUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target as HTMLInputElement
    const file = input.files?.[0]
    if (!file) return

    const objectUrl = window.URL.createObjectURL(file)
    const img = new window.Image()
    img.onload = () => {
      const offscreen = document.createElement('canvas')
      offscreen.width = img.width
      offscreen.height = img.height
      const ctx = offscreen.getContext('2d')
      if (!ctx) return

      ctx.drawImage(img, 0, 0)
      const imgData = ctx.getImageData(0, 0, offscreen.width, offscreen.height)
      const data = imgData.data

      for (let i = 0; i < data.length; i += 4) {
        if (data[i] > 200 && data[i + 1] > 200 && data[i + 2] > 200) {
          data[i + 3] = 0
        }
      }
      ctx.putImageData(imgData, 0, 0)

      const transparentPng = offscreen.toDataURL('image/png')
      setUploadedPreview(transparentPng)
      setCustomText(transparentPng)
      window.URL.revokeObjectURL(objectUrl)
    }
    img.src = objectUrl
  }

  function switchSignMode(nextMode: SignMode) {
    setSignMode(nextMode)
    if (nextMode === 'type') {
      setCustomText(typedSignature)
    } else if (nextMode === 'upload') {
      setCustomText(uploadedPreview ?? '')
    } else {
      setCustomText(canvasRef.current ? canvasRef.current.toDataURL('image/png') : '')
    }
  }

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
    return React.createElement(ProcessingView, {
      stageLabel: config.stageLabel,
      onComplete: () => {
        if (result) setPhase('done')
      },
    })
  }

  if (phase === 'done' && result) {
    const outputSize = result.blob.size
    const savedPct =
      tool.id === 'compress-pdf' && outputSize < totalSize
        ? Math.max(1, Math.round((1 - outputSize / totalSize) * 100))
        : null

    return React.createElement(
      'div',
      { className: 'flex flex-col items-center rounded-2xl border border-border bg-card px-6 py-14 text-center shadow-xs sm:py-20' },
      React.createElement(Check, { className: 'size-16 text-success' }),
      React.createElement('h2', { className: 'mt-8 text-2xl font-semibold tracking-tight text-foreground' }, config.successTitle),
      React.createElement('p', { className: 'mt-2 text-muted-foreground' }, 'Your file is ready to download.'),
      savedPct !== null && React.createElement('p', { className: 'mt-4 text-success' }, 'Saved ' + savedPct + '%'),
      result.summaryText &&
        React.createElement(
          'pre',
          { className: 'mt-6 max-h-60 w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-muted/40 p-4 text-left text-sm whitespace-pre-wrap text-foreground' },
          result.summaryText
        ),
      React.createElement(
        Button,
        { onClick: download, className: 'mt-8 h-14 rounded-2xl px-8' },
        React.createElement(Download, { className: 'size-5' }),
        'Download Processed File'
      ),
      React.createElement(
        Button,
        { variant: 'ghost', onClick: reset, className: 'mt-3 h-10 rounded-xl' },
        React.createElement(RefreshCw),
        'Start over'
      )
    )
  }

  if (!files.length) {
    return React.createElement(FileDropzone, {
      accept: config.accept,
      acceptLabel: config.acceptLabel,
      multiple: config.multiple,
      onFiles: addFiles,
    })
  }

  return React.createElement(
    'div',
    { className: 'grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]' },
    React.createElement(
      'section',
      { 'aria-label': 'Selected files', className: 'flex flex-col gap-4' },
      React.createElement(
        'ul',
        { className: 'flex flex-col gap-3' },
        files.map((file, index) =>
          React.createElement(
            'li',
            { key: file.name + '-' + index, className: 'flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-xs' },
            React.createElement(
              'span',
              { className: 'flex h-14 w-11 items-center justify-center rounded-lg border border-border bg-muted text-[10px] font-bold uppercase text-primary' },
              file.name.split('.').pop()
            ),
            React.createElement(
              'div',
              { className: 'min-w-0 flex-1' },
              React.createElement('p', { className: 'truncate text-sm font-medium text-foreground' }, file.name),
              React.createElement('p', { className: 'text-xs text-muted-foreground' }, formatBytes(file.size))
            ),
            React.createElement(
              Button,
              { variant: 'ghost', size: 'icon', onClick: () => removeFile(index), 'aria-label': 'Remove ' + file.name },
              React.createElement(X)
            )
          )
        )
      ),
      config.multiple
        ? React.createElement(FileDropzone, { compact: true, accept: config.accept, acceptLabel: 'Add more files', multiple: true, onFiles: addFiles })
        : React.createElement(
            Button,
            { variant: 'outline', onClick: reset, className: 'h-10 self-start rounded-xl' },
            React.createElement(Plus),
            'Choose a different file'
          )
    ),
    React.createElement(
      'section',
      { 'aria-label': tool.name + ' options', className: 'flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 shadow-xs' },
      React.createElement('div', null, React.createElement('h2', { className: 'font-semibold text-foreground' }, config.optionsTitle ?? 'Ready to go')),
      config.options &&
        React.createElement(
          'div',
          { role: 'radiogroup', 'aria-label': config.optionsTitle, className: 'flex flex-col gap-2.5' },
config.options.map((item) => {
const selected = item.id === optionId
return React.createElement(
'button',
{
key: item.id,
type: 'button',
role: 'radio',
'aria-checked': selected,
onClick: () => setOptionId(item.id),
className: cn(
'flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all',
selected ? 'border-primary bg-accent/60' : 'border-border hover:border-primary/40'
),
},
React.createElement(
'span',
{ className: 'min-w-0 flex-1' },
React.createElement('span', { className: 'block text-sm font-medium text-foreground' }, item.label),
React.createElement('span', { className: 'block text-xs text-muted-foreground' }, item.description)
)
)
})
),
tool.id === 'sign-pdf' &&
React.createElement(
'div',
{ className: 'flex flex-col gap-3' },
React.createElement('label', { className: 'text-xs font-medium text-foreground' }, 'Your Signature'),
React.createElement(
'div',
{ className: 'grid grid-cols-3 gap-1.5 rounded-xl bg-muted p-1' },
React.createElement(
'button',
{
type: 'button',
onClick: () => switchSignMode('draw'),
className: cn(
'flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition',
signMode === 'draw' ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'
),
},
React.createElement(PenTool, { className: 'size-3.5' }),
React.createElement('span', null, 'Draw')
),
React.createElement(
'button',
{
type: 'button',
onClick: () => switchSignMode('upload'),
className: cn(
'flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition',
signMode === 'upload' ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'
),
},
React.createElement(ImagePlus, { className: 'size-3.5' }),
React.createElement('span', null, 'Upload')
),
React.createElement(
'button',
{
type: 'button',
onClick: () => switchSignMode('type'),
className: cn(
'flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition',
signMode === 'type' ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'
),
},
React.createElement(Type, { className: 'size-3.5' }),
React.createElement('span', null, 'Type')
)
),
signMode === 'draw' &&
React.createElement(
'div',
{ className: 'flex flex-col gap-2' },
React.createElement('canvas', {
ref: canvasRef,
width: 300,
height: 120,
onMouseDown: startDraw,
onMouseMove: draw,
onMouseUp: stopDraw,
onMouseLeave: stopDraw,
onTouchStart: startDraw,
onTouchMove: draw,
onTouchEnd: stopDraw,
className: 'h-28 w-full cursor-crosshair touch-none rounded-xl border border-input bg-white',
}),
React.createElement(
'div',
{ className: 'flex items-center justify-between' },
React.createElement('span', { className: 'text-[11px] text-muted-foreground' }, 'Draw with finger, stylus, or mouse'),
React.createElement(
'button',
{
type: 'button',
onClick: clearCanvas,
className: 'inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground',
},
React.createElement(Eraser, { className: 'size-3' }),
' Clear'
)
)
),
signMode === 'upload' &&
React.createElement(
'div',
{ className: 'flex flex-col gap-2' },
React.createElement('input', {
type: 'file',
accept: 'image/png, image/jpeg, image/webp',
onChange: handleSignatureUpload,
className:
'text-xs text-muted-foreground file:mr-2.5 file:rounded-lg file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-primary-foreground',
}),
uploadedPreview &&
React.createElement('div', {
'aria-label': 'Signature preview',
className: 'h-16 w-full rounded-xl border border-border bg-white bg-contain bg-center bg-no-repeat p-2',
style: { backgroundImage: 'url("' + uploadedPreview + '")' },
}),
React.createElement(
'p',
{ className: 'text-[11px] text-muted-foreground' },
'White paper backgrounds are automatically removed.'
)
),
signMode === 'type' &&
React.createElement('input', {
type: 'text',
value: typedSignature,
onChange: (e: React.ChangeEvent) => {
const val = (e.target as HTMLInputElement).value
setTypedSignature(val)
setCustomText(val)
},
placeholder: 'e.g. Iftikhar Ahmad',
className: 'h-10 rounded-xl border border-input bg-background px-3 text-sm',
})
),
textPrompt &&
React.createElement(
'div',
{ className: 'flex flex-col gap-1.5' },
React.createElement('label', { className: 'text-xs font-medium text-foreground' }, textPrompt.label),
React.createElement('input', {
type: 'text',
value: customText,
onChange: (e: React.ChangeEvent) => setCustomText((e.target as HTMLInputElement).value),
placeholder: textPrompt.placeholder,
className: 'h-10 rounded-xl border border-input bg-background px-3 text-sm',
})
),
isAiTool &&
React.createElement(
'div',
{ className: 'flex flex-col gap-1.5' },
React.createElement('label', { className: 'text-xs font-medium text-foreground' }, 'Google Gemini API Key (Optional)'),
React.createElement('input', {
type: 'password',
value: apiKey,
onChange: (e: React.ChangeEvent) => setApiKey((e.target as HTMLInputElement).value),
placeholder: 'AIza...',
className: 'h-10 rounded-xl border border-input bg-background px-3 text-sm',
})
),
needsMultiple &&
files.length < 2 &&
React.createElement(
'p',
{ className: 'text-sm text-muted-foreground' },
tool.id === 'compare-pdf' ? 'Add a second PDF file to compare.' : 'Add at least one more PDF to merge.'
),
error && React.createElement('p', { className: 'text-sm font-medium text-destructive' }, error),
React.createElement(
Button,
{ onClick: startProcessing, disabled: !canProcess, className: 'mt-auto h-12 rounded-xl' },
config.actionLabel,
React.createElement(ArrowRight, { className: 'size-5' })
)
)
)
}
