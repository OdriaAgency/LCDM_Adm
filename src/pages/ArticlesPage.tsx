import { motion } from 'framer-motion'
import { useState } from 'react'
import { PageTransition } from '../components/layout/PageTransition'
import { Seo } from '../components/Seo'
import { ArticleCard } from '../components/ui/ArticleCard'
import { CtaBand } from '../components/ui/CtaBand'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { ARTICLES, type Article } from '../data/articles'
import { SITE } from '../data/site'

const CATEGORIES: ('Todos' | Article['category'])[] = ['Todos', 'Previdenciário', 'Trabalhista', 'Consumidor']

export default function ArticlesPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('Todos')
  const list = cat === 'Todos' ? ARTICLES : ARTICLES.filter((a) => a.category === cat)

  return (
    <PageTransition>
      <Seo
        title="Artigos"
        description="Conteúdo jurídico informativo sobre Direito Previdenciário, Direito Trabalhista e Direito do Consumidor."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: `Artigos — ${SITE.name}`,
          url: `${SITE.url}/artigos`,
          publisher: { '@id': `${SITE.url}/#organizacao` },
        }}
      />
      <main id="conteudo" tabIndex={-1}>
        <PageHero
          compact
          eyebrow="Conteúdo jurídico"
          title="Artigos e *informação* jurídica."
          lead="Textos informativos sobre direitos previdenciários, trabalhistas e do consumidor, escritos em linguagem acessível."
          image="libraryWarm"
          crumbs={[{ label: 'Início', to: '/' }, { label: 'Artigos' }]}
        />

        <div className="on-light bg-ivory py-20 text-ink md:py-28">
          <div className="container-luxe">
            {SITE.demoMode && (
              <p className="mb-12 border-l-2 border-gold-dark pl-5 text-sm leading-relaxed text-mute-dark">
                Os artigos a seguir são <strong className="text-ink">conteúdos demonstrativos</strong>, sujeitos à revisão jurídica do escritório antes da publicação.
              </p>
            )}
            <div role="group" aria-label="Filtrar por categoria" className="flex flex-wrap gap-2 border-b border-ink/10 pb-8">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => setCat(c)}
                  className={`relative px-5 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 ${
                    cat === c ? 'text-ivory' : 'text-mute-dark hover:text-ink'
                  }`}
                >
                  {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 -z-0 bg-ink" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />}
                  <span className="relative">{c}</span>
                </button>
              ))}
            </div>

            <ul className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
              {list.map((a, i) => (
                <Reveal as="li" key={a.slug} delay={(i % 3) * 0.08}>
                  <ArticleCard article={a} />
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
        <CtaBand />
      </main>
    </PageTransition>
  )
}
