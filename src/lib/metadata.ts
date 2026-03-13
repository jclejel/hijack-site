import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

type MetadataParams = {
  title?: string
  description?: string
  image?: string
  path?: string
}

export function buildMetadata({
  title,
  description,
  image,
  path = '',
}: MetadataParams = {}): Metadata {
  const resolvedTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.tagline}`
  const resolvedDescription = description ?? siteConfig.description
  const resolvedImage = image ?? siteConfig.ogImage
  const resolvedUrl = `${siteConfig.url}${path}`

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: resolvedUrl,
      siteName: siteConfig.name,
      images: [{ url: resolvedImage, width: 1200, height: 630 }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description: resolvedDescription,
      images: [resolvedImage],
    },
    alternates: {
      canonical: resolvedUrl,
    },
  }
}
