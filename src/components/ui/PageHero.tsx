import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { IMAGES, src, srcSet, type ImageKey } from '../../data/images'
import { RevealTitle } from './Reveal'

type Crumb = { label: string; to?: string }

type PageHeroProps = {
  eyebrow: string
  title: string
  lead?: string
  image?: ImageKey
  crumbs: Crumb[]
  children?: ReactNode
  compact?: boolean
}

/** Cabeçalho cinematográfico para páginas internas. */
export function PageHero({ eyebrow, title, lead, image, crumbs, children, compact }: PageHeroProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const i = image ? IMAGES[image] : null

  return (
    <section ref={ref} className={`grain relative isolate flex overflow-hidden bg-ink ${compact ? 'min-h-[62svh]' : 'min-h-[78svh]'} items-end`}>
      {i && (
        <motion.img
          style={{ y }}
          initial={{ scale: 1.12 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
          src={src(i)}
          srcSet={srcSet(i)}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-55"
        />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/40" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />

      <div className="container-luxe relative pb-16 pt-40 md:pb-24">
        <nav aria-label="Trilha de navegação" className="mb-10">
          <ol className="flex flex-wrap items-center gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-mute">
            {crumbs.map((c, idx) => (
              <li key={c.label} className="flex items-center gap-2">
                {c.to ? (
                  <Link to={c.to} className="link-luxe transition-colors hover:text-gold">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ivory/80">{c.label}</span>
                )}
                {idx < crumbs.length - 1 && <ChevronRight size={12} aria-hidden="true" className="text-gold/60" />}
              </li>
            ))}
          </ol>
        </nav>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="eyebrow mb-6 flex items-center gap-4 text-gold"
        >
          <span aria-hidden="true" className="h-px w-10 bg-gold/70" />
          {eyebrow}
        </motion.p>
        <RevealTitle
          as="h1"
          animateOnMount
          delay={0.55}
          text={title}
          className="max-w-5xl text-[2.6rem] leading-[1.02] text-ivory sm:text-6xl lg:text-[5.2rem]"
        />
        {lead && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95 }}
            className="mt-8 max-w-2xl text-base leading-relaxed text-ivory/75 md:text-lg"
          >
            {lead}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  )
}
