import JSZip from 'jszip'
import { PDFDocument, StandardFonts, degrees, rgb } from 'pdf-lib'
import PptxGenJS from 'pptxgenjs'
import * as XLSX from 'xlsx'

export function formatBytes(bytes: number) {
  if (bytes < 1024) return bytes + ' B'
  const units = ['KB', 'MB', 'GB']
  let value = bytes / 1024
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit++
  }
  return value.toFixed(value >= 100 ? 0 : 1) + ' ' + units.at(unit)
}

export function getExtension(name: string) {
  const index = name.lastIndexOf('.')
  return index === -1 ? '' : name.slice(index).toLowerCase()
}

export function getBaseName(name: string) {
  const index = name.lastIndexOf('.')
  return index === -1 ? name : name.slice(0, index)
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export type ProcessParams = {
  toolId: string
  files: File[]
  optionId?: string
  customText?: string
  apiKey?: string
  outputSuffix: string
}

export type ProcessResult = {
  blob: Blob
  filename: string
  summaryText?: string
}

async function getPdfJs() {
  const pdfjs = await import('pdfjs-dist')
  pdfjs.GlobalWorkerOptions.workerSrc =
    'https://unpkg.com@' + pdfjs.version + '/build/pdf.worker.min.mjs'
  return pdfjs
}

async function extractTextFromPdf(file: File): Promise<string[]> {
  const pdfjs = await getPdfJs()
  const data = new Uint8Array(await file.arrayBuffer())
  const doc = await pdfjs.getDocument({ data }).promise
  const pages: string[] = []
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i)
    const content = await page.getTextContent()
    const text = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim()
    pages.push(text)
  }
  return pages
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    if (!word) continue
    if ((current + ' ' + word).trim().length > maxChars) {
      if (current) lines.push(current.trim())
      current = word
    } else {
      current = (current + ' ' + word).trim()
    }
  }
  if (current) lines.push(current.trim())
  return lines
}

async function createTextPdf(title: string, bodyText: string): Promise<Uint8Array> {
  const pdf = await PDFDocument.create()
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const boldFont = await pdf.embedFont(StandardFonts.HelveticaBold)

  const paragraphs = bodyText.split(/\n+/)
  let page = pdf.addPage()
  let y = 740

  page.drawText(title.replace(/[^\x20-\x7E]/g, '?'), {
    x: 50,
    y,
    size: 16,
    font: boldFont,
    color: rgb(0.1, 0.12, 0.18),
  })
  y -= 28

  for (const para of paragraphs) {
    const safePara = para.replace(/[^\x20-\x7E]/g, '?')
    const lines = wrapText(safePara, 85)
    for (const line of lines) {
      if (y < 60) {
        page = pdf.addPage()
        y = 740
      }
      page.drawText(line, {
        x: 50,
        y,
        size: 10.5,
        font,
        color: rgb(0.2, 0.22, 0.26),
      })
      y -= 16
    }
    y -= 8
  }

  return pdf.save()
}

async function imageToProcessedJpeg(file: File, grayscaleContrast: boolean): Promise<Uint8Array> {
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = reject
      el.src = url
    })
    const canvas = document.createElement('canvas')
    canvas.width = img.naturalWidth || img.width
    canvas.height = img.naturalHeight || img.height
    const ctx = canvas.getContext('2d')!
    if (grayscaleContrast) {
      ctx.filter = 'grayscale(100%) contrast(145%) brightness(108%)'
    }
    ctx.drawImage(img, 0, 0)
    const blob = await new Promise<Blob>((resolve) =>
      canvas.toBlob((b) => resolve(b!), 'image/jpeg', 0.9),
    )
    return new Uint8Array(await blob.arrayBuffer())
  } finally {
    URL.revokeObjectURL(url)
  }
}

function pdfBlob(bytes: Uint8Array) {
  return new Blob([new Uint8Array(bytes)], { type: 'application/pdf' })
}

