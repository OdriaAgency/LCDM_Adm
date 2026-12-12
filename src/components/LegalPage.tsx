import type { ReactNode } from 'react'
import { PageTransition } from './layout/PageTransition'
import { Seo } from './Seo'
import { PageHero } from './ui/PageHero'
import { SITE } from '../data/site'

export type LegalSection = { title: string; content: ReactNode }

export function LegalPage({ title, description, sections, updated }: { title: string; description: string; sections: LegalSection[]; updated: string }) {
  return (
    <PageTransition>
      <Seo title={title} description={description} />
      <main id="conteudo" tabIndex={-1}>
        <PageHero compact eyebrow="Informações legais" title={title} crumbs={[{ label: 'Início', to: '/' }, { label: title }]} />
        <div className="on-light bg-ivory py-20 text-ink md:py-28">
          <div className="container-luxe grid gap-14 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow text-gold-deep">Última atualização</p>
                <p className="mt-2 text-sm text-mute-dark">{updated}</p>
                {SITE.demoMode && (
                  <p className="mt-8 border-l-2 border-gold-dark pl-4 text-xs leading-relaxed text-mute-dark">
                    Minuta demonstrativa. O texto definitivo deverá ser validado pelo escritório, incluindo a identificação do controlador e o canal do encarregado de dados.
                  </p>
                )}
              </div>
            </aside>
            <div className="prose-luxe lg:col-span-8 lg:col-start-5">
              {sections.map((s, i) => (
                <section key={s.title} aria-labelledby={`sec-${i}`}>
                  <h2 id={`sec-${i}`} className={i === 0 ? '!mt-0' : ''}>
                    <span className="mr-3 font-display text-xl italic text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </h2>
                  <div className="mt-5 space-y-5">{s.content}</div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
    </PageTransition>
  )
}
