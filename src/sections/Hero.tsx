import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router'
import { AREAS } from '../data/areas'
import { IMAGES, src, srcSet } from '../data/images'
import { SITE } from '../data/site'
import { Button } from '../components/ui/Button'
import { RevealTitle } from '../components/ui/Reveal'

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const ampY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const hero = IMAGES.hero

  return (
    <section
      id="inicio"
      ref={ref}
      aria-labelledby="hero-titulo"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Fundo cinematográfico */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-30">
        <motion.img
          src={src(hero, 1600)}
          srcSet={srcSet(hero)}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="sync"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1.06, opacity: 1 }}
          transition={{ scale: { duration: 3.4, ease: EASE }, opacity: { duration: 1.6 } }}
          className="h-full w-full object-cover object-[62%_center] md:object-center"
        />
      </motion.div>

      {/* Sobreposições para legibilidade e atmosfera */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-t from-ink via-ink/20 to-ink/60" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_70%_35%,rgba(197,164,109,0.10),transparent_55%)]" />

      {/* Ampersand monumental — eco da assinatura */}
      <motion.div
        aria-hidden="true"
        style={{ y: ampY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.4, delay: 0.8 }}
        className="pointer-events-none absolute -right-[4vw] top-[8vh] -z-10 hidden select-none font-display text-[46vw] italic leading-none text-outline-gold opacity-40 lg:block xl:text-[40vw]"
      >
        &amp;
      </motion.div>

      {/* Filete vertical dourado */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 2, ease: EASE, delay: 0.4 }}
        className="absolute bottom-0 left-[max(1.5rem,calc((100vw-1440px)/2+4rem))] top-0 hidden w-px origin-top bg-gradient-to-b from-gold/0 via-gold/30 to-gold/0 lg:block"
      />

      {/* Coordenadas regionais (lateral) */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.8 }}
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-180 text-[0.62rem] uppercase tracking-[0.42em] text-ivory/45 [writing-mode:vertical-rl] md:block lg:right-10"
      >
        Cabo Frio <span className="text-gold/70">·</span> Búzios <span className="text-gold/70">·</span> Rio das Ostras <span className="text-gold/70">—</span> RJ
      </motion.p>

      {/* Conteúdo */}
      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container-luxe relative flex flex-1 flex-col justify-end pb-14 pt-36 md:pb-20 lg:pl-28">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.7 }}
          className="eyebrow mb-8 flex items-center gap-4 text-gold md:mb-10"
        >
          <motion.span
            aria-hidden="true"
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
            className="h-px bg-gold"
          />
          Desde {SITE.foundedYear} <span aria-hidden="true" className="text-gold/60">•</span> Advocacia
        </motion.p>

        <RevealTitle
          as="h1"
          id="hero-titulo"
          animateOnMount
          delay={0.9}
          stagger={0.075}
          text="Tradição, confiança | e compromisso com | seus *direitos.*"
          className="text-[2.4rem] leading-[1] min-[400px]:text-[2.7rem] tracking-[-0.015em] text-ivory sm:text-[4.4rem] md:text-[5.4rem] lg:text-[6.2rem] xl:text-[7.1rem]"
        />

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:items-end">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1.7 }}
            className="max-w-md text-[1.02rem] leading-relaxed text-ivory/75 lg:col-span-5 md:text-lg"
          >
            Atuação jurídica pautada pela ética, responsabilidade e atenção às necessidades de cada cliente.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1.9 }}
            className="flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:col-span-7 lg:justify-end"
          >
            <Button to="/#areas">Conheça nossas áreas de atuação</Button>
            <Button to="/#contato" variant="outline">Entre em contato</Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Barra inferior editorial */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 2.3 }}
        className="container-luxe relative lg:pl-28"
      >
        <div className="hairline" />
        <div className="grid grid-cols-1 items-center gap-6 py-6 md:grid-cols-4">
          <Link to="/#escritorio" className="group flex items-center gap-4 text-[0.65rem] uppercase tracking-[0.3em] text-ivory/60 hover:text-gold" aria-label="Rolar para a seção O Escritório">
            <span aria-hidden="true" className="relative h-10 w-px overflow-hidden bg-ivory/15">
              <span className="absolute inset-0 animate-scroll-line bg-gold" />
            </span>
            Role para explorar
          </Link>
          {AREAS.map((a) => (
            <Link
              key={a.slug}
              to={`/areas-de-atuacao/${a.slug}`}
              className="group hidden items-baseline gap-3 text-ivory/60 transition-colors duration-500 hover:text-ivory md:flex"
            >
              <span className="font-display text-sm italic text-gold">{a.number}</span>
              <span className="text-[0.7rem] uppercase tracking-[0.22em]">
                <span className="link-luxe">{a.title}</span>
              </span>
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
