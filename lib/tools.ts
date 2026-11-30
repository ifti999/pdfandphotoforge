import {
  Camera,
  Crop,
  Droplets,
  FileArchive,
  FileDiff,
  FileEdit,
  FileImage,
  FileInput,
  FileLock,
  FileSpreadsheet,
  FileText,
  Hash,
  Images,
  Languages,
  LayoutGrid,
  Merge,
  Minimize2,
  PenTool,
  Presentation,
  RotateCw,
  Scaling,
  Sparkles,
  Split,
  type LucideIcon,
} from 'lucide-react'

export type ToolCategory = 'pdf' | 'image'

export type ToolOption = {
  id: string
  label: string
  description: string
  /** Estimated output size as a fraction of the input size. */
  ratio?: number
  quality?: number
}

export type SimulatedConfig = {
  accept: string[]
  acceptLabel: string
  multiple?: boolean
  actionLabel: string
  stageLabel: string
  optionsTitle?: string
  options?: ToolOption[]
  defaultOption?: string
  successTitle: string
  outputSuffix: string
}

export type Tool = {
  id: string
  name: string
  description: string
  icon: LucideIcon
  category: ToolCategory
  badge?: string
  kind: 'resize' | 'compress-image' | 'simulated'
  simulated?: SimulatedConfig
}

