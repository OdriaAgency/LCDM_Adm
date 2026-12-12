import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowLeft, Info } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { PageTransition } from '../components/layout/PageTransition'
import { Seo } from '../components/Seo'
import { ArticleCard } from '../components/ui/ArticleCard'
import { CtaBand } from '../components/ui/CtaBand'
import { Picture } from '../components/ui/Picture'
import { Reveal, RevealTitle } from '../components/ui/Reveal'
import { getArea } from '../data/areas'
import { ARTICLES, formatDate, getArticle, type Block } from '../data/articles'
import { IMAGES } from '../data/images'
import { SITE } from '../data/site'
import { scrollToId } from '../lib/scroll'
import NotFound from './NotFound'

/** Renderiza **negrito** simples de forma segura (sem HTML bruto). */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((p, i) => (p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : <span key={i}>{p}</span>))}
    </>
  )
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'p':
      return <p><Rich text={b.text} /></p>
    case 'h2':
      return <h2 id={b.id} className="scroll-mt-32">{b.text}</h2>
    case 'ul':
      return <ul>{b.items.map((it) => <li key={it.slice(0, 30)}><Rich text={it} /></li>)}</ul>
    case 'callout':
      return (
        <aside className="!mt-14 flex gap-4 border border-gold-dark/30 bg-ivory-200 p-6 text-[0.92rem] leading-relaxed text-mute-dark">
          <Info size={18} strokeWidth={1.4} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
          <span>{b.text}</span>
        </aside>
      )
  }
}

function ReadingProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold-dark via-gold to-gold-light"
    />
  )
}

export default function ArticlePage() {
  const { slug } = useParams()
  const article = getArticle(slug)
  const ld = useMemo(
    () =>
      article && {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        articleSection: article.category,
        inLanguage: 'pt-BR',
        image: `${SITE.url}${IMAGES[article.image].base}-1400.webp`,
        mainEntityOfPage: `${SITE.url}/artigos/${article.slug}`,
        author: { '@type': 'Organization', name: SITE.name },
        publisher: { '@id': `${SITE.url}/#organizacao` },
      },
    [article],
  )
  if (!article || !ld) return <NotFound />

  const area = getArea(article.areaSlug)
  const others = ARTICLES.filter((a) => a.slug !== article.slug)
  const headings = article.body.filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2')

  return (
    <PageTransition>
      <ReadingProgress />
      <Seo title={article.title} description={article.excerpt} image={`${IMAGES[article.image].base}-1400.webp`} type="article" jsonLd={ld} />
      <main id="conteudo" tabIndex={-1} className="on-light bg-ivory text-ink">
        <header className="bg-ink pb-16 pt-40 text-ivory md:pb-24 md:pt-48">
          <div className="container-luxe">
            <Link to="/artigos" className="group inline-flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-mute hover:text-gold">
              <ArrowLeft size={14} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-x-1" /> Todos os artigos
            </Link>
            <p className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.66rem] uppercase tracking-[0.24em] text-mute">
              {area ? (
                <Link to={`/areas-de-atuacao/${area.slug}`} className="font-semibold text-gold hover:text-gold-light">{article.category}</Link>
              ) : (
                <span className="font-semibold text-gold">{article.category}</span>
              )}
              <span aria-hidden="true">·</span>
              <span>Publicado em <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time></span>
              <span aria-hidden="true">·</span>
              <span>{article.readingMinutes} min de leitura</span>
            </p>
            <RevealTitle as="h1" animateOnMount delay={0.4} text={article.title} className="mt-8 max-w-5xl text-[2.6rem] leading-[1.03] sm:text-6xl lg:text-[4.8rem]" />
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ivory/70">{article.excerpt}</p>
          </div>
        </header>

        <div className="relative">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-ink" />
          <div className="container-luxe relative">
            <Picture image={article.image} priority sizes="(min-width: 1440px) 1312px, 100vw" className="aspect-[16/8] w-full" />
          </div>
        </div>

        <div className="container-luxe grid gap-16 py-20 md:py-28 lg:grid-cols-12">
          <aside className="order-2 lg:order-1 lg:col-span-3">
            <div className="space-y-10 lg:sticky lg:top-32">
              {headings.length > 0 && (
                <nav aria-label="Sumário do artigo">
                  <p className="eyebrow mb-5 text-gold-deep">Sumário</p>
                  <ol className="space-y-3 border-l border-ink/10">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          onClick={(e) => {
                            e.preventDefault()
                            scrollToId(h.id)
                          }}
                          className="-ml-px block border-l border-transparent pl-5 text-sm text-mute-dark transition-colors hover:border-gold-deep hover:text-ink"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <div className="border-t border-ink/10 pt-8">
                <p className="eyebrow text-gold-deep">{SITE.name}</p>
                <p className="mt-3 text-sm leading-relaxed text-mute-dark">Direito Previdenciário, Trabalhista e do Consumidor, desde {SITE.foundedYear}.</p>
              </div>
            </div>
          </aside>

          <article className="order-1 lg:order-2 lg:col-span-7 lg:col-start-5">
            {article.draft && (
              <p className="mb-12 border-l-2 border-gold-dark bg-ivory-200 px-5 py-4 text-sm leading-relaxed text-mute-dark">
                <strong className="text-ink">Conteúdo demonstrativo</strong> — sujeito à revisão jurídica do escritório antes da publicação.
              </p>
            )}
            <Reveal className="prose-luxe" amount={0.05}>
              {article.body.map((b, i) => (
                <BlockView key={i} b={b} />
              ))}
            </Reveal>
          </article>
        </div>

        <section aria-labelledby="mais-artigos" className="border-t border-ink/10 py-20 md:py-28">
          <div className="container-luxe">
            <h2 id="mais-artigos" className="text-4xl text-ink md:text-5xl">Continue a <em className="text-gold-deep">leitura</em></h2>
            <ul className="mt-14 grid gap-12 md:grid-cols-2">
              {others.map((a) => (
                <li key={a.slug}><ArticleCard article={a} variant="compact" /></li>
              ))}
            </ul>
          </div>
        </section>
        <div className="text-ivory">
          <CtaBand />
        </div>
      </main>
    </PageTransition>
  )
}
