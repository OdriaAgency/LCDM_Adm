import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { PageTransition } from '../components/layout/PageTransition'
import { Seo } from '../components/Seo'
import { ArticleCard } from '../components/ui/ArticleCard'
import { CtaBand } from '../components/ui/CtaBand'
import { PageHero } from '../components/ui/PageHero'
import { Reveal, RevealTitle, SectionLabel } from '../components/ui/Reveal'
import { AREAS, getArea } from '../data/areas'
import { getArticle } from '../data/articles'
import { IMAGES } from '../data/images'
import { SITE } from '../data/site'
import { scrollToId } from '../lib/scroll'
import NotFound from './NotFound'

export default function AreaPage() {
  const { slug } = useParams()
  const area = getArea(slug)
  if (!area) return <NotFound />

  const Icon = area.icon
  const idx = AREAS.findIndex((a) => a.slug === area.slug)
  const prev = AREAS[(idx - 1 + AREAS.length) % AREAS.length]
  const next = AREAS[(idx + 1) % AREAS.length]
  const article = getArticle(area.articleSlug)

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: area.title,
    description: area.lead,
    url: `${SITE.url}/areas-de-atuacao/${area.slug}`,
    about: { '@type': 'Thing', name: area.title },
    isPartOf: { '@id': `${SITE.url}/#organizacao` },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Áreas de Atuação', item: `${SITE.url}/#areas` },
        { '@type': 'ListItem', position: 3, name: area.title, item: `${SITE.url}/areas-de-atuacao/${area.slug}` },
      ],
    },
  }

  const toc = [
    { id: 'sobre', label: 'Sobre a área' },
    { id: 'temas', label: 'Temas frequentes' },
    { id: 'documentos', label: 'Documentos úteis' },
  ]

  return (
    <PageTransition>
      <Seo title={area.title} description={area.lead} image={`${IMAGES[area.image].base}-1400.webp`} jsonLd={ld} />
      <main id="conteudo" tabIndex={-1}>
        <PageHero
          eyebrow={`Área de atuação · ${area.number}`}
          title={area.title}
          lead={area.lead}
          image={area.image}
          crumbs={[{ label: 'Início', to: '/' }, { label: 'Áreas de Atuação', to: '/#areas' }, { label: area.title }]}
        />

        <div className="bg-ink py-24 md:py-32">
          <div className="container-luxe grid gap-16 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <span className="flex h-16 w-16 items-center justify-center border border-gold/30 text-gold">
                  <Icon size={26} strokeWidth={1} aria-hidden="true" />
                </span>
                <nav aria-label="Nesta página" className="mt-10">
                  <p className="eyebrow mb-5 text-mute">Nesta página</p>
                  <ol className="space-y-3 border-l border-ivory/10">
                    {toc.map((t, i) => (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          onClick={(e) => {
                            e.preventDefault()
                            scrollToId(t.id)
                          }}
                          className="-ml-px flex gap-3 border-l border-transparent pl-5 text-sm text-ivory/65 transition-colors hover:border-gold hover:text-ivory"
                        >
                          <span className="font-display italic text-gold">0{i + 1}</span> {t.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <section id="sobre" aria-labelledby="sobre-titulo" className="scroll-mt-32">
                <SectionLabel>Sobre a área</SectionLabel>
                <RevealTitle id="sobre-titulo" text={`Compreender para *decidir* com segurança.`} className="mt-6 text-[2.2rem] leading-[1.06] text-ivory md:text-5xl" />
                <Reveal delay={0.1} className="mt-10 space-y-6 text-[1.05rem] leading-[1.85] text-ivory/72">
                  {area.intro.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </Reveal>
              </section>

              <section id="temas" aria-labelledby="temas-titulo" className="mt-24 scroll-mt-32">
                <SectionLabel>Temas frequentes</SectionLabel>
                <h2 id="temas-titulo" className="sr-only">Temas frequentes</h2>
                <ul className="mt-10 grid gap-px bg-ivory/10 sm:grid-cols-2">
                  {area.topics.map((t, i) => (
                    <Reveal as="li" key={t.title} delay={(i % 2) * 0.08} className="group bg-ink p-8 transition-colors duration-500 hover:bg-ink-900">
                      <span className="font-display text-sm italic text-gold">0{i + 1}</span>
                      <h3 className="mt-4 text-[1.6rem] leading-tight text-ivory">{t.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ivory/65">{t.text}</p>
                    </Reveal>
                  ))}
                </ul>
              </section>

              <section id="documentos" aria-labelledby="docs-titulo" className="mt-24 scroll-mt-32">
                <SectionLabel>Documentos úteis</SectionLabel>
                <RevealTitle id="docs-titulo" text="Documentos que costumam *auxiliar* na análise." className="mt-6 text-[2rem] leading-[1.08] text-ivory md:text-[2.8rem]" />
                <ul className="mt-10 border-t border-ivory/10">
                  {area.documents.map((d) => (
                    <Reveal as="li" key={d} y={12} className="flex items-baseline gap-5 border-b border-ivory/10 py-5 text-[1rem] text-ivory/80">
                      <span aria-hidden="true" className="h-px w-6 shrink-0 translate-y-[-0.3em] bg-gold" />
                      {d}
                    </Reveal>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-mute">A documentação necessária pode variar conforme cada situação.</p>
              </section>

              <Reveal className="mt-20 flex gap-5 border border-gold/20 bg-ink-900 p-7 md:p-9">
                <Info size={20} strokeWidth={1.3} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-ivory/70">
                  Este conteúdo tem caráter exclusivamente informativo e não substitui a análise individualizada de cada situação por um
                  profissional habilitado. Não há promessa ou garantia de resultado.
                </p>
              </Reveal>

              {article && (
                <div className="mt-24">
                  <SectionLabel>Leitura relacionada</SectionLabel>
                  <div className="mt-10">
                    <ArticleCard article={article} variant="compact" tone="dark" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <nav aria-label="Outras áreas de atuação" className="border-t border-ivory/10 bg-ink">
          <div className="container-luxe grid md:grid-cols-2">
            {[
              { a: prev, dir: 'Anterior', Arrow: ArrowLeft },
              { a: next, dir: 'Próxima', Arrow: ArrowRight },
            ].map(({ a, dir, Arrow }, i) => (
              <Link
                key={dir}
                to={`/areas-de-atuacao/${a.slug}`}
                className={`group flex flex-col gap-3 py-12 md:py-16 ${i === 1 ? 'border-t border-ivory/10 md:items-end md:border-l md:border-t-0 md:pl-12 md:text-right' : 'md:pr-12'}`}
              >
                <span className="eyebrow flex items-center gap-3 text-mute">
                  {i === 0 && <Arrow size={14} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-x-1" />}
                  Área {dir.toLowerCase()}
                  {i === 1 && <Arrow size={14} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />}
                </span>
                <span className="font-display text-3xl text-ivory transition-colors group-hover:text-gold-light md:text-4xl">{a.title}</span>
              </Link>
            ))}
          </div>
        </nav>

        <CtaBand />
      </main>
    </PageTransition>
  )
}