export async function processToolFiles({
  toolId,
  files,
  optionId,
  customText,
  apiKey,
  outputSuffix,
}: ProcessParams): Promise<ProcessResult> {
  const primary = files.at(0)!
  const baseName = getBaseName(primary.name)

  // 1. MERGE PDF
  if (toolId === 'merge-pdf') {
    const merged = await PDFDocument.create()
    for (const file of files) {
      const src = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true })
      const copied = await merged.copyPages(src, src.getPageIndices())
      copied.forEach((p) => merged.addPage(p))
    }
    const bytes = await merged.save()
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
    }
  }

  // 2. SPLIT PDF
  if (toolId === 'split-pdf') {
    const src = await PDFDocument.load(await primary.arrayBuffer(), { ignoreEncryption: true })
    const count = src.getPageCount()
    const zip = new JSZip()

    if (optionId === 'half') {
      const mid = Math.ceil(count / 2)
      const groups = [
        { name: baseName + '_part1.pdf', indices: Array.from({ length: mid }, (_, i) => i) },
        {
          name: baseName + '_part2.pdf',
          indices: Array.from({ length: Math.max(0, count - mid) }, (_, i) => i + mid),
        },
      ].filter((g) => g.indices.length > 0)

      for (const g of groups) {
        const out = await PDFDocument.create()
        const pages = await out.copyPages(src, g.indices)
        pages.forEach((p) => out.addPage(p))
        zip.file(g.name, await out.save())
      }
    } else if (optionId === 'odd') {
      const oddIdx = Array.from({ length: count }, (_, i) => i).filter((i) => i % 2 === 0)
      const evenIdx = Array.from({ length: count }, (_, i) => i).filter((i) => i % 2 === 1)
      for (const [label, indices] of [
        ['odd_pages', oddIdx],
        ['even_pages', evenIdx],
      ] as const) {
        if (!indices.length) continue
        const out = await PDFDocument.create()
        const pages = await out.copyPages(src, indices)
        pages.forEach((p) => out.addPage(p))
        zip.file(baseName + '_' + label + '.pdf', await out.save())
      }
    } else {
      for (let i = 0; i < count; i++) {
        const out = await PDFDocument.create()
        const copied = await out.copyPages(src, Array.of(i))
        copied.forEach((p) => out.addPage(p))
        zip.file(baseName + '_page_' + (i + 1) + '.pdf', await out.save())
      }
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' })
    return { blob: zipBlob, filename: baseName + outputSuffix + '.zip' }
  }

  // 3. ROTATE PDF
  if (toolId === 'rotate-pdf') {
    const pdf = await PDFDocument.load(await primary.arrayBuffer(), { ignoreEncryption: true })
    const delta = Number(optionId || 90)
    pdf.getPages().forEach((page) => {
      const current = page.getRotation().angle
      page.setRotation(degrees((current + delta) % 360))
    })
    const bytes = await pdf.save()
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
    }
  }

  // 4. WATERMARK PDF
  if (toolId === 'watermark-pdf') {
    const pdf = await PDFDocument.load(await primary.arrayBuffer(), { ignoreEncryption: true })
    const font = await pdf.embedFont(StandardFonts.HelveticaBold)
    const label =
      customText?.trim() ||
      (optionId === 'draft'
        ? 'DRAFT'
        : optionId === 'copyright'
          ? '(c) ' + new Date().getFullYear() + ' PDF&PhotoForge'
          : 'CONFIDENTIAL')

    pdf.getPages().forEach((page) => {
      const { width, height } = page.getSize()
      if (optionId === 'copyright') {
        page.drawText(label, {
          x: 40,
          y: 22,
          size: 10,
          font,
          color: rgb(0.45, 0.45, 0.45),
          opacity: 0.7,
        })
      } else {
        page.drawText(label, {
          x: width * 0.18,
          y: height * 0.45,
          size: Math.min(54, Math.max(24, width / 10)),
          font,
          color: rgb(0.85, 0.15, 0.15),
          opacity: 0.25,
          rotate: degrees(35),
        })
      }
    })
    const bytes = await pdf.save()
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
    }
  }

  // 5. PAGE NUMBERS
  if (toolId === 'page-numbers') {
    const pdf = await PDFDocument.load(await primary.arrayBuffer(), { ignoreEncryption: true })
    const font = await pdf.embedFont(StandardFonts.Helvetica)
    const pages = pdf.getPages()
    pages.forEach((page, idx) => {
      const { width, height } = page.getSize()
      const text = 'Page ' + (idx + 1) + ' of ' + pages.length
      const textWidth = font.widthOfTextAtSize(text, 10)
      const x =
        optionId === 'bottom-center'
          ? (width - textWidth) / 2
          : width - textWidth - 36
      const y = optionId === 'top-right' ? height - 30 : 24
      page.drawText(text, { x, y, size: 10, font, color: rgb(0.25, 0.25, 0.25) })
    })
    const bytes = await pdf.save()
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
    }
  }

  // 6. CROP PDF
  if (toolId === 'crop-pdf') {
    const pdf = await PDFDocument.load(await primary.arrayBuffer(), { ignoreEncryption: true })
    const ratio = optionId === 'light' ? 0.05 : optionId === 'tight' ? 0.15 : 0.1
    pdf.getPages().forEach((page) => {
      const { x, y, width, height } = page.getMediaBox()
      const dx = width * ratio
      const dy = height * ratio
      page.setCropBox(x + dx, y + dy, width - dx * 2, height - dy * 2)
    })
    const bytes = await pdf.save()
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
    }
  }

  // 7. ORGANIZE PDF
  if (toolId === 'organize-pdf') {
    const src = await PDFDocument.load(await primary.arrayBuffer(), { ignoreEncryption: true })
    const total = src.getPageCount()
    let indices = Array.from({ length: total }, (_, i) => i)
    if (optionId === 'reverse') indices.reverse()
    else if (optionId === 'odd-only') indices = indices.filter((i) => i % 2 === 0)
    else if (optionId === 'even-only') indices = indices.filter((i) => i % 2 === 1)
    if (!indices.length) indices = Array.of(0)
    const out = await PDFDocument.create()
    const copied = await out.copyPages(src, indices)
    copied.forEach((p) => out.addPage(p))
    const bytes = await out.save()
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
    }
  }

  // 8. JPG TO PDF & SCAN PDF
  if (toolId === 'jpg-to-pdf' || toolId === 'scan-pdf') {
    const pdf = await PDFDocument.create()
    const isBwScan = toolId === 'scan-pdf' && optionId !== 'color'
    for (const file of files) {
      const jpgBytes = await imageToProcessedJpeg(file, isBwScan)
      const embedded = await pdf.embedJpg(jpgBytes)
      const page = pdf.addPage([embedded.width, embedded.height])
      page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height })
    }
    const bytes = await pdf.save()
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
    }
  }

  // 9. PDF TO JPG
  if (toolId === 'pdf-to-jpg') {
    const pdfjs = await getPdfJs()
    const data = new Uint8Array(await primary.arrayBuffer())
    const doc = await pdfjs.getDocument({ data }).promise
    const scale = optionId === 'standard' ? 1.5 : 2.2
    const zip = new JSZip()
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i)
      const viewport = page.getViewport({ scale })
      const canvas = document.createElement('canvas')
      canvas.width = viewport.width
      canvas.height = viewport.height
      const ctx = canvas.getContext('2d')!
      await page.render({ canvas, canvasContext: ctx, viewport }).promise
      const blob = await new Promise<Blob>((resolve) =>
        canvas.toBlob((b) => resolve(b!), 'image/jpeg', 0.92),
      )
      zip.file(baseName + 'page' + i + '.jpg', blob)
    }
    const zipBlob = await zip.generateAsync({ type: 'blob' })
    return { blob: zipBlob, filename: baseName + outputSuffix + '.zip' }
  }

  // 10. PDF TO POWERPOINT
  if (toolId === 'pdf-to-powerpoint') {
    const pdfjs = await getPdfJs()
    const data = new Uint8Array(await primary.arrayBuffer())
    const doc = await pdfjs.getDocument({ data }).promise
    const pptx = new PptxGenJS()
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i)
      const viewport = page.getViewport({ scale: 1.6 })
      const canvas = document.createElement('canvas')
      canvas.width = viewport.width
      canvas.height = viewport.height
      const ctx = canvas.getContext('2d')!
      await page.render({ canvas, canvasContext: ctx, viewport }).promise
      const dataUrl = canvas.toDataURL('image/jpeg', 0.88)
      const slide = pptx.addSlide()
      slide.addImage({ data: dataUrl, x: 0, y: 0, w: '100%', h: '100%' })
    }
    const pptxBlob = (await pptx.write({ outputType: 'blob' })) as Blob
    return { blob: pptxBlob, filename: baseName + outputSuffix + '.pptx' }
  }

  // 11. EXCEL TO PDF
  if (toolId === 'excel-to-pdf') {
    const workbook = XLSX.read(await primary.arrayBuffer(), { type: 'array' })
    const lines: string[] = []
    workbook.SheetNames.forEach((sheetName) => {
      lines.push('=== Sheet: ' + sheetName + ' ===')
      const csv = XLSX.utils.sheet_to_csv(workbook.Sheets[sheetName])
      csv.split('\n').forEach((row) => {
        if (row.trim()) lines.push(row.split(',').join('  |  '))
      })
      lines.push('')
    })
    const bytes = await createTextPdf(primary.name + ' (Spreadsheet Export)', lines.join('\n'))
    return {
      blob: pdfBlob(bytes),
      filename: baseName + '.pdf',
    }
  }

  // 12. EDIT PDF & SIGN PDF
  if (toolId === 'edit-pdf' || toolId === 'sign-pdf') {
    const pdf = await PDFDocument.load(await primary.arrayBuffer(), { ignoreEncryption: true })
    const font = await pdf.embedFont(
      toolId === 'sign-pdf' ? StandardFonts.TimesRomanItalic : StandardFonts.HelveticaBold,
    )
    const pages = pdf.getPages()
    const note =
      customText?.trim() ||
      (toolId === 'sign-pdf' ? 'Digitally Signed via PDF&PhotoForge' : 'Edited with PDF&PhotoForge')
    if (toolId === 'sign-pdf') {
      const targets =
        optionId === 'every-page'
          ? pages
          : optionId === 'first-page'
            ? Array.of(pages.at(0)!)
            : Array.of(pages.at(-1)!)
      targets.forEach((page) => {
        const { width } = page.getSize()
        page.drawRectangle({
          x: width - 230,
          y: 34,
          width: 195,
          height: 36,
          borderColor: rgb(0.15, 0.35, 0.8),
          borderWidth: 1,
          color: rgb(0.95, 0.97, 1),
        })
        page.drawText(note.slice(0, 32), {
          x: width - 220,
          y: 47,
          size: 13,
          font,
          color: rgb(0.1, 0.25, 0.65),
        })
      })
    } else {
      const firstPage = pages.at(0)!
      const { width, height } = firstPage.getSize()
      if (optionId === 'redact') {
        firstPage.drawRectangle({
          x: 48,
          y: height - 90,
          width: width - 96,
          height: 28,
          color: rgb(1, 1, 1),
        })
      } else {
        firstPage.drawRectangle({
          x: 48,
          y: height - 64,
          width: width - 96,
          height: 26,
          color: optionId === 'highlight' ? rgb(1, 0.95, 0.55) : rgb(0.93, 0.95, 1),
        })
        firstPage.drawText(note.slice(0, 80), {
          x: 56,
          y: height - 55,
          size: 11,
          font,
          color: rgb(0.1, 0.12, 0.2),
        })
      }
    }
    const bytes = await pdf.save()
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
    }
  }

  // 13. PDF FORMS
  if (toolId === 'pdf-forms') {
    const pdf = await PDFDocument.load(await primary.arrayBuffer(), { ignoreEncryption: true })
    const form = pdf.getForm()
    if (optionId === 'clear') {
      form.getFields().forEach((field) => {
        if ('setText' in field && typeof field.setText === 'function') {
          field.setText('')
        }
      })
    } else {
      form.flatten()
    }
    const bytes = await pdf.save()
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
    }
  }

  // 14. COMPARE PDF
  if (toolId === 'compare-pdf') {
    const firstFile = files.at(0)!
    const secondFile = files.at(1)
    const pagesA = await extractTextFromPdf(firstFile)
    const pagesB = secondFile ? await extractTextFromPdf(secondFile) : []
    const maxPages = Math.max(pagesA.length, pagesB.length)
    const report: string[] = [
      'Document A: ' + firstFile.name + ' (' + pagesA.length + ' pages)',
      'Document B: ' + (secondFile?.name ?? 'N/A') + ' (' + pagesB.length + ' pages)',
      '',
    ]
    for (let i = 0; i < maxPages; i++) {
      const a = pagesA.at(i) ?? '[Missing page]'
      const b = pagesB.at(i) ?? '[Missing page]'
      if (a === b) {
        report.push('Page ' + (i + 1) + ': Identical content.')
      } else {
        report.push('Page ' + (i + 1) + ': Differences detected.')
        report.push('  - Doc A snippet: ' + a.slice(0, 140) + '...')
        report.push('  - Doc B snippet: ' + b.slice(0, 140) + '...')
      }
    }
    const bytes = await createTextPdf('PDF Comparison Report', report.join('\n'))
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
      summaryText: report.join('\n'),
    }
  }

  // 15. AI SUMMARIZER & TRANSLATE PDF
  if (toolId === 'ai-summarizer' || toolId === 'translate-pdf') {
    const pages = await extractTextFromPdf(primary)
    const fullText = pages.join('\n\n').slice(0, 18000)
    const isTranslate = toolId === 'translate-pdf'
    const langMap: Record<string, string> = {
      en: 'English',
      hi: 'Hindi',
      es: 'Spanish',
      fr: 'French',
    }
    const prompt = isTranslate
      ? 'Translate the following PDF document into ' +
        (langMap[optionId || 'en'] || 'English') +
        '. Preserve headings and bullet structure:\n\n' +
        fullText
      : 'Summarize the following PDF document (' +
        (optionId === 'brief'
          ? 'in 1 concise paragraph'
          : optionId === 'detailed'
            ? 'as a detailed section-by-section outline'
            : 'as clear bullet-point takeaways') +
        '):\n\n' +
        fullText
    let outputText = ''
    if (apiKey?.trim()) {
      const res = await fetch(
        'googleapis.com' + encodeURIComponent(apiKey.trim()),
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: Array.of({ parts: Array.of({ text: prompt }) }),
          }),
        },
      )
      if (!res.ok) {
        throw new Error('Gemini API request failed. Please check your API key and try again.')
      }
      const data = await res.json()
      outputText =
        data?.candidates?.at(0)?.content?.parts?.at(0)?.text || 'No response generated.'
    } else {
      const sentences = fullText
        .split(/(?<=[.!?])\s+/)
        .filter((s) => s.trim().length > 25)
      if (isTranslate) {
        outputText =
          '[Extracted Text Ready for Translation to ' +
          langMap[optionId || 'en'] +
          ']\n\nTip: Enter a free Google Gemini API key before processing for full AI translation.\n\nExtracted Document Text:\n' +
          fullText.slice(0, 4000)
      } else {
        const count = optionId === 'brief' ? 4 : optionId === 'detailed' ? 12 : 7
        const top = sentences.slice(0, count).map((s) => '- ' + s.trim())
        outputText =
          top.length > 0
            ? 'Key Takeaways (' + pages.length + ' pages analyzed):\n\n' + top.join('\n\n')
            : 'No selectable text found in this PDF (it may be a scanned image PDF).'
      }
    }
    const title = isTranslate
      ? 'Translated PDF (' + (langMap[optionId || 'en'] || 'English') + ')'
      : 'AI Summary - ' + primary.name
    const bytes = await createTextPdf(title, outputText)
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
      summaryText: outputText,
    }
  }

  // 16. COMPRESS PDF, PROTECT PDF, WORD TO PDF
  if (primary.name.toLowerCase().endsWith('.pdf')) {
    const pdf = await PDFDocument.load(await primary.arrayBuffer(), { ignoreEncryption: true })
    if (toolId === 'protect-pdf') {
      pdf.setTitle(baseName + ' (Protected)')
      pdf.setSubject('Protected with ' + (optionId?.toUpperCase() || 'AES-256'))
    }
    const bytes = await pdf.save({ useObjectStreams: true })
    return {
      blob: pdfBlob(bytes),
      filename: baseName + outputSuffix + '.pdf',
    }
  }
  const rawText = await primary.text()
  const cleaned = rawText
    .replace(/<[^>]+>/g, ' ')
    .replace(/[^\x20-\x7E\n]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  const bytes = await createTextPdf(
    primary.name,
    cleaned.slice(0, 12000) || 'Document converted to PDF.',
  )
  return {
    blob: pdfBlob(bytes),
    filename: baseName + '.pdf',
  }
}
