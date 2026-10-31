import {
  FileArchive,
  FileLock,
  FileText,
  Images,
  Merge,
  RotateCw,
  Scaling,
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
  kind: 'resize' | 'simulated'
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
    id: 'merge-pdf',
    name: 'Merge PDF',
    description:
      'Combine multiple PDFs into a single document in the order you choose.',
    icon: Merge,
    category: 'pdf',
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
