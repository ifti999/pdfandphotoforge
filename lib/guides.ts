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
    readTime: '5 min read',
    category: 'Image Optimization',
    relatedToolId: 'compress-image-20kb-50kb',
    sections: [
      {
        heading: 'Why Online Portals Reject Photo & Signature Uploads',
        paragraphs: [
          'Government recruitment boards, university admission portals, and passport application forms enforce strict file-size caps—typically requiring passport-size photographs between 20KB and 50KB and handwritten signatures between 10KB and 20KB. Modern smartphone cameras capture images between 3MB and 8MB, which immediately triggers upload errors.',
          'Simply cropping a photo does not always reduce its file size enough because uncompressed pixel data, high DPI settings, and embedded camera metadata keep the file heavy.',
        ],
      },
      {
        heading: 'How to Hit the Exact 20KB–50KB Range Without Blurry Text',
        paragraphs: [
          'First, resize the image to sensible pixel dimensions (for example, 200×230 pixels for a passport photo or 140×60 pixels for a signature) using our Resize Image tool. Reducing excess megapixels allows JPEG compression to preserve sharp facial features and dark ink strokes rather than smearing pixels.',
          'Next, open our Compress Image 20KB–50KB tool, load your image, and select your target file size. Our browser-based binary search algorithm tests multiple JPEG quality levels locally until your file lands neatly inside the target kilobyte window.',
        ],
      },
      {
        heading: 'Checklist Before Submitting Your Application Form',
        paragraphs: [
          'Always sign on plain white unruled paper using a dark black or blue ballpoint pen in bright, even lighting—avoid shadows across the paper. After downloading your compressed file, check its file properties to confirm the extension is .JPG or .JPEG and that its exact size sits comfortably between the portal’s minimum and maximum KB thresholds.',
        ],
      },
    ],
  },
  {
    slug: 'resize-images-to-exact-pixel-dimensions-online',
    title: 'How to Resize JPG & PNG Images to Exact Pixel Dimensions Without Distortion',
    description:
      'Learn how aspect ratio, pixel width, and height work so you can resize profile photos, portal uploads, and website banners cleanly in your browser.',
    readTime: '4 min read',
    category: 'Image Optimization',
    relatedToolId: 'resize-image',
    sections: [
      {
        heading: 'Understanding Pixel Dimensions vs. File Size',
        paragraphs: [
          'Many online forms specify exact pixel dimensions—such as 200×230 pixels for an ID card headshot or 1200×630 pixels for a web banner—in addition to file size limits. Resizing changes the total number of horizontal and vertical pixels in your image, which also naturally lowers file weight.',
        ],
      },
      {
        heading: 'Preventing Stretched or Squished Faces With Aspect Ratio Lock',
        paragraphs: [
          'When you enter a new width in our Resize Image tool with the aspect-ratio lock enabled, the height updates proportionally so people and objects never look stretched. If a portal demands strict non-proportional dimensions, crop the photo to a matching frame first before entering exact width and height values.',
        ],
      },
    ],
  },
  {
    slug: 'merge-pdfs-safely-without-uploading-sensitive-files',
    title: 'How to Merge Multiple PDF Files Safely Without Uploading Private Documents',
    description:
      'Learn why client-side PDF merging protects bank statements, contracts, and tax records compared to traditional cloud PDF websites.',
    readTime: '5 min read',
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
          'Zero bytes are transmitted over the internet during the merge process—meaning your confidential documents stay on your computer or phone and process instantaneously even on slow mobile connections.',
        ],
      },
      {
        heading: 'Tips for Organizing Multi-Document Packets',
        paragraphs: [
          'Before merging, rotate sideways scans upright using Rotate PDF, and remove blank separator sheets with Organize PDF. Afterward, run Page Numbers to stamp clean "Page X of Y" numbering across the entire combined packet.',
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
          'A two-page PDF created from high-resolution phone scans or uncompressed design exports can easily exceed 15MB—blocking email attachments and exceeding 2MB or 5MB portal upload limits. Unoptimized object streams and raw uncompressed bitmap images account for most of that extra file weight.',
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
    slug: 'split-organize-rotate-and-crop-pdf-pages',
    title: 'How to Split, Reorder, Rotate & Crop PDF Pages Without Desktop Software',
    description:
      'Master everyday PDF page cleanup: extract specific pages, remove blank sheets, fix sideways scans, and trim white margins directly in your browser.',
    readTime: '5 min read',
    category: 'PDF Management',
    relatedToolId: 'split-pdf',
    sections: [
      {
        heading: 'Extracting Specific Pages vs. Reordering a Document',
        paragraphs: [
          'Use Split PDF when you need to separate a multi-page report into individual single-page files, divide a file into two equal halves, or group odd and even pages after double-sided scanning. When you need to rearrange page sequence or remove unwanted blank pages, use Organize PDF.',
        ],
      },
      {
        heading: 'Fixing Sideways Scans and Wide White Margins',
        paragraphs: [
          'If a scanner saved pages sideways or upside down, Rotate PDF permanently updates the orientation across all pages in one click. To remove excess white borders around receipts or slides before printing, apply light, medium, or tight margin trimming with Crop PDF.',
        ],
      },
    ],
  },
  {
    slug: 'sign-edit-and-fill-pdf-forms-electronically',
    title: 'How to Sign, Annotate & Flatten PDF Forms Electronically on Any Device',
    description:
      'Skip printing and scanning—learn how to add text notes, whiteout outdated labels, apply a transparent signature, and flatten fillable PDF forms.',
    readTime: '5 min read',
    category: 'Digital Workflows',
    relatedToolId: 'sign-pdf',
    sections: [
      {
        heading: 'Adding Notes, Highlights & Whiteout Before Signing',
        paragraphs: [
          'Before signing an application or agreement, use Edit PDF to add text overlays, highlight key sections, or apply clean whiteout over outdated headers. If your document contains interactive form fields, use PDF Forms to flatten completed fields so recipients cannot accidentally alter your entries.',
        ],
      },
      {
        heading: 'Signing With Draw, Type, or Handwritten Photo Upload',
        paragraphs: [
          'In Sign PDF, you can draw directly on your phone screen or trackpad, type your name in signature script, or upload a photo of your real ink signature on white paper—our browser canvas automatically removes the white background so only crisp ink appears on the page.',
        ],
      },
    ],
  },
  {
    slug: 'jpg-vs-png-vs-pdf-convert-images-and-pdf-pages',
    title: 'JPG vs. PNG vs. PDF: Convert Photos to PDF & Extract High-Res JPG Pages',
    description:
'Learn when to use JPG, PNG, or PDF—and how to bundle photos into a clean PDF or export PDF pages as 300 DPI images.',
readTime: '5 min read',
category: 'File Formats',
relatedToolId: 'jpg-to-pdf',
sections: [
{
heading: 'Choosing the Right Format for Forms, Web & Print',
paragraphs: [
'Choose JPG for photographs and passport headshots where small kilobyte size matters. Choose PNG for screenshots, logos, and transparent graphics where sharp edges must stay lossless. Choose PDF whenever submitting multi-page packets, resumes, or official records.',
],
},
{
heading: 'Converting Between Images and PDFs Losslessly',
paragraphs: [
'Use JPG to PDF to combine multiple photos or screenshots into a single ordered PDF document. When you need to share a single flyer or brochure page on social media or messaging apps, use PDF to JPG at 300 DPI for print clarity or 150 DPI for fast mobile sharing.',
],
},
],
},
{
slug: 'convert-word-excel-and-powerpoint-to-and-from-pdf',
title: 'How to Convert Word, Excel & PowerPoint Files to & from PDF in Your Browser',
description:
'Turn DOCX resumes, XLSX spreadsheets, and CSV exports into universal PDFs—or convert PDF handouts into PowerPoint PPTX slides locally.',
readTime: '5 min read',
category: 'Office Conversions',
relatedToolId: 'word-to-pdf',
sections: [
{
heading: 'Why Converting Word & Excel Files to PDF Prevents Formatting Shifts',
paragraphs: [
'Opening a .docx resume or .xlsx price table on a different phone or computer often shifts fonts, margins, and column breaks. Converting with Word to PDF or Excel to PDF (using Landscape mode for wide tables) locks your layout into a consistent, print-ready document.',
],
},
{
heading: 'Turning PDF Handouts Back Into Presentation Slides',
paragraphs: [
'When you need to present a PDF report in a meeting or classroom, PDF to PowerPoint converts every PDF page into a crisp widescreen .pptx slide compatible with PowerPoint, Google Slides, and Apple Keynote.',
],
},
],
},
{
slug: 'turn-phone-camera-photos-into-clean-scanned-pdf',
title: 'How to Turn Phone Photos of Paper Documents into a Clean, Crisp Scanned PDF',
description:
'Fix dim lighting, grey paper backgrounds, and crooked angles when converting smartphone photos of receipts, notes, and certificates into PDFs.',
readTime: '5 min read',
category: 'Mobile Workflows',
relatedToolId: 'scan-pdf',
sections: [
{
heading: 'Why Raw Phone Photos Look Poor When Printed as PDFs',
paragraphs: [
'Taking a quick photo of a paper certificate or invoice under indoor room lighting usually leaves the paper looking yellow or grey, with uneven shadows that waste printer ink and make small text hard to read.',
],
},
{
heading: 'Enhancing Contrast & Cropping Edges Before Exporting',
paragraphs: [
'With our Scan PDF tool, you can import photos directly from your phone gallery, apply Crisp Document (B&W) or Enhanced Color contrast filters to brighten the paper background while sharpening dark text, and combine multiple pages into a clean PDF.',
],
},
],
},
{
slug: 'protect-and-watermark-confidential-pdfs-before-sharing',
title: 'How to Password-Protect & Watermark Confidential PDFs Before Sending',
description:
'Add diagonal ownership watermarks and AES-256 encryption passwords to sensitive drafts, IDs, and client proposals directly inside your browser.',
readTime: '5 min read',
category: 'Document Security',
relatedToolId: 'protect-pdf',
sections: [
{
heading: 'When to Use a Watermark vs. Password Encryption',
paragraphs: [
'When sharing copies of identity cards for KYC verification or rental applications, stamping a diagonal watermark like "FOR VERIFICATION ONLY" using Watermark PDF discourages unauthorized reuse. When emailing financial statements or legal contracts, use Protect PDF with AES-256 encryption so only authorized recipients can open the file.',
],
},
{
heading: 'Safe Password Sharing Best Practices',
paragraphs: [
'Never include the PDF password in the same email as the encrypted attachment. Send the protected PDF over email and share the decryption password separately via SMS, WhatsApp, or a phone call.',
],
},
],
},
{
slug: 'add-page-numbers-and-compare-pdf-revisions',
title: 'How to Add Custom Page Numbers & Compare Two PDF Versions Side by Side',
description:
'Keep multi-page legal packets organized with automatic page numbering and quickly spot text changes between revised contract drafts.',
readTime: '4 min read',
category: 'Document Review',
relatedToolId: 'compare-pdf',
sections: [
{
heading: 'Spotting Edits Between Two Contract or Report Drafts',
paragraphs: [
'When a client or colleague sends back a revised PDF, manually reading every line to spot subtle wording changes is error-prone. Compare PDF analyzes two PDF files side by side in your browser and generates a clear comparison report highlighting differences.',
],
},
{
heading: 'Numbering Multi-Page Submissions Professionally',
paragraphs: [
'Before submitting court filings, thesis chapters, or merged certificate packets, run Page Numbers to add clean header or footer numbering across every page automatically.',
],
},
],
},
{
slug: 'summarize-and-translate-long-pdfs-with-your-own-api-key',
title: 'How to Summarize & Translate Long PDFs Privately Using Your Own Gemini API Key',
description:
'Extract executive bullet points or translate multi-page PDF documents into English, Hindi, Spanish, or French without middleman servers.',
readTime: '4 min read',
category: 'AI Productivity',
relatedToolId: 'ai-summarizer',
sections: [
{
heading: 'How Bring-Your-Own-Key (BYOK) AI Processing Works',
paragraphs: [
'Unlike subscription PDF websites that store your documents on their servers, AI Summarizer and Translate PDF extract text locally in your browser and connect directly to Google’s Gemini API using your own personal API key—giving you full transparency and zero middleman storage.',
],
},
{
heading: 'Getting Quick Summaries or Multi-Language Translations',
paragraphs: [
'Use AI Summarizer to distill lengthy research papers and reports into Key Bullet Points, a Short Paragraph, or a Detailed Outline. Use Translate PDF when you need fast translations into English, Hindi, Spanish, or French.',
],
},
],
},
]
export function getGuide(slug: string) {
return GUIDES.find((g) => g.slug === slug)
}
