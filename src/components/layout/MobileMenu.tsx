import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { NAV, SITE, type NavItem } from '../../data/site'
import { InstagramIcon, WhatsAppIcon } from '../icons/Brand'

const EASE = [0.76, 0, 0.24, 1] as const

type Props = {
  onClose: () => void
  isActive: (item: NavItem) => boolean
  whatsapp: (typeof SITE)['whatsapp']
  instagram: (typeof SITE)['instagram']
}

export function MobileMenu({ onClose, isActive, whatsapp, instagram }: Props) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const panel = panelRef.current
    const first = panel?.querySelector<HTMLElement>('a, button')
    window.setTimeout(() => first?.focus(), 400)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel) {
        const items = Array.from(panel.querySelectorAll<HTMLElement>('a, button'))
        const a = items[0]
        const z = items[items.length - 1]
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault()
          z.focus()
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault()
          a.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      id="menu-mobile"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
      className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-ink xl:hidden"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.8, ease: EASE } }}
      exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.6, ease: EASE, delay: 0.1 } }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 bottom-10 select-none font-display text-[38vw] italic leading-none text-gold/[0.04]">
        &amp;
      </div>
      <nav aria-label="Navegação principal (mobile)" className="container-luxe flex flex-1 flex-col justify-center pb-10 pt-32">
        <ul className="space-y-1">
          {NAV.map((item, i) => (
            <li key={item.label} className="overflow-hidden border-b border-ivory/[0.07]">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: '0%', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 + i * 0.06 } }}
                exit={{ y: '100%', transition: { duration: 0.3 } }}
              >
                <Link
                  to={item.to}
                  onClick={onClose}
                  aria-current={isActive(item) ? 'location' : undefined}
                  className="group flex items-baseline gap-5 py-4"
                >
                  <span className="w-6 text-[0.65rem] tabular-nums tracking-[0.2em] text-gold/70">0{i + 1}</span>
                  <span className={`font-display text-[2.4rem] leading-none transition-colors duration-300 sm:text-5xl ${isActive(item) ? 'italic text-gold' : 'text-ivory group-hover:text-gold'}`}>
                    {item.label}
                  </span>
                </Link>
              </motion.div>
            </li>
          ))}
        </ul>
      </nav>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.7 } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        className="container-luxe flex flex-col gap-4 pb-10 text-sm text-ivory/70 sm:flex-row sm:items-center sm:justify-between"
      >
        <a href={whatsapp.urlWithMessage} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold">
          <WhatsAppIcon size={16} className="text-gold" /> {whatsapp.display}
        </a>
        <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold">
          <InstagramIcon size={16} className="text-gold" /> {instagram.handle}
        </a>
      </motion.div>
    </motion.div>
  )
}
