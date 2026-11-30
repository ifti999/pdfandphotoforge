'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Upload, Download, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react'

const PRESETS = [
  { label: '10KB – 20KB (Signature)', min: 10, max: 20 },
  { label: '20KB – 50KB (Passport Photo)', min: 20, max: 50 },
  { label: '50KB – 100KB (Document)', min: 50, max: 100 },
]

export function CompressImageTool() {
  const [originalFile, setOriginalFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null)
  const [compressedSizeKB, setCompressedSizeKB] = useState<number | null>(null)
  const [isWithinRange, setIsWithinRange] = useState<boolean>(true)
  const [minKB, setMinKB] = useState<number>(20)
  const [maxKB, setMaxKB] = useState<number>(50)
  const [isProcessing, setIsProcessing] = useState<boolean>(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const fileInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      if (compressedUrl) URL.revokeObjectURL(compressedUrl)
    }
  }, [previewUrl, compressedUrl])

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid JPG, PNG, or WebP image.')
      return
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    if (compressedUrl) URL.revokeObjectURL(compressedUrl)

    setErrorMsg(null)
    setOriginalFile(file)
    setPreviewUrl(URL.createObjectURL(file))
    setCompressedUrl(null)
    setCompressedSizeKB(null)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.item(0)
    if (file) handleFileSelect(file)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.item(0)
    if (file) handleFileSelect(file)
  }

  const normalizeBounds = () => {
    const validMin = Math.max(5, Math.min(999, minKB || 5))
    const validMax = Math.max(validMin + 1, Math.min(2000, maxKB || validMin + 10))
    setMinKB(validMin)
    setMaxKB(validMax)
    return { validMin, validMax }
  }

  const compressImage = async () => {
    if (!originalFile || !previewUrl) return
    const { validMin, validMax } = normalizeBounds()

    setIsProcessing(true)
    setErrorMsg(null)

    try {
      const img = new Image()
      img.src = previewUrl
      await new Promise((resolve, reject) => {
        img.onload = resolve
        img.onerror = reject
      })

      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      if (!ctx) throw new Error('Canvas unavailable')

      let width = img.width
      let height = img.height

      const maxDim = 1200
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height)
        width = Math.round(width * ratio)
        height = Math.round(height * ratio)
      }

      const targetMinBytes = validMin * 1024
      const targetMaxBytes = validMax * 1024

      let bestBlob: Blob | null = null
      let scaleFactor = 1.0

      for (let pass = 0; pass < 6; pass++) {
        canvas.width = Math.max(50, Math.round(width * scaleFactor))
        canvas.height = Math.max(50, Math.round(height * scaleFactor))

        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

        let low = 0.05
        let high = 0.95

        for (let i = 0; i < 8; i++) {
          const mid = (low + high) / 2
          const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, 'image/jpeg', mid)
          )

          if (!blob) continue

          if (blob.size <= targetMaxBytes && blob.size >= targetMinBytes) {
            bestBlob = blob
            break
          } else if (blob.size > targetMaxBytes) {
            high = mid
            if (
              !bestBlob ||
              (bestBlob.size > targetMaxBytes && blob.size < bestBlob.size)
            ) {
              bestBlob = blob
            }
          } else {
            low = mid
            if (
              !bestBlob ||
              bestBlob.size > targetMaxBytes ||
              blob.size > bestBlob.size
            ) {
              bestBlob = blob
            }
          }
        }

        if (bestBlob && bestBlob.size <= targetMaxBytes && bestBlob.size >= targetMinBytes) {
          break
        }
        scaleFactor *= 0.72
      }

      if (!bestBlob) {
        setErrorMsg('Unable to compress this image to the selected KB range.')
      } else {
        if (compressedUrl) URL.revokeObjectURL(compressedUrl)
        const finalKB = Number((bestBlob.size / 1024).toFixed(2))
        setCompressedUrl(URL.createObjectURL(bestBlob))
        setCompressedSizeKB(finalKB)
        setIsWithinRange(
          bestBlob.size >= targetMinBytes && bestBlob.size <= targetMaxBytes
        )
      }
    } catch {
      setErrorMsg('Something went wrong while compressing the image.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">
          Quick Form Presets
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => {
            const active = minKB === preset.min && maxKB === preset.max
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setMinKB(preset.min)
                  setMaxKB(preset.max)
                }}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition ${
                  active
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'border-border hover:bg-muted'
                }`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Min Size (KB)
          </label>
          <input
            type="number"
            min={5}
            max={1999}
            value={minKB}
            onChange={(e) => setMinKB(Number(e.target.value))}
            onBlur={normalizeBounds}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Max Size (KB)
          </label>
          <input
            type="number"
            min={6}
            max={2000}
            value={maxKB}
            onChange={(e) => setMaxKB(Number(e.target.value))}
            onBlur={normalizeBounds}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background"
          />
        </div>
      </div>

      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="cursor-pointer border-2 border-dashed border-border hover:border-primary rounded-xl p-8 text-center transition bg-muted/20"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />
        <Upload className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
        {originalFile ? (
          <div>
            <p className="font-medium">{originalFile.name}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Original size: {(originalFile.size / 1024).toFixed(1)} KB · Click to change
            </p>
          </div>
        ) : (
          <div>
            <p className="font-medium">Click or drag & drop an image here</p>
            <p className="text-sm text-muted-foreground mt-1">
              Supports JPG, PNG, and WebP · Processed 100% in your browser
            </p>
          </div>
        )}
      </div>

      {errorMsg && (
        <p className="text-sm text-red-500 font-medium">{errorMsg}</p>
      )}

      {originalFile && (
        <button
          type="button"
          onClick={compressImage}
          disabled={isProcessing}
          className="w-full py-3 px-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 disabled:opacity-50 transition flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Compressing to {minKB}KB–{maxKB}KB...
            </>
          ) : (
            `Compress Image (${minKB}KB – ${maxKB}KB)`
          )}
        </button>
      )}

      {compressedUrl && compressedSizeKB !== null && (
        <div
          className={`p-6 rounded-xl border text-center space-y-4 ${
            isWithinRange
              ? 'border-green-500/30 bg-green-500/5'
              : 'border-amber-500/40 bg-amber-500/5'
          }`}
        >
          <div
            className={`flex items-center justify-center gap-2 font-semibold ${
              isWithinRange
                ? 'text-green-600 dark:text-green-400'
                : 'text-amber-600 dark:text-amber-400'
            }`}
          >
            {isWithinRange ? (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>Compressed to {compressedSizeKB} KB</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5" />
                <span>
                  Closest achievable size: {compressedSizeKB} KB (outside {minKB}–{maxKB} KB)
</span>
              </>                
)}
          </div>
        <div>
<a
href={compressedUrl}
download={(originalFile?.name.replace(/\.[^/.]+$/, '') || 'image') + '_' + compressedSizeKB + 'kb.jpg'}
className="inline-flex items-center gap-2 py-2.5 px-6 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition"
>

            Download JPG ({compressedSizeKB} KB)
          </a>
        </div>
      </div>
    )}
  </div>
)
}
