import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { SITE } from '../data/site'

type SeoProps = {
  title?: string
  description: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: Record<string, unknown>
}

const DEFAULT_TITLE = 'Faria & Mariotti Advogados — Advocacia desde 2013 | Região dos Lagos, RJ'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Atualiza title, description, canonical, Open Graph, Twitter e JSON-LD por rota. */
export function Seo({ title, description, image = '/og-image.jpg', type = 'website', noindex, jsonLd }: SeoProps) {
  const { pathname } = useLocation()
  const ld = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE.name}` : DEFAULT_TITLE
    const url = `${SITE.url}${pathname === '/' ? '/' : pathname}`
    const img = image.startsWith('http') ? image : `${SITE.url}${image}`

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', SITE.demoMode || noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:image', img)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', img)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    const id = 'ld-page'
    document.getElementById(id)?.remove()
    if (ld) {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.id = id
      s.textContent = ld
      document.head.appendChild(s)
    }
  }, [title, description, image, type, noindex, ld, pathname])

  return null
}
