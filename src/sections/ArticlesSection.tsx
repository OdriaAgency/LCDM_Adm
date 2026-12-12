import { ARTICLES } from '../data/articles'
import { ArticleCard } from '../components/ui/ArticleCard'
import { Button } from '../components/ui/Button'
import { Reveal, RevealTitle, SectionLabel } from '../components/ui/Reveal'

export function ArticlesSection() {
  const [first, ...rest] = ARTICLES
  return (
    <section id="artigos" aria-labelledby="artigos-titulo" className="on-light relative bg-ivory py-28 text-ink md:py-40">
      <div className="container-luxe">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <SectionLabel index="06" tone="light">Conteúdo Jurídico</SectionLabel>
            <RevealTitle
              id="artigos-titulo"
              text="Informação clara sobre | os seus *direitos.*"
              emClassName="italic text-gold-deep"
              className="mt-8 text-[2.4rem] leading-[1.04] text-ink sm:text-5xl lg:text-[3.6rem]"
            />
          </div>
          <Reveal delay={0.1}>
            <Button to="/artigos" variant="outline" tone="light">Ver todos os artigos</Button>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <ArticleCard article={first} variant="feature" />
          </Reveal>
          <div className="flex flex-col gap-12 lg:col-span-5 lg:border-l lg:border-ink/10 lg:pl-12">
            {rest.map((a, i) => (
              <Reveal key={a.slug} delay={0.1 + i * 0.1} className={i > 0 ? 'border-t border-ink/10 pt-12' : ''}>
                <ArticleCard article={a} variant="compact" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
