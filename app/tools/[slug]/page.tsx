import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TOOLS, getTool } from '@/lib/tools'
import { ToolPageClient } from './tool-page-client'

export function generateStaticParams() {
  return TOOLS.map((tool) => ({
    slug: tool.id,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const tool = getTool(slug)

  if (!tool) {
    return { title: 'Tool Not Found - PDF&PhotoForge' }
  }

  return {
    title: `${tool.name} Free Online — No Upload, 100% Private | PDF&PhotoForge`,
    description: `${tool.description} Convert and edit files directly in your browser with zero server uploads, no watermarks, no file size limits, and no sign-up.`,
    keywords: [
      tool.name.toLowerCase(),
      `${tool.name.toLowerCase()} online free`,
      `${tool.name.toLowerCase()} without uploading`,
      `private ${tool.name.toLowerCase()}`,
      'no watermark',
      'browser pdf tool',
    ],
    alternates: {
      canonical: `/tools/${tool.id}/`,
    },
    openGraph: {
      title: `${tool.name} Free Online — 100% Private Browser Tool`,
      description: tool.description,
      url: `https://pdfandphotoforge.com{tool.id}/`,
      siteName: 'PDF&PhotoForge',
      type: 'website',
    },
  }
}

export default async function ToolSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const tool = getTool(slug)

  if (!tool) {
    notFound()
  }

  const faqs = [
    {
      question: `Is ${tool.name} completely free with no watermarks?`,
      answer: `Yes. ${tool.name} on PDF&PhotoForge is 100% free, unlimited, and never adds watermarks or requires an account.`,
    },
    {
      question: `Are my files uploaded to a server when using ${tool.name}?`,
      answer: `No. All processing happens locally inside your web browser using client-side JavaScript. Your files never leave your device.`,
    },
    {
      question: `Does ${tool.name} work on mobile phones and offline?`,
      answer: `Yes. It works on Android, iPhone, Windows, and Mac browsers—and once loaded, it processes files locally without needing fast internet.`,
    },
  ]

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: tool.name,
      description: tool.description,
      url: `https://pdfandphotoforge.com{tool.id}/`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageClient slug={tool.id} />

      {/* SEO Content & FAQ Section below the tool */}
      <section className="mx-auto max-w-3xl px-6 pb-16 pt-8 text-muted-foreground">
        <h2 className="text-2xl font-bold text-foreground">
          How to Use {tool.name} Online Without Uploading Files
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6">
          <li>Select or drag and drop your files into the {tool.name} box above.</li>
          <li>Adjust your preferred output settings right inside your browser.</li>
          <li>Click process and download your finished file instantly—zero server upload required.</li>
        </ol>

        <h2 className="mt-10 text-2xl font-bold text-foreground">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-border/60 bg-card/60 p-5"
            >
              <h3 className="font-semibold text-foreground">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
