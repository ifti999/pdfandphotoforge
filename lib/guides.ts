export type Guide = {
  slug: string
  title: string
  description: string
  readTime: string
  category: string
  relatedToolId: string
  sections: { heading: string; paragraphs: string[] }[]
}

export const GUIDES: Guide[] = [
  {
    slug: 'compress-photo-20kb-50kb-for-exam-forms',
    title: 'How to Compress Passport Photos & Signatures to 20KB–50KB for Online Exam Forms',
    description:
      'Step-by-step guide to shrinking JPG and PNG photos to exact 20KB–50KB file limits for SSC, UPSC, university admissions, and government portals without losing clarity.',
    readTime: '4 min read',
    category: 'Image Optimization',
    relatedToolId: 'compress-image-20kb-50kb',
    sections: [
      {
        heading: 'Why Online Portals Reject Photo & Signature Uploads',
        paragraphs: [
          'Government recruitment boards, university admission portals, and passport application forms enforce strict file-size caps—typically requiring passport-size photographs between 20KB and 50KB and handwritten signatures between 10KB and 20KB. Modern smartphone cameras capture images between 3MB and 8MB, which immediately triggers upload errors.',
          'Simply cropping a photo does not always reduce its file size enough because uncompressed pixel data and camera metadata keep the file heavy.',
        ],
      },
      {
        heading: 'How to Hit the Exact 20KB–50KB Range Without Blurry Text',
        paragraphs: [
          'First, resize the image to sensible pixel dimensions (for example, 200×230 pixels for a passport photo or 140×60 pixels for a signature) using our Resize Image tool. Reducing excess megapixels allows JPEG compression to preserve sharp facial features and dark ink strokes.',
          'Next, open our Compress Image 20KB–50KB tool, upload your image, and select your target file size. Because all processing runs locally in your browser, sensitive identity photos never leave your phone or computer.',
        ],
      },
      {
        heading: 'Best Practices Before Submitting Your Application',
        paragraphs: [
          'Always scan or photograph your signature on plain white unruled paper using black or dark blue ink in bright, even lighting. Check the downloaded file properties to confirm it is in .JPG or .JPEG format and falls comfortably inside the portal’s minimum and maximum kilobyte limits.',
        ],
      },
    ],
  },
  {
    slug: 'merge-pdfs-safely-without-uploading-sensitive-files',
    title: 'How to Merge Multiple PDF Files Safely Without Uploading Private Documents',
    description:
      'Learn why client-side PDF merging protects bank statements, contracts, and tax records compared to traditional cloud PDF websites.',
    readTime: '4 min read',
    category: 'PDF Privacy',
    relatedToolId: 'merge-pdf',
    sections: [
      {
        heading: 'The Hidden Privacy Risk of Traditional Online PDF Mergers',
        paragraphs: [
          'Most free online PDF websites require you to upload your files to a remote cloud server before combining them. When you are merging bank statements, medical records, property deeds, or signed employment contracts, uploading unencrypted documents to third-party servers creates unnecessary privacy exposure.',
        ],
      },
      {
        heading: 'How Client-Side Browser Merging Works',
        paragraphs: [
          'PDF&PhotoForge uses client-side PDF assembly powered by modern browser JavaScript. When you select two or more files in our Merge PDF tool, your browser reads the binary PDF structures directly inside your device’s local RAM, copies each page into a new unified document, and generates a local download link.',
          'Zero bytes are transmitted over the internet during the merge process—meaning it works instantaneously even on slow mobile connections.',
        ],
      },
      {
        heading: 'Tips for Organizing Multi-Document Packets',
        paragraphs: [
          'Before merging, check that sideways scanned pages are rotated upright using Rotate PDF, and use Page Numbers afterward if you want sequential "Page X of Y" numbering across the entire combined packet.',
        ],
      },
    ],
  },
  {
    slug: 'reduce-pdf-file-size-without-losing-quality',
    title: 'How to Reduce PDF File Size for Email & Portal Uploads Without Losing Quality',
    description:
      'Understand what makes PDF files large and how to choose between Extreme, Recommended, and Low compression for resumes, invoices, and reports.',
    readTime: '5 min read',
    category: 'PDF Optimization',
    relatedToolId: 'compress-pdf',
    sections: [
      {
        heading: 'Why Some PDFs Are Huge Even With Only a Few Pages',
        paragraphs: [
          'A two-page PDF created from high-resolution phone scans or uncompressed design exports can easily exceed 15MB—blocking email attachments and exceeding 2MB or 5MB portal upload limits. Unoptimized object streams and redundant embedded resources account for most of that extra weight.',
        ],
      },
      {
        heading: 'Choosing the Right Compression Level',
        paragraphs: [
          'Use Recommended Compression for resumes, cover letters, and client proposals where crisp typography and clean charts matter most. Use Extreme Compression when archiving large multi-page receipts or meeting strict government portal limits under 1MB.',
          'If you are converting phone photos into a PDF from scratch, run your photos through Resize Image first before using JPG to PDF—this keeps your final PDF lightweight from the start.',
        ],
      },
    ],
  },
  {
    slug: 'sign-pdf-electronically-on-iphone-android-desktop',
    title: 'How to Sign a PDF Document Electronically on iPhone, Android, or Desktop',
    description:
      'Skip printing and scanning—learn how to draw, type, or upload a transparent ink signature onto any PDF contract in seconds.',
    readTime: '4 min read',
    category: 'Digital Workflows',
    relatedToolId: 'sign-pdf',
    sections: [
      {
        heading: 'Three Ways to Add Your Signature to a PDF',
        paragraphs: [
          'Printing a contract, signing it with a pen, and scanning it back wastes paper and degrades document sharpness. With our Sign PDF tool, you can sign digitally in three ways: draw directly on your touchscreen or trackpad, type your full name in a clean italic signature font, or upload a photo of your real handwritten signature.',
        ],
      },
      {
        heading: 'Automatic White Background Removal for Handwritten Signatures',
        paragraphs: [
          'If you prefer your authentic pen signature, sign on a blank sheet of white paper, snap a well-lit photo, and select the Upload tab in Sign PDF. Our browser canvas automatically removes white paper pixels so only your clean ink signature is stamped onto the PDF page.',
        ],
      },
    ],
  },
  {
    slug: 'jpg-vs-png-vs-pdf-which-format-should-you-use',
    title: 'JPG vs. PNG vs. PDF: Which File Format Should You Use for Documents & Photos?',
    description:
      'A practical comparison of JPG, PNG, and PDF formats to help you pick the right file type for forms, printing, websites, and sharing.',
    readTime: '5 min read',
    category: 'File Formats',
    relatedToolId: 'jpg-to-pdf',
    sections: [
      {
        heading: 'When to Choose JPG (JPEG)',
        paragraphs: [
          'JPG is ideal for photographs, passport headshots, and colorful camera images where small file size is essential. Because JPG uses adjustable lossy compression, it easily shrinks multi-megabyte photos down to 20KB–100KB for fast web loading and online forms.',
        ],
      },
      {
        heading: 'When to Choose PNG',
        paragraphs: [
          'PNG uses lossless compression and supports transparent backgrounds. Choose PNG for screenshots, logos, diagrams with sharp text edges, or signature cutouts where you do not want compression artifacts.',
        ],
      },
      {
        heading: 'When to Choose PDF',
        paragraphs: [
          'PDF is the universal standard for multi-page documents, resumes, invoices, and official submissions. Converting your JPG or PNG scans into a PDF using JPG to PDF ensures every page stays in exact order and prints at consistent dimensions on every device.',
        ],
      },
    ],
  },
]

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug)
}
