import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { AREAS } from '../data/areas'
import { IMAGES, src, srcSet } from '../data/images'
import { Reveal, RevealTitle, SectionLabel } from '../components/ui/Reveal'

export function Areas() {
  return (
    <section id="areas" aria-labelledby="areas-titulo" className="relative bg-ink-900 py-28 md:py-40">
      <div className="container-luxe">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="02">Áreas de Atuação</SectionLabel>
            <RevealTitle
              id="areas-titulo"
              text="Conhecimento jurídico a serviço dos seus *direitos.*"
              className="mt-8 text-[2.4rem] leading-[1.04] text-ivory sm:text-5xl lg:text-[3.9rem]"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-relaxed text-ivory/65">
              Três áreas de atuação, conduzidas com escuta atenta, análise documental cuidadosa e comunicação clara sobre cada situação.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-px bg-ivory/10 md:mt-24 md:grid-cols-3">
          {AREAS.map((area, i) => {
            const Icon = area.icon
            const img = IMAGES[area.image]
            return (
              <Reveal as="li" key={area.slug} delay={i * 0.12} className="bg-ink-900">
                <Link
                  to={`/areas-de-atuacao/${area.slug}`}
                  className="group relative flex aspect-[3/4] min-h-[30rem] flex-col justify-between overflow-hidden p-8 md:aspect-[3/4.4] md:min-h-0 lg:p-10"
                >
                  <img
                    src={src(img, 800)}
                    srcSet={srcSet(img)}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-0 h-full w-full object-cover opacity-30 grayscale transition-all duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.06] group-hover:opacity-50 group-hover:grayscale-[30%] group-focus-visible:opacity-50"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />

                  <div className="relative flex items-start justify-between">
                    <span className="font-display text-3xl italic text-gold">{area.number}</span>
                    <span className="flex h-12 w-12 items-center justify-center border border-gold/30 text-gold transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                      <Icon size={20} strokeWidth={1.2} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative">
                    <h3 className="text-[2rem] leading-[1.05] text-ivory lg:text-[2.35rem]">{area.title}</h3>
                    <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70 transition-colors duration-500 group-hover:text-ivory/85">{area.card}</p>
                    <span className="mt-8 inline-flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-gold">
                      Saiba mais
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-x-100" />
                </Link>
              </Reveal>
            )
          })}
        </ul>

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-mute/80">
          As informações apresentadas neste site têm caráter informativo e não constituem promessa ou garantia de resultado. Cada situação exige análise individualizada.
        </p>
      </div>
    </section>
  )
}
