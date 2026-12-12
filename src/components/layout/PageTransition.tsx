import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE = [0.76, 0, 0.24, 1] as const

/**
 * Transição entre páginas: cortina escura com filete dourado
 * + entrada suave do conteúdo.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] origin-top bg-ink-900"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 0.75, ease: EASE, delay: 0.05 } }}
        exit={{ scaleY: 0 }}
      >
        <div className="absolute inset-x-0 bottom-0 h-px bg-gold/60" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] origin-bottom bg-ink-900"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1, transition: { duration: 0.6, ease: EASE } }}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gold/60" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.35 } }}
        exit={{ opacity: 0, transition: { duration: 0.4 } }}
      >
        {children}
      </motion.div>
    </>
  )
}
