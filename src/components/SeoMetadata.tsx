import { useEffect, useMemo } from 'react'
import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'

type MetaAttribute = 'name' | 'property'

function setMetaTag(attribute: MetaAttribute, key: string, value: string | null) {
  const selector = `meta[${attribute}="${key}"]`
  let element = document.head.querySelector<HTMLMetaElement>(selector)

  if (!value) {
    element?.remove()
    return
  }

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.content = value
}

function normalizeHttpsUrl(
  value: string | null,
  field: string,
  stripQueryAndHash = false,
): string | null {
  if (!value) return null

  try {
    const url = new URL(value)
    if (url.protocol !== 'https:') {
      console.error(`Ignoring ${field}: expected an absolute HTTPS URL.`)
      return null
    }
    if (stripQueryAndHash) {
      url.hash = ''
      url.search = ''
    }
    return url.href
  } catch (error) {
    console.error(`Ignoring ${field}: expected an absolute HTTPS URL.`, error)
    return null
  }
}

export function SeoMetadata() {
  const content = contentJson as ContentData
  const { profile, services, seo } = content
  const canonicalUrl = useMemo(
    () => normalizeHttpsUrl(seo.canonicalUrl, 'seo.canonicalUrl', true),
    [seo.canonicalUrl],
  )
  const ogImage = useMemo(
    () => normalizeHttpsUrl(seo.ogImage, 'seo.ogImage'),
    [seo.ogImage],
  )
  const knowsAbout = useMemo(
    () => [...new Set([...profile.software, ...services.map((service) => service.title)])],
    [profile.software, services],
  )

  useEffect(() => {
    document.title = seo.title
    setMetaTag('name', 'description', seo.description)
    setMetaTag('property', 'og:type', 'website')
    setMetaTag('property', 'og:title', seo.title)
    setMetaTag('property', 'og:description', seo.description)
    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:image', ogImage)
    setMetaTag('name', 'twitter:card', ogImage ? 'summary_large_image' : 'summary')
    setMetaTag('name', 'twitter:title', seo.title)
    setMetaTag('name', 'twitter:description', seo.description)
    setMetaTag('name', 'twitter:image', ogImage)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonicalUrl) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.append(canonical)
      }
      canonical.href = canonicalUrl
    } else {
      canonical?.remove()
    }

    let schema = document.head.querySelector<HTMLScriptElement>('#druximo-json-ld')
    if (!schema) {
      schema = document.createElement('script')
      schema.id = 'druximo-json-ld'
      schema.type = 'application/ld+json'
      document.head.append(schema)
    }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.title,
      description: seo.description,
      email: profile.email,
      knowsAbout,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    })
  }, [
    canonicalUrl,
    knowsAbout,
    ogImage,
    profile.email,
    profile.name,
    profile.title,
    seo.description,
    seo.title,
  ])

  return null
}
