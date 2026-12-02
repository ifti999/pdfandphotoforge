export type ToolSeoInfo = {
  seoTitle: string
  keywords: string[]
  faqs: { question: string; answer: string }[]
}

const CUSTOM_TOOL_SEO: Record<string, ToolSeoInfo> = {
  'jpg-to-pdf': {
    seoTitle: 'Image to PDF & JPG to PDF Converter Free — No Upload, 100% Private',
    keywords: [
      'image to pdf',
      'jpg to pdf',
      'png to pdf',
      'convert image to pdf without uploading',
      'free jpg to pdf no watermark',
      'photos to pdf offline browser',
    ],
    faqs: [
      {
        question: 'How do I convert JPG or PNG images to PDF without uploading files?',
        answer:
          'Select one or multiple JPG, JPEG, or PNG images in the JPG to PDF tool above and click Convert to PDF. Your browser combines the photos into a single PDF locally without sending any files to a server.',
      },
      {
        question: 'Can I combine multiple photos into one PDF document for free?',
        answer:
          'Yes. You can select multiple images at once and merge them into a single multi-page PDF with zero watermarks, no file count limits, and no sign-up.',
      },
      {
        question: 'Is this Image to PDF converter safe for ID cards and personal documents?',
        answer:
          'Yes. Because PDF&PhotoForge runs 100% client-side in your browser, sensitive scans like IDs, certificates, and receipts never leave your phone or computer.',
      },
    ],
  },
  'compress-image-20kb-50kb': {
    seoTitle: 'Compress Image to 20KB–50KB Online Free — Exam & Govt Form Photo Resizer',
    keywords: [
      'compress image 20kb to 50kb',
      'reduce image size in kb',
      'photo compressor 20kb 50kb for exam form',
      'ssc upsc photo signature size reducer',
      'compress jpg without uploading',
    ],
    faqs: [
      {
        question: 'How do I compress a photo between 20KB and 50KB for online forms?',
        answer:
          'Upload your JPG or PNG photo into the Compress Image 20KB–50KB tool, choose your target KB size, and download the compressed image ready for government, SSC, UPSC, or college portals.',
      },
      {
        question: 'Will my signature or passport photo stay clear at 20KB–50KB?',
        answer:
          'Yes. The tool optimizes compression quality directly in your browser so text, faces, and signatures remain sharp while hitting strict portal file-size limits.',
      },
      {
        question: 'Are my passport photos uploaded to any server?',
        answer:
          'No. All image compression runs locally on your device for complete privacy.',
      },
    ],
  },
  'resize-image': {
    seoTitle: 'Resize Image Online Free — Exact Pixel Width & Height, No Upload',
    keywords: [
      'resize image online free',
      'change image dimensions in pixels',
      'resize jpg png without losing quality',
      'private browser image resizer',
    ],
    faqs: [
      {
        question: 'How do I resize an image to exact pixel dimensions without distortion?',
        answer:
          'Select your JPG or PNG image, enter your desired width or height in pixels with aspect-ratio lock enabled, and download the resized file immediately.',
      },
      {
        question: 'Does resizing happen on my device?',
        answer:
          'Yes. Your image is resized locally inside your web browser with no server uploads or quality-degrading re-transfers.',
      },
    ],
  },
  'compress-pdf': {
    seoTitle: 'Compress PDF Online Free — Reduce PDF File Size Locally (No Upload)',
    keywords: [
      'compress pdf online free',
      'reduce pdf file size without uploading',
      'shrink pdf size kb mb',
      'private pdf compressor no watermark',
    ],
    faqs: [
      {
        question: 'How can I reduce a PDF file size without uploading sensitive documents?',
        answer:
          'Open Compress PDF on PDF&PhotoForge, select your PDF, pick Extreme, Recommended, or Low compression, and download the smaller file—everything runs locally in your browser.',
      },
      {
        question: 'Is there a file size limit or daily cap?',
        answer:
          'No. You can compress as many PDFs as you need for free with no daily limits or watermarks.',
      },
    ],
  },
  'merge-pdf': {
    seoTitle: 'Merge PDF Files Online Free — Combine PDFs in Browser (100% Private)',
    keywords: [
      'merge pdf online free',
      'combine pdf files without uploading',
      'join pdf documents in browser',
      'free pdf merger no watermark',
    ],
    faqs: [
      {
        question: 'How do I combine multiple PDF files into one document?',
        answer:
          'Select two or more PDF files in Merge PDF, arrange them in your preferred order, and click Merge PDFs to download a single combined PDF instantly.',
      },
      {
        question: 'Are my merged PDFs stored on your servers?',
        answer:
          'Never. Merging happens entirely inside your browser memory, so confidential contracts and statements never leave your device.',
      },
    ],
  },
}

export function getToolSeo(tool: Tool): ToolSeoInfo {
  if (CUSTOM_TOOL_SEO[tool.id]) {
    return CUSTOM_TOOL_SEO[tool.id]
  }

  return {
    seoTitle: `${tool.name} Online Free — 100% Private Browser Tool (No Upload)`,
    keywords: [
      tool.name.toLowerCase(),
      `${tool.name.toLowerCase()} online free`,
      `${tool.name.toLowerCase()} without uploading`,
      `free ${tool.name.toLowerCase()} no watermark`,
      'private browser pdf tool',
    ],
    faqs: [
      {
        question: `Is ${tool.name} completely free with no watermarks?`,
        answer: `Yes. ${tool.name} on PDF&PhotoForge is 100% free, unlimited, and never adds watermarks or requires registration.`,
      },
      {
        question: `Are my files uploaded to a server when using ${tool.name}?`,
        answer: `No. ${tool.name} processes your files locally inside your web browser. Your documents and images never leave your device.`,
      },
      {
        question: `Does ${tool.name} work on mobile and desktop browsers?`,
        answer: `Yes. It works smoothly in Chrome, Safari, Edge, and Firefox across Android, iPhone, Windows, and Mac.`,
      },
    ],
  }
}

export function getRelatedTools(currentTool: Tool, count = 6): Tool[] {
  const sameCategory = TOOLS.filter(
    (t) => t.id !== currentTool.id && t.category === currentTool.category
  )
  const otherCategory = TOOLS.filter(
    (t) => t.id !== currentTool.id && t.category !== currentTool.category
  )
  return [...sameCategory, ...otherCategory].slice(0, count)
}
