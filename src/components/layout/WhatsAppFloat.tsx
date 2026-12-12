import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { SITE } from '../../data/site'
import { WhatsAppIcon } from '../icons/Brand'

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > 360))

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={SITE.whatsapp.urlWithMessage}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Conversar pelo WhatsApp: ${SITE.whatsapp.display} (abre em nova aba)`}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 z-40 flex items-center md:bottom-8 md:right-8"
        >
          <span className="pointer-events-none mr-3 hidden translate-x-2 whitespace-nowrap border border-gold/20 bg-ink/90 px-4 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ivory/90 opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">
            Fale pelo WhatsApp
          </span>
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-ink text-gold shadow-[0_10px_40px_-10px_rgba(197,164,109,0.45)] transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
            <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full border border-gold/30 [animation-duration:3s]" />
            <WhatsAppIcon size={22} />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
