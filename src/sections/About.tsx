import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { SITE } from '../data/site'
import { Button } from '../components/ui/Button'
import { ParallaxPicture } from '../components/ui/Picture'
import { Reveal, RevealTitle, SectionLabel } from '../components/ui/Reveal'

export function About() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yearX = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])
  const years = new Date().getFullYear() - SITE.foundedYear

  return (
    <section id="escritorio" ref={ref} aria-labelledby="escritorio-titulo" className="relative overflow-hidden bg-ink py-28 md:py-40">
      <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Fotografia com moldura deslocada */}
        <div className="relative lg:col-span-5">
          <Reveal y={40} className="relative">
            <span aria-hidden="true" className="absolute -bottom-5 -right-5 left-5 top-5 border border-gold/25 md:-bottom-7 md:-right-7 md:left-7 md:top-7" />
            <ParallaxPicture image="office" sizes="(min-width: 1024px) 40vw, 100vw" className="relative aspect-[4/5] w-full" imgClassName="brightness-[0.85] saturate-[0.85]" />
          </Reveal>
          <p className="mt-10 text-[0.62rem] uppercase tracking-[0.3em] text-mute/70">Imagem ilustrativa</p>
        </div>

        {/* Conteúdo institucional */}
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <SectionLabel index="01">O Escritório</SectionLabel>
          <RevealTitle
            id="escritorio-titulo"
            text="Uma trajetória construída sobre *confiança* e responsabilidade."
            className="mt-8 text-[2.4rem] leading-[1.04] text-ivory sm:text-5xl lg:text-[3.9rem]"
          />
          <Reveal delay={0.15} className="mt-10 space-y-6 text-[1.02rem] leading-[1.85] text-ivory/72">
            <p>
              Desde {SITE.foundedYear}, a Faria &amp; Mariotti Advogados atua na orientação e defesa dos direitos de seus clientes,
              valorizando a ética, o atendimento humanizado e a responsabilidade profissional.
            </p>
            <p>
              Com atuação nas áreas previdenciária, trabalhista e consumerista, o escritório busca oferecer orientação jurídica clara
              e adequada às particularidades de cada situação.
            </p>
          </Reveal>

          {/* Elemento tipográfico 2013 */}
          <div className="relative mt-16 flex items-end gap-6 md:mt-20">
            <motion.span
              aria-hidden="true"
              style={{ x: yearX }}
              className="block select-none font-display text-[7.5rem] font-light leading-[0.78] text-outline-gold sm:text-[10rem] lg:text-[12.5rem]"
            >
              {SITE.foundedYear}
            </motion.span>
            <Reveal delay={0.2} className="pb-3">
              <p className="eyebrow text-gold">Fundação</p>
              <p className="mt-3 max-w-[14rem] text-sm leading-relaxed text-mute">
                {years >= 10 ? 'Mais de uma década de advocacia na Região dos Lagos.' : `Advocacia desde ${SITE.foundedYear}.`}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-14 border-t border-ivory/10 pt-8">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[0.7rem] uppercase tracking-[0.24em] text-ivory/60">
              <li>Previdenciário</li>
              <li aria-hidden="true" className="text-gold/60">/</li>
              <li>Trabalhista</li>
              <li aria-hidden="true" className="text-gold/60">/</li>
              <li>Consumidor</li>
            </ul>
            <div className="mt-8">
              <Button to="/#areas" variant="text">Conheça as áreas de atuação</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
