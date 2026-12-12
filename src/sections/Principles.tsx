import { PRINCIPLES } from '../data/principles'
import { Reveal, RevealTitle, SectionLabel } from '../components/ui/Reveal'

const ROMAN = ['I', 'II', 'III', 'IV']

export function Principles() {
  return (
    <section aria-labelledby="principios-titulo" className="on-light relative overflow-hidden bg-ivory py-28 text-ink md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute -left-10 top-16 select-none font-display text-[22rem] italic leading-none text-ink/[0.03]">
        Ética
      </div>
      <div className="container-luxe relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <SectionLabel index="03" tone="light">Princípios</SectionLabel>
            <RevealTitle
              id="principios-titulo"
              text="Valores que orientam cada *atendimento.*"
              emClassName="italic text-gold-deep"
              className="mt-8 text-[2.4rem] leading-[1.04] text-ink sm:text-5xl lg:text-[3.6rem]"
            />
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-md text-[1.02rem] leading-relaxed text-mute-dark">
                A advocacia exercida com seriedade começa por compromissos claros com quem confia ao escritório as suas questões jurídicas.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6">
          {PRINCIPLES.map((p, i) => {
            const Icon = p.icon
            return (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="group border-t border-ink/15 last:border-b">
                <div className="grid grid-cols-[3.5rem_1fr] gap-6 py-10 sm:grid-cols-[4.5rem_1fr_auto] md:gap-10 md:py-12">
                  <span className="font-display text-3xl italic text-gold-deep md:text-4xl" aria-hidden="true">{ROMAN[i]}</span>
                  <div>
                    <h3 className="text-[1.9rem] leading-tight text-ink md:text-[2.3rem]">{p.title}</h3>
                    <p className="mt-4 max-w-lg text-[0.98rem] leading-relaxed text-mute-dark">{p.text}</p>
                  </div>
                  <span className="hidden h-14 w-14 items-center justify-center rounded-full border border-gold-dark/40 text-gold-deep transition-all duration-700 ease-[var(--ease-luxe)] group-hover:rotate-[360deg] group-hover:border-gold-deep sm:flex">
                    <Icon size={22} strokeWidth={1.1} aria-hidden="true" />
                  </span>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
