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
    title: `${tool.name} Online Free — 100% Private Browser Tool | PDF&PhotoForge`,
    description: `${tool.description} Runs locally in your web browser with zero file uploads, no sign-ups, and no daily limits.`,
    alternates: {
      canonical: `https://pdfandphotoforge.com{tool.id}/`,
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

  return <ToolPageClient slug={tool.id} />
}