export const TOOLS: Tool[] = [
  {
    id: 'resize-image',
    name: 'Resize Image',
    description:
      'Set exact pixel dimensions for JPG and PNG images while keeping the aspect ratio intact.',
    icon: Scaling,
    category: 'image',
    badge: 'Popular',
    kind: 'resize',
  },
  {
    id: 'compress-image-20kb-50kb',
    name: 'Compress Image 20KB–50KB',
    description:
      'Shrink JPG and PNG photos to an exact 20KB–50KB file size for exam forms and portals.',
    icon: Minimize2,
    category: 'image',
    badge: 'New',
    kind: 'compress-image',
  },
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    description:
      'Shrink PDF file size while optimizing for the best possible quality.',
    icon: FileArchive,
    category: 'pdf',
    badge: 'Popular',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Compress PDF',
      stageLabel: 'Compressing bytes...',
      optionsTitle: 'Compression level',
      defaultOption: 'recommended',
      options: [
        {
          id: 'extreme',
          label: 'Extreme Compression',
          description: 'Smallest file, lower quality',
          ratio: 0.28,
          quality: 1,
        },
        {
          id: 'recommended',
          label: 'Recommended',
          description: 'Good quality, good compression',
          ratio: 0.56,
          quality: 2,
        },
        {
          id: 'low',
          label: 'Low Compression',
          description: 'High quality, larger file',
          ratio: 0.82,
          quality: 3,
        },
      ],
      successTitle: 'Your PDF has been compressed',
      outputSuffix: '_compressed',
    },
  },
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    description:
      'Combine multiple PDFs into a single document in the order you choose.',
    icon: Merge,
    category: 'pdf',
    badge: 'Popular',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'Two or more PDF documents',
      multiple: true,
      actionLabel: 'Merge PDFs',
      stageLabel: 'Merging pages...',
      successTitle: 'Your PDFs have been merged',
      outputSuffix: '_merged',
    },
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    description:
      'Extract pages or separate a large PDF into smaller, focused files.',
    icon: Split,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Split PDF',
      stageLabel: 'Separating pages...',
      optionsTitle: 'Split mode',
      defaultOption: 'every',
      options: [
        { id: 'every', label: 'Every page', description: 'One file per page' },
        { id: 'half', label: 'In half', description: 'Two equal parts' },
        { id: 'odd', label: 'Odd / even', description: 'Group by parity' },
      ],
      successTitle: 'Your PDF has been split',
      outputSuffix: '_split',
    },
  },
  {
    id: 'edit-pdf',
    name: 'Edit PDF',
    description:
      'Add text annotations, highlights, and custom notes directly onto your PDF pages.',
    icon: FileEdit,
    category: 'pdf',
    badge: 'New',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Save Edited PDF',
      stageLabel: 'Applying edits...',
      optionsTitle: 'Edit mode',
      defaultOption: 'annotate',
      options: [
        { id: 'annotate', label: 'Text & Notes', description: 'Add clean text overlays' },
        { id: 'highlight', label: 'Highlight', description: 'Emphasize key sections' },
        { id: 'redact', label: 'Whiteout', description: 'Cover sensitive details' },
      ],
      successTitle: 'Your edited PDF is ready',
      outputSuffix: '_edited',
    },
  },
  {
    id: 'sign-pdf',
    name: 'Sign PDF',
    description:
      'Apply a crisp electronic signature or initials to contracts and forms in seconds.',
    icon: PenTool,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Sign PDF',
      stageLabel: 'Embedding signature...',
      optionsTitle: 'Signature placement',
      defaultOption: 'last-page',
      options: [
        { id: 'last-page', label: 'Last page', description: 'Bottom right of final page' },
        { id: 'every-page', label: 'Every page', description: 'Initials on all pages' },
        { id: 'first-page', label: 'First page', description: 'Bottom of page 1' },
      ],
      successTitle: 'Your PDF has been signed',
      outputSuffix: '_signed',
    },
  },
  {
    id: 'rotate-pdf',
    name: 'Rotate PDF',
    description:
      'Fix sideways scans by rotating every page of your PDF at once.',
    icon: RotateCw,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Rotate PDF',
      stageLabel: 'Rotating pages...',
      optionsTitle: 'Rotation',
      defaultOption: '90',
      options: [
        { id: '90', label: '90° clockwise', description: 'Quarter turn right' },
        { id: '180', label: '180°', description: 'Upside down' },
        { id: '270', label: '90° counter', description: 'Quarter turn left' },
      ],
      successTitle: 'Your PDF has been rotated',
      outputSuffix: '_rotated',
    },
  },
  {
    id: 'watermark-pdf',
    name: 'Watermark PDF',
    description:
      'Stamp a diagonal text or brand watermark across every page of your PDF.',
    icon: Droplets,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Add Watermark',
      stageLabel: 'Stamping watermark...',
      optionsTitle: 'Watermark style',
      defaultOption: 'confidential',
      options: [
        { id: 'confidential', label: 'CONFIDENTIAL', description: 'Diagonal semi-transparent stamp' },
        { id: 'draft', label: 'DRAFT', description: 'Centered review watermark' },
        { id: 'copyright', label: 'Copyright Footer', description: 'Subtle bottom stamp' },
      ],
      successTitle: 'Watermark added to your PDF',
      outputSuffix: '_watermarked',
    },
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    description:
      'Convert DOCX documents into polished, universally readable PDF files.',
    icon: FileText,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.docx', '.doc'],
      acceptLabel: 'Word documents (.docx) up to 100 MB',
      actionLabel: 'Convert to PDF',
      stageLabel: 'Converting format...',
      successTitle: 'Your document is now a PDF',
      outputSuffix: '',
    },
  },
  {
    id: 'excel-to-pdf',
    name: 'Excel to PDF',
    description:
      'Turn XLSX and CSV spreadsheets into clean, print-ready PDF tables.',
    icon: FileSpreadsheet,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.xlsx', '.xls', '.csv'],
      acceptLabel: 'Excel spreadsheets (.xlsx, .csv)',
      actionLabel: 'Convert to PDF',
      stageLabel: 'Formatting spreadsheet...',
      optionsTitle: 'Page orientation',
      defaultOption: 'landscape',
      options: [
        { id: 'landscape', label: 'Landscape', description: 'Best for wide tables' },
        { id: 'portrait', label: 'Portrait', description: 'Standard vertical page' },
      ],
      successTitle: 'Your spreadsheet is now a PDF',
      outputSuffix: '',
    },
  },
  {
    id: 'pdf-to-powerpoint',
    name: 'PDF to PowerPoint',
    description:
      'Convert PDF pages into editable PPTX presentation slides in seconds.',
    icon: Presentation,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Convert to PPTX',
      stageLabel: 'Building slides...',
      successTitle: 'Your PowerPoint deck is ready',
      outputSuffix: '_slides',
    },
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    description:
      'Extract every page of a PDF into high-resolution JPG images.',
    icon: FileImage,
    category: 'image',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Convert to JPG',
      stageLabel: 'Rendering pages...',
      optionsTitle: 'Image quality',
      defaultOption: 'high',
      options: [
        { id: 'high', label: 'High (300 DPI)', description: 'Crisp print & zoom quality' },
        { id: 'standard', label: 'Standard (150 DPI)', description: 'Balanced file size for web' },
      ],
      successTitle: 'Your PDF pages are now JPGs',
      outputSuffix: '_pages',
    },
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    description:
      'Turn photos and screenshots into a clean, shareable PDF document.',
    icon: Images,
    category: 'image',
    kind: 'simulated',
    simulated: {
      accept: ['.jpg', '.jpeg', '.png'],
      acceptLabel: 'JPG or PNG images',
      multiple: true,
      actionLabel: 'Convert to PDF',
      stageLabel: 'Converting format...',
      successTitle: 'Your images are now a PDF',
      outputSuffix: '_images',
    },
  },
  {
    id: 'organize-pdf',
    name: 'Organize PDF',
    description:
      'Reorder, duplicate, or delete unwanted pages inside your PDF document.',
    icon: LayoutGrid,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Save Organized PDF',
      stageLabel: 'Reordering pages...',
      optionsTitle: 'Quick sort',
      defaultOption: 'reverse',
      options: [
        { id: 'reverse', label: 'Reverse order', description: 'Flip last page to first' },
        { id: 'odd-only', label: 'Keep odd pages', description: 'Remove even-numbered pages' },
        { id: 'even-only', label: 'Keep even pages', description: 'Remove odd-numbered pages' },
      ],
      successTitle: 'Your organized PDF is ready',
      outputSuffix: '_organized',
    },
  },
  {
    id: 'scan-pdf',
    name: 'Scan PDF',
    description:
      'Enhance document photos with crisp contrast and convert them into a clean PDF.',
    icon: Camera,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.jpg', '.jpeg', '.png', '.webp'],
      acceptLabel: 'Camera photos or scanned images',
      multiple: true,
      actionLabel: 'Create Scanned PDF',
      stageLabel: 'Enhancing document scan...',
      optionsTitle: 'Scan filter',
      defaultOption: 'bw',
      options: [
        { id: 'bw', label: 'Crisp Document (B&W)', description: 'High-contrast text clarity' },
        { id: 'color', label: 'Enhanced Color', description: 'Brightened original colors' },
      ],
      successTitle: 'Your scanned PDF is ready',
      outputSuffix: '_scanned',
    },
  },
  {
    id: 'page-numbers',
    name: 'Page Numbers',
    description:
      'Add clean, customizable page numbering to the header or footer of your PDF.',
    icon: Hash,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Add Page Numbers',
      stageLabel: 'Numbering pages...',
      optionsTitle: 'Position',
      defaultOption: 'bottom-center',
      options: [
        { id: 'bottom-center', label: 'Bottom Center', description: 'Classic centered footer' },
        { id: 'bottom-right', label: 'Bottom Right', description: 'Right-aligned footer' },
        { id: 'top-right', label: 'Top Right', description: 'Clean header numbering' },
      ],
      successTitle: 'Page numbers added to your PDF',
      outputSuffix: '_numbered',
    },
  },
  {
    id: 'crop-pdf',
    name: 'Crop PDF',
    description:
      'Trim extra white margins and resize visible page boundaries across your PDF.',
    icon: Crop,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Crop PDF',
      stageLabel: 'Trimming margins...',
      optionsTitle: 'Margin trim',
      defaultOption: 'medium',
      options: [
        { id: 'light', label: 'Light Trim (5%)', description: 'Remove thin outer borders' },
        { id: 'medium', label: 'Medium Trim (10%)', description: 'Standard margin cleanup' },
        { id: 'tight', label: 'Tight Trim (15%)', description: 'Focus tightly on content' },
      ],
      successTitle: 'Your PDF has been cropped',
      outputSuffix: '_cropped',
    },
  },
  {
    id: 'ai-summarizer',
    name: 'AI Summarizer',
    description:
      'Extract key takeaways, bullet points, and executive summaries from long PDFs.',
    icon: Sparkles,
    category: 'pdf',
    badge: 'AI',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Summarize PDF',
      stageLabel: 'Analyzing document...',
      optionsTitle: 'Summary length',
      defaultOption: 'bullets',
      options: [
        { id: 'bullets', label: 'Key Bullet Points', description: 'Quick scannable highlights' },
        { id: 'brief', label: 'Short Paragraph', description: '3–5 sentence overview' },
        { id: 'detailed', label: 'Detailed Outline', description: 'Section-by-section breakdown' },
      ],
      successTitle: 'Your PDF summary is ready',
      outputSuffix: '_summary',
    },
  },
  {
    id: 'translate-pdf',
    name: 'Translate PDF',
    description:
      'Translate PDF text into major world languages while keeping your document clean.',
    icon: Languages,
    category: 'pdf',
    badge: 'AI',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Translate PDF',
      stageLabel: 'Translating content...',
      optionsTitle: 'Target language',
      defaultOption: 'en',
      options: [
        { id: 'en', label: 'English', description: 'Translate document to English' },
        { id: 'hi', label: 'Hindi', description: 'Translate document to Hindi' },
        { id: 'es', label: 'Spanish', description: 'Translate document to Spanish' },
        { id: 'fr', label: 'French', description: 'Translate document to French' },
      ],
      successTitle: 'Your translated PDF is ready',
      outputSuffix: '_translated',
    },
  },
  {
    id: 'pdf-forms',
    name: 'PDF Forms',
    description:
      'Fill out interactive PDF fields or flatten completed forms so they cannot be altered.',
    icon: FileInput,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'Fillable PDF forms up to 100 MB',
      actionLabel: 'Process Form',
      stageLabel: 'Updating form fields...',
      optionsTitle: 'Form action',
      defaultOption: 'flatten',
      options: [
        { id: 'flatten', label: 'Flatten Form', description: 'Lock filled values permanently' },
        { id: 'clear', label: 'Reset Fields', description: 'Clear all form inputs to blank' },
      ],
      successTitle: 'Your PDF form is ready',
      outputSuffix: '_form',
    },
  },
  {
    id: 'compare-pdf',
    name: 'Compare PDF',
    description:
      'Compare two versions of a PDF side by side to spot text or layout changes.',
    icon: FileDiff,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'Select two PDF files to compare',
      multiple: true,
      actionLabel: 'Compare PDFs',
      stageLabel: 'Comparing documents...',
      successTitle: 'Comparison report generated',
      outputSuffix: '_comparison',
    },
  },
  {
    id: 'protect-pdf',
    name: 'Protect PDF',
    description:
      'Encrypt sensitive PDFs so only the right people can open them.',
    icon: FileLock,
    category: 'pdf',
    kind: 'simulated',
    simulated: {
      accept: ['.pdf'],
      acceptLabel: 'PDF documents up to 100 MB',
      actionLabel: 'Protect PDF',
      stageLabel: 'Encrypting document...',
      optionsTitle: 'Encryption strength',
      defaultOption: 'aes256',
      options: [
        { id: 'aes128', label: 'AES-128', description: 'Broad compatibility' },
        { id: 'aes256', label: 'AES-256', description: 'Maximum security' },
      ],
      successTitle: 'Your PDF is protected',
      outputSuffix: '_protected',
    },
  },
]

export function getTool(id: string) {
  return TOOLS.find((tool) => tool.id === id)
}
