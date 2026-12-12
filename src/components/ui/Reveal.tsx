import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const

type RevealProps = {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'li' | 'p' | 'span' | 'article' | 'figure'
  amount?: number
}

/** Entrada suave ao entrar na viewport (uma única vez). */
export function Reveal({ children, delay = 0, y = 28, className, as = 'div', amount = 0.25 }: RevealProps) {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {children}
    </Comp>
  )
}

const container: Variants = {
  hidden: {},
  show: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
}
const word: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1.15, ease: EASE } },
}

type TitleProps = {
  text: string
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  emClassName?: string
  stagger?: number
  delay?: number
  animateOnMount?: boolean
  id?: string
}

/**
 * Título com revelação palavra a palavra (máscara).
 * Use *asteriscos* para destacar palavras em itálico dourado e "|" para quebra de linha.
 */
export function RevealTitle({
  text,
  as = 'h2',
  className = '',
  emClassName = 'italic text-gold',
  stagger = 0.06,
  delay = 0,
  animateOnMount = false,
  id,
}: TitleProps) {
  const Tag = motion[as] as typeof motion.h2
  const lines = text.split('|').map((l) => l.trim())
  let emphasis = false
  const plain = text.replace(/[*|]/g, '').replace(/\s+/g, ' ')

  const trigger = animateOnMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.4 } }

  return (
    <Tag id={id} className={className} aria-label={plain} custom={stagger} variants={container} transition={{ delayChildren: delay }} {...trigger}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(' ').map((raw, wi) => {
            const starts = raw.startsWith('*')
            const ends = raw.endsWith('*') || raw.replace(/[.,;:!?]+$/, '').endsWith('*')
            if (starts) emphasis = true
            const isEm = emphasis
            if (ends) emphasis = false
            const w = raw.replace(/\*/g, '')
            return (
              <span key={wi} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                <motion.span variants={word} className={`inline-block will-change-transform ${isEm ? emClassName : ''}`}>
                  {w}
                  {wi < line.split(' ').length - 1 ? '\u00A0' : ''}
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}

export function SectionLabel({ index, children, tone = 'dark', className = '' }: { index?: string; children: ReactNode; tone?: 'dark' | 'light'; className?: string }) {
  const color = tone === 'dark' ? 'text-gold' : 'text-gold-deep'
  return (
    <Reveal y={12} className={className}>
      <p className={`eyebrow flex items-center gap-4 ${color}`}>
        <span aria-hidden="true" className={`h-px w-10 ${tone === 'dark' ? 'bg-gold/70' : 'bg-gold-dark'}`} />
        {index && <span className="tabular-nums">{index}</span>}
        {index && <span aria-hidden="true" className="opacity-50">—</span>}
        <span>{children}</span>
      </p>
    </Reveal>
  )
}
