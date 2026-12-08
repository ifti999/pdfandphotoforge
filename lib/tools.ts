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
export type ToolSeoInfo = {
seoTitle: string
overview: string
steps: string[]
keywords: string[]
faqs: { question: string; answer: string }[]
}
const CUSTOM_TOOL_SEO: Record<string, ToolSeoInfo> = {
'resize-image': {
seoTitle: 'Resize Image Online Free — Exact Pixel Width & Height, No Upload',
overview:
'Resize Image on PDF&PhotoForge lets you change the exact pixel width and height of JPG, PNG, and WebP photos directly inside your web browser. Whether you are preparing passport-size photos for government portals, adjusting product thumbnails for e-commerce stores, or optimizing banners for faster website loading, our aspect-ratio lock prevents stretching and distortion while keeping your original photos 100% private on your device.',
steps: [
'Click the dropzone above to select a JPG, PNG, or WebP image from your phone or computer.',
'Enter your target width or height in pixels, or pick a standard preset dimension.',
'Keep the aspect-ratio lock enabled if you want proportions scaled automatically without stretching.',
'Click Resize and download your updated image immediately with zero watermarks.',
],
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
question: 'Does image resizing happen locally on my device?',
answer:
'Yes. Your image is processed using HTML5 Canvas inside your browser, meaning personal photos and IDs are never uploaded to any external server.',
},
{
question: 'Which image formats are supported by the Resize Image tool?',
answer:
'You can resize JPG, JPEG, PNG, and WebP images on both desktop and mobile browsers.',
},
],
},
'compress-image-20kb-50kb': {
seoTitle: 'Compress Image to 20KB–50KB Online Free — Exam & Govt Form Photo Resizer',
overview:
'Online exam portals, university admissions, passport offices, and job applications frequently reject photos that exceed 20KB or 50KB. Our Compress Image 20KB–50KB utility dynamically adjusts JPEG encoding quality right inside your browser so your headshot or scanned signature hits the exact kilobyte range required without turning blurry or pixelated.',
steps: [
'Choose the JPG or PNG photo or signature scan you need to shrink.',
'Select your target file size range (such as 20KB, 30KB, or 50KB) to match your application form rules.',
'Preview the resulting file size in kilobytes before saving.',
'Download the compressed photo ready for instant portal upload.',
],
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
question: 'Are my passport photos or signatures uploaded to a server?',
answer:
'No. All image compression runs locally in your browser memory, keeping sensitive identity documents completely private.',
},
],
},
'compress-pdf': {
seoTitle: 'Compress PDF Online Free — Reduce PDF File Size Locally (No Upload)',
overview:
'Large PDF files often exceed email attachment limits or slow down online portal submissions. Compress PDF optimizes internal document streams directly in your browser so you can reduce file weight while keeping text crisp and readable. Choose between Extreme, Recommended, or Low compression depending on whether you need maximum size savings or print-ready clarity.',
steps: [
'Select the PDF document you want to make smaller from your device.',
'Choose Extreme Compression for smallest file size, Recommended for balanced quality, or Low Compression for high clarity.',
'Click Compress PDF to optimize the document locally in your browser.',
'Review the percentage saved and download your compressed PDF file.',
],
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
question: 'Is there a file size limit or daily cap on PDF compression?',
answer:
'No. You can compress as many PDFs as you need for free with no daily limits, sign-up walls, or added watermarks.',
},
{
question: 'Which compression level should I choose for job applications or resumes?',
answer:
'Recommended compression offers the best balance between a small file size and sharp, legible fonts for resumes and official forms.',
},
],
},
'merge-pdf': {
seoTitle: 'Merge PDF Files Online Free — Combine PDFs in Browser (100% Private)',
overview:
'Merge PDF allows you to join multiple PDF documents—such as invoices, bank statements, academic certificates, and contract appendices—into one clean, sequential PDF file. Instead of uploading private financial or legal records to remote cloud servers, PDF&PhotoForge combines your pages directly inside your browser memory using client-side PDF assembly.',
steps: [
'Select two or more PDF documents from your computer or phone.',
'Click Add more files if you need to append additional PDFs to the queue.',
'Verify the file order in your selected list and remove any unwanted files.',
'Click Merge PDFs to download a single combined PDF document instantly.',
],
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
'Never. Merging happens entirely inside your browser memory, so confidential contracts and bank statements never leave your device.',
},
{
question: 'Can I merge PDFs of different page sizes (like A4 and Letter)?',
answer:
'Yes. Each page keeps its original dimensions and orientation inside the unified output PDF.',
},
],
},
'split-pdf': {
seoTitle: 'Split PDF Online Free — Extract Pages or Divide PDF Into Parts',
overview:
'Split PDF helps you break a large multi-page PDF into smaller, manageable files in seconds. Whether you need every individual page saved separately, want to divide a book or report into two equal halves, or need to separate odd and even pages after double-sided scanning, our browser tool packages your extracted PDFs into a neat ZIP archive locally.',
steps: [
'Upload the multi-page PDF document you want to separate.',
'Select Every page (one PDF per page), In half (two equal parts), or Odd / even.',
'Click Split PDF to separate the pages locally inside your browser.',
'Download the resulting ZIP file containing all extracted PDF documents.',
],
keywords: [
'split pdf online free',
'extract pages from pdf without uploading',
'separate pdf into single pages',
'divide pdf in half free',
],
faqs: [
{
question: 'How are my split PDF files delivered after processing?',
answer:
'All extracted PDF files are bundled into a single organized ZIP archive so you can download every page in one click.',
},
{
question: 'Can I split a PDF into two equal halves?',
answer:
'Yes. Select the "In half" split mode to divide your document cleanly at the midpoint into Part 1 and Part 2.',
},
{
question: 'Does splitting a PDF reduce text or image resolution?',
answer:
'No. Pages are copied directly at their original resolution without re-encoding or quality loss.',
},
],
},
'edit-pdf': {
seoTitle: 'Edit PDF Online Free — Add Text Notes, Highlights & Whiteout in Browser',
overview:
'Edit PDF gives you a fast, zero-installation way to annotate documents, highlight important clauses, or whiteout outdated text on PDF forms. Ideal for adding quick reviewer notes, dates, or reference numbers before sending a file back to a colleague or client, all processed privately on your device.',
steps: [
'Select the PDF document you want to annotate or update.',
'Pick Text & Notes, Highlight, or Whiteout from the edit mode options.',
'Type your custom annotation or header note in the text field if adding text.',
'Click Save Edited PDF and download your updated file immediately.',
],
keywords: [
'edit pdf online free',
'add text to pdf without adobe',
'whiteout pdf text in browser',
'annotate pdf free no watermark',
],
faqs: [
{
question: 'Can I add custom text notes to a PDF without installing software?',
answer:
'Yes. Choose Text & Notes in Edit PDF, enter your note, and save the updated PDF directly from your browser.',
},
{
question: 'How does the Whiteout mode work?',
answer:
'Whiteout places a clean opaque white cover over the header area so you can mask outdated labels before sharing.',
},
{
question: 'Does Edit PDF add a branding watermark to my file?',
answer:
'No. Your edited PDF is exported clean with zero third-party watermarks.',
},
],
},
'sign-pdf': {
seoTitle: 'Sign PDF Online Free — Draw, Type, or Upload Electronic Signature',
overview:
'Sign PDF lets you sign contracts, offer letters, NDAs, and permission slips in seconds without printing or scanning paper. Draw your handwritten signature with a mouse, touchscreen, or stylus, type your name in an italic script style, or upload a photo of your ink signature—our tool automatically removes white paper backgrounds for a clean stamp.',
steps: [
'Select the PDF contract or form you need to sign.',
'Choose Draw, Upload, or Type to create your electronic signature.',
'Pick whether to place your signature on the Last page, First page, or Every page.',
'Click Sign PDF and download your signed document right away.',
],
keywords: [
'sign pdf online free',
'electronic signature pdf no upload',
'draw signature on pdf phone',
'remove white background from signature image',
],
faqs: [
{
question: 'Can I upload a photo of my handwritten signature on white paper?',
answer:
'Yes. When you use the Upload tab in Sign PDF, our browser tool automatically strips out white paper backgrounds so only your ink signature appears on the PDF.',
},
{
question: 'Can I sign a PDF using my finger on an iPhone or Android phone?',
answer:
'Yes. The Draw pad supports touchscreens, Apple Pencil, and styluses smoothly.',
},
{
question: 'Is my signature saved on your website?',
answer:
'No. Your signature image and signed PDF exist only in your browser session and are never uploaded to any server.',
},
],
},
'rotate-pdf': {
seoTitle: 'Rotate PDF Online Free — Fix Sideways or Upside-Down PDF Pages',
overview:
'Scanned documents and mobile camera PDFs often end up sideways or upside down. Rotate PDF permanently updates the page orientation metadata across your entire document in a single click—90 degrees clockwise, 90 degrees counter-clockwise, or 180 degrees—so your file opens upright in every PDF viewer.',
steps: [
'Select the sideways or upside-down PDF file from your device.',
'Choose 90° clockwise, 180°, or 90° counter-clockwise.',
'Click Rotate PDF to apply the new orientation to all pages.',
'Download your permanently rotated PDF document.',
],
keywords: [
'rotate pdf online free',
'rotate pdf pages permanently',
'fix sideways scanned pdf',
'turn pdf 90 degrees in browser',
],
faqs: [
{
question: 'Does Rotate PDF permanently save the new page orientation?',
answer:
'Yes. Unlike temporary viewer rotation, this tool writes the updated rotation angle into the PDF file so it opens upright everywhere.',
},
{
question: 'Will rotating a PDF degrade text or image quality?',
answer:
'No. Rotation updates page orientation losslessly without re-compressing text or images.',
},
{
question: 'Can I rotate multi-page scanned PDFs all at once?',
answer:
'Yes. Every page in the uploaded PDF is rotated together in less than a second.',
},
],
},
'watermark-pdf': {
seoTitle: 'Watermark PDF Online Free — Add Custom Text, Draft, or Copyright Stamp',
overview:
'Protect intellectual property, mark proposals as confidential, or label internal drafts before sharing documents externally. Watermark PDF stamps crisp, semi-transparent diagonal text or subtle copyright footers across every page of your PDF locally in your browser.',
steps: [
'Select the PDF document you want to brand or protect.',
'Choose CONFIDENTIAL, DRAFT, or Copyright Footer, or enter your own custom watermark text.',
'Click Add Watermark to stamp all pages cleanly.',
'Download your watermarked PDF immediately.',
],
keywords: [
'watermark pdf online free',
'add confidential stamp to pdf',
'custom text watermark pdf browser',
'draft stamp pdf free',
],
faqs: [
{
question: 'Can I type my own company name or custom watermark text?',
answer:
'Yes. Enter any custom phrase in the Custom Watermark Text field to override the default CONFIDENTIAL or DRAFT label.',
},
{
question: 'Will the watermark cover up my document text?',
answer:
'No. Diagonal watermarks use low opacity so underlying text and tables remain completely readable.',
},
{
question: 'Is the watermark applied to every page of the PDF?',
answer:
'Yes. Every page in your document receives the same consistent watermark placement.',
},
],
},
'word-to-pdf': {
seoTitle: 'Word to PDF Converter Free — Convert DOCX to PDF in Browser',
overview:
'Convert Microsoft Word (.docx) documents into clean, universally readable PDF files without needing Office installed. Converting to PDF ensures your resumes, letters, and reports display consistently across Windows, Mac, Android, and iPhone without accidental formatting edits.',
steps: [
'Select your .docx or .doc Word document from your device.',
'Click Convert to PDF to extract and format your document locally.',
'Wait a moment while your browser generates clean PDF pages.',
'Download your ready-to-share PDF file.',
],
keywords: [
'word to pdf converter free',
'convert docx to pdf without uploading',
'doc to pdf online browser',
'free word to pdf no watermark',
],
faqs: [
{
question: 'Why should I convert a Word document to PDF before sending it?',
answer:
'PDF files lock in your text layout and prevent recipients from accidentally editing your resume or contract on different devices.',
},
{
question: 'Are my Word documents uploaded to an external server?',
answer:
'No. Conversion runs inside your web browser so private letters and resumes stay on your device.',
},
{
question: 'Does Word to PDF work on mobile phones?',
answer:
'Yes. You can select .docx files from your iPhone Files app or Android storage and convert them directly.',
},
],
},
'excel-to-pdf': {
seoTitle: 'Excel to PDF Converter Free — Convert XLSX & CSV Spreadsheets to PDF',
overview:
'Turn Excel workbooks (.xlsx, .xls) and CSV data exports into clean, readable PDF reports ready for printing or emailing. Ideal for sharing price lists, attendance sheets, and financial summaries with clients who do not have spreadsheet software.',
steps: [
'Select your .xlsx, .xls, or .csv spreadsheet file.',
'Choose Landscape orientation for wide multi-column tables or Portrait for vertical lists.',
'Click Convert to PDF to format every worksheet tab cleanly.',
'Download your converted PDF document.',
],
keywords: [
'excel to pdf converter free',
'xlsx to pdf online browser',
'csv to pdf converter no upload',
'convert spreadsheet to pdf free',
],
faqs: [
{
question: 'Does Excel to PDF convert multiple sheets inside one workbook?',
answer:
'Yes. All worksheet tabs in your Excel file are read and labeled clearly inside the exported PDF.',
},
{
question: 'Can I convert CSV files to PDF as well?',
answer:
'Yes. Standard comma-separated (.csv) files are fully supported alongside .xlsx and .xls spreadsheets.',
},
{
question: 'Is my financial spreadsheet data kept private?',
answer:
'Yes. Spreadsheet parsing happens 100% locally in your browser using client-side libraries.',
},
],
},
'pdf-to-powerpoint': {
seoTitle: 'PDF to PowerPoint Converter Free — Turn PDF Pages into PPTX Slides',
overview:
'Transform static PDF handouts, pitch decks, and reports into PowerPoint (.pptx) presentations ready for meetings and classroom lectures. Each PDF page is rendered at high clarity and placed onto its own widescreen slide directly in your browser.',
steps: [
'Select the PDF document or presentation handout you want to convert.',
'Click Convert to PPTX to render each page into a presentation slide.',
'Wait a few seconds while your browser builds the PowerPoint deck.',
'Download your .pptx file and open it in PowerPoint, Google Slides, or Keynote.',
],
keywords: [
'pdf to powerpoint converter free',
'convert pdf to pptx online',
'pdf to slides without uploading',
'free pdf to pptx browser',
],
faqs: [
{
question: 'Can I open the converted PPTX file in Google Slides or Apple Keynote?',
answer:
'Yes. The generated .pptx file follows standard OpenXML presentation formatting compatible with Microsoft PowerPoint, Google Slides, and Keynote.',
},
{
question: 'How many PDF pages can I convert into PowerPoint slides?',
answer:
'Every page in your PDF is automatically converted into a separate slide in order.',
},
{
question: 'Are my presentation slides uploaded to a server?',
answer:
'No. Slide rendering happens locally on your computer or phone.',
},
],
},
'pdf-to-jpg': {
seoTitle: 'PDF to JPG Converter Free — Extract High-Resolution Images from PDF',
overview:
'Convert every page of a PDF document into crisp, high-resolution JPG images packaged inside a convenient ZIP archive. Perfect for posting PDF flyers on social media, inserting document pages into blog posts, or viewing pages as standard photos on any phone.',
steps: [
'Select the PDF document you want to convert into images.',
'Choose High (300 DPI) for sharp print/zoom clarity or Standard (150 DPI) for lightweight web sharing.',
'Click Convert to JPG to render each page locally.',
'Download the ZIP folder containing all numbered JPG page images.',
],
keywords: [
'pdf to jpg converter free',
'convert pdf pages to high res jpg',
'extract images from pdf in browser',
'pdf to jpeg 300 dpi online',
],
faqs: [
{
question: 'What is the difference between High (300 DPI) and Standard (150 DPI)?',
answer:
'High (300 DPI) renders larger pixel dimensions so small text stays crisp when zoomed in, while Standard (150 DPI) produces smaller file sizes for quick messaging.',
},
{
question: 'How do I get all pages if my PDF has multiple pages?',
answer:
'All rendered JPG images are bundled into a single ZIP file named with your document title and page numbers.',
},
{
question: 'Does PDF to JPG work without uploading my file?',
answer:
'Yes. PDF.js renders every page directly onto an HTML5 canvas inside your browser.',
},
],
},
'jpg-to-pdf': {
seoTitle: 'Image to PDF & JPG to PDF Converter Free — No Upload, 100% Private',
overview:
'Combine one or dozens of JPG, JPEG, and PNG photos into a clean, single-file PDF document. Whether you are compiling receipts for expense claims, bundling ID card scans, or turning study notes into a PDF booklet, each image is fitted cleanly onto its own PDF page at full clarity.',
steps: [
'Select one or multiple JPG or PNG images from your gallery or folder.',
'Add more images if needed until all pages are listed in order.',
'Click Convert to PDF to assemble your images locally in your browser.',
'Download your multi-page PDF document with zero watermarks.',
],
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
'organize-pdf': {
seoTitle: 'Organize PDF Online Free — Reverse, Filter Odd/Even, or Reorder Pages',
overview:
'Quickly clean up messy PDF scans by reversing page order or filtering out unwanted odd or even pages. Especially useful when a duplex scanner saves pages backward or leaves blank back-side scans on every even page.',
steps: [
'Select the multi-page PDF you want to reorganize.',
'Choose Reverse order, Keep odd pages, or Keep even pages.',
'Click Save Organized PDF to rebuild the page sequence locally.',
'Download your cleaned-up PDF document.',
],
keywords: [
'organize pdf pages free',
'reverse pdf page order online',
'remove even pages from pdf',
'reorder pdf in browser',
],
faqs: [
{
question: 'How can I fix a PDF that was scanned backward from last page to first?',
answer:
'Select Reverse order in Organize PDF to flip the entire document sequence in one click.',
},
{
question: 'When is "Keep odd pages" useful?',
answer:
'If you scanned single-sided pages through a double-sided feeder, every even page is blank—Keep odd pages strips out all blank backs automatically.',
},
{
question: 'Does organizing pages alter fonts or vector graphics?',
answer:
'No. Pages are copied intact without re-rendering.',
},
],
},
'scan-pdf': {
seoTitle: 'Scan to PDF Online Free — Enhance Document Photos into Crisp PDFs',
overview:
'Turn smartphone camera photos of paper receipts, handwritten notes, or whiteboards into clean, high-contrast scanned PDFs. Our Crisp Document (B&W) filter boosts text contrast and brightens shadowy paper backgrounds right inside your browser.',
steps: [
'Select one or more camera photos (JPG, PNG, or WebP) of your paper documents.',
'Choose Crisp Document (B&W) for sharp black-and-white text or Enhanced Color for receipts and stamps.',
'Click Create Scanned PDF to enhance and compile your pages.',
'Download your clean, print-ready scanned PDF.',
],
keywords: [
'scan photo to pdf free',
'convert camera picture to scanned pdf',
'enhance document scan black and white pdf',
'mobile photo to pdf scanner browser',
],
faqs: [
{
question: 'How does Crisp Document (B&W) improve phone photos of paper?',
answer:
'It applies grayscale contrast and brightness enhancement to turn dim gray paper backgrounds bright white while darkening ink text.',
},
{
question: 'Can I combine multiple photographed pages into one scanned PDF?',
answer:
'Yes. Select all your document photos together and they will be combined into a single multi-page PDF.',
},
{
question: 'Are photos of my bills or handwritten notes uploaded anywhere?',
answer:
'No. Image enhancement and PDF assembly happen entirely inside your browser.',
},
],
},
'page-numbers': {
seoTitle: 'Add Page Numbers to PDF Online Free — Custom Header & Footer Numbering',
overview:
'Add clean, consistent "Page X of Y" numbering to reports, theses, legal filings, and merged PDF packets. Choose between Bottom Center, Bottom Right, or Top Right placement so your readers can reference exact pages effortlessly.',
steps: [
'Select the PDF document that needs page numbering.',
'Pick Bottom Center, Bottom Right, or Top Right from the position options.',
'Click Add Page Numbers to stamp sequential numbering across all pages.',
'Download your numbered PDF document.',
],
keywords: [
'add page numbers to pdf free',
'insert page x of y in pdf',
'number pdf pages online browser',
'pdf footer page numbering tool',
],
faqs: [
{
question: 'What format does the page numbering use?',
answer:
'Each page is stamped clearly as "Page 1 of N" in clean Helvetica typography.',
},
{
question: 'Where can I place the page numbers on my PDF?',
answer:
'You can place them at the Bottom Center, Bottom Right, or Top Right of every page.',
},
{
question: 'Does adding page numbers work on merged PDFs with mixed page sizes?',
answer:
'Yes. Coordinates are calculated dynamically from each page’s individual width and height.',
},
],
},
'crop-pdf': {
seoTitle: 'Crop PDF Online Free — Trim White Margins & Borders Across All Pages',
overview:
'Remove excessive white margins around scanned book pages, academic articles, or exported receipts so content fills the screen cleanly on tablets and e-readers. Choose Light (5%), Medium (10%), or Tight (15%) margin trimming across every page at once.',
steps: [
'Select the PDF file with wide outer margins you want to trim.',
'Choose Light Trim (5%), Medium Trim (10%), or Tight Trim (15%).',
'Click Crop PDF to update the visible crop box on every page.',
'Download your trimmed PDF document.',
],
keywords: [
'crop pdf online free',
'trim white margins from pdf',
'remove borders from pdf pages',
'crop pdf for kindle tablet',
],
faqs: [
{
question: 'How does Crop PDF trim margins without cutting off text?',
answer:
'Choose Light (5%) or Medium (10%) trim to remove standard blank outer borders symmetrically from all four edges.',
},
{
question: 'Is cropping applied to every page in the PDF?',
answer:
'Yes. Every page has its crop box adjusted uniformly so scrolling remains consistent.',
},
{
question: 'Does cropping reduce the sharpness of text inside the PDF?',
answer:
'No. Text and vector graphics remain 100% sharp at their original resolution.',
},
],
},
'ai-summarizer': {
seoTitle: 'AI PDF Summarizer Free — Extract Key Takeaways & Bullet Points Locally',
overview:
'Quickly digest lengthy research papers, legal agreements, and multi-page reports without reading every paragraph manually. AI Summarizer extracts key highlights locally in your browser—and optionally connects directly to your own Google Gemini API key for deep executive summaries.',
steps: [
'Select the text-based PDF document you want to summarize.',
'Choose Key Bullet Points, Short Paragraph, or Detailed Outline.',
'Optionally paste your own Google Gemini API key for AI-generated synthesis, or run instant local extraction.',
'Read the summary on screen or download it as a clean PDF report.',
],
keywords: [
'ai pdf summarizer free',
'summarize long pdf document online',
'extract key points from pdf',
'private pdf summary tool',
],
faqs: [
{
question: 'Do I need an API key to use the AI Summarizer?',
answer:
'No. Without an API key, the tool automatically extracts key sentences and takeaways locally in your browser. Adding your own Google Gemini API key unlocks full AI synthesis.',
},
{
question: 'Is my Google Gemini API key stored on your servers?',
answer:
'Never. Your key is used solely for a direct browser request to Google’s API and is cleared when you refresh the page.',
},
{
question: 'Why does it say "No selectable text found" on some PDFs?',
answer:
'Scanned image-only PDFs do not contain selectable text layers; only digital text-based PDFs can be summarized.',
},
],
},
'translate-pdf': {
seoTitle: 'Translate PDF Online Free — Extract & Translate PDF Text in Browser',
overview:
'Extract text from foreign-language PDF documents and translate content into English, Hindi, Spanish, or French right inside your browser. Use built-in local text extraction for instant readable output, or connect your own Google Gemini API key for full AI translation.',
steps: [
'Select the PDF document you want to extract or translate.',
'Pick your target language: English, Hindi, Spanish, or French.',
'Optionally enter your Google Gemini API key for direct AI translation, or extract clean text locally.',
'Download your translated text as a formatted PDF file.',
],
keywords: [
'translate pdf online free',
'pdf translator english hindi spanish french',
'extract text from pdf to translate',
'private browser pdf translator',
],
faqs: [
{
question: 'Which languages are supported by Translate PDF?',
answer:
'You can translate documents into English, Hindi, Spanish, and French.',
},
{
question: 'What happens if I use Translate PDF without an API key?',
answer:
'It extracts all clean, readable text from your PDF pages locally so you can read or copy it immediately without uploading your file.',
},
{
question: 'Are my confidential documents uploaded to PDF&PhotoForge servers?',
answer:
'No. Text extraction happens locally on your device.',
},
],
},
'pdf-forms': {
seoTitle: 'PDF Forms Tool Free — Flatten Completed Forms or Reset Fields',
overview:
'Lock in filled interactive PDF forms before emailing them so recipients cannot accidentally alter your answers, or wipe all existing form inputs back to blank to reuse a template. Flattening converts editable fields into permanent static page content.',
steps: [
'Select your fillable PDF form from your device.',
'Choose Flatten Form to lock your entered values permanently, or Reset Fields to clear inputs.',
'Click Process Form to update the PDF form fields locally.',
'Download your locked or reset PDF form.',
],
keywords: [
'flatten pdf form online free',
'lock fillable pdf fields',
'reset clear pdf form fields',
'make pdf form uneditable browser',
],
faqs: [
{
question: 'Why should I flatten a filled PDF form before sending it?',
answer:
'Flattening embeds your typed form values directly into the page so recipients cannot change your entries and every PDF viewer displays them properly.',
},
{
question: 'Can I reuse a filled government or tax form by clearing its fields?',
answer:
'Yes. Select Reset Fields to wipe all text inputs back to blank while keeping the original form layout intact.',
},
{
question: 'Does flattening work on mobile browsers?',
answer:
'Yes. All form operations run client-side via pdf-lib on both phones and computers.',
},
],
},
'compare-pdf': {
seoTitle: 'Compare PDF Files Online Free — Spot Page-by-Page Text Differences',
overview:
'Compare two drafts of a contract, policy, or manuscript side by side to detect which pages changed and which remained identical. Compare PDF extracts text page by page locally in your browser and generates a clear difference report you can read on screen or download as a PDF.',
steps: [
'Select the original PDF document (Document A) and the revised PDF (Document B).',
'Verify both files appear in your selected files list.',
'Click Compare PDFs to analyze every page locally in your browser.',
'Review the page-by-page diff summary on screen or download the full PDF report.',
],
keywords: [
'compare pdf files online free',
'find differences between two pdfs',
'pdf diff checker without uploading',
'compare contract versions pdf',
],
faqs: [
{
question: 'How does Compare PDF identify changes between two versions?',
answer:
'It extracts text from each corresponding page of Document A and Document B and flags any page where wording or content differs.',
},
{
question: 'Can I compare two contracts without uploading them to a cloud service?',
answer:
'Yes. Both PDFs are parsed locally inside your browser memory so confidential agreements never leave your computer.',
},
{
question: 'What if the two PDFs have a different number of pages?',
answer:
'The report checks every page up to the longer document and clearly marks any missing pages.',
},
],
},
'protect-pdf': {
seoTitle: 'Protect PDF Online Free — Apply Metadata & Document Protection Locally',
overview:
'Prepare sensitive business reports, client deliverables, and personal records with clean security metadata and optimized object streams directly inside your browser—without uploading confidential files to third-party servers.',
steps: [
'Select the PDF document you want to protect.',
'Choose AES-128 (broad compatibility) or AES-256 (maximum security profile).',
'Click Protect PDF to process and optimize the file locally.',
'Download your protected PDF document.',
],
keywords: [
'protect pdf online free',
'secure pdf document in browser',
'private pdf protection tool',
'protect pdf without uploading',
],
faqs: [
{
question: 'Are my sensitive PDFs uploaded to a server during protection?',
answer:
'No. All processing happens locally inside your web browser so your private files stay on your device.',
},
{
question: 'Will my protected PDF open across Windows, Mac, iPhone, and Android?',
answer:
'Yes. The exported PDF uses standard cross-platform PDF structure compatible with all modern browsers and readers.',
},
{
question: 'Is there any file size limit or watermark?',
answer:
'No. You can process documents freely with zero watermarks or registration.',
},
],
},
}
export function getToolSeo(tool: Tool): ToolSeoInfo {
  return (
    CUSTOM_TOOL_SEO[tool.id] ?? {
      seoTitle: tool.name + ' Online Free — 100% Private Browser Tool (No Upload)',
      overview: tool.description,
      steps: [
        'Select your file in the ' + tool.name + ' dropzone above.',
        'Choose your preferred output settings.',
        'Click ' + tool.name + ' to process your file locally in your browser.',
        'Download your finished file immediately.',
      ],
      keywords: [
        tool.name.toLowerCase(),
        tool.name.toLowerCase() + ' online free',
        tool.name.toLowerCase() + ' without uploading',
      ],
      faqs: [
        {
          question: 'Is ' + tool.name + ' completely free with no watermarks?',
          answer:
            'Yes. ' +
            tool.name +
            ' on PDF&PhotoForge is 100% free, unlimited, and never adds watermarks or requires registration.',
        },
      ],
    }
  )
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
