import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { NAV, SITE } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { lockScroll } from '../../lib/scroll'
import { Signature } from '../ui/Signature'
import { MobileMenu } from './MobileMenu'

const SECTIONS = NAV.map((n) => n.section!).filter(Boolean)

export function Header() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { scrollY } = useScroll()
  const active = useActiveSection(SECTIONS, isHome)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > prev && y > 520)
  })

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    lockScroll(open)
    return () => lockScroll(false)
  }, [open])

  const isActive = (item: (typeof NAV)[number]) => {
    if (item.to === '/artigos') return pathname.startsWith('/artigos') || (isHome && active === 'artigos')
    if (item.section === 'areas' && pathname.startsWith('/areas-de-atuacao')) return true
    return isHome && active === item.section
  }

  return (
    <>
      <motion.header
        initial={{ y: '-100%' }}
        animate={{ y: hidden && !open ? '-100%' : '0%' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ${
          scrolled && !open ? 'border-b border-gold/10 bg-ink/85 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className={`container-luxe flex items-center justify-between transition-[height] duration-700 ${scrolled ? 'h-[76px]' : 'h-[96px]'}`}>
          <div className="relative z-[60]">
            <Signature onClick={() => setOpen(false)} />
          </div>

          <nav aria-label="Navegação principal" className="hidden xl:block">
            <ul className="flex items-center gap-9">
              {NAV.map((item) => {
                const current = isActive(item)
                return (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      aria-current={current ? 'location' : undefined}
                      className={`group relative py-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                        current ? 'text-gold' : 'text-ivory/80 hover:text-ivory'
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ease-[var(--ease-luxe)] ${current ? 'w-full' : 'w-0 group-hover:w-full'}`}
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            <Link
              to="/#contato"
              className="group/cta relative hidden items-center gap-3 overflow-hidden border border-gold/50 px-5 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold transition-colors duration-500 hover:text-ink md:inline-flex"
            >
              <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[var(--ease-luxe)] group-hover/cta:scale-x-100" />
              <span className="relative">Entre em contato</span>
            </Link>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="relative z-[60] flex h-11 w-11 items-center justify-center xl:hidden"
            >
              <span className="relative block h-3 w-7">
                <span className={`absolute left-0 h-px bg-ivory transition-all duration-500 ease-[var(--ease-luxe)] ${open ? 'top-1/2 w-7 rotate-45 bg-gold' : 'top-0 w-7'}`} />
                <span className={`absolute right-0 h-px bg-ivory transition-all duration-500 ease-[var(--ease-luxe)] ${open ? 'top-1/2 w-7 -rotate-45 bg-gold' : 'top-full w-4'}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <MobileMenu
            onClose={() => {
              setOpen(false)
              toggleRef.current?.focus()
            }}
            isActive={isActive}
            whatsapp={SITE.whatsapp}
            instagram={SITE.instagram}
          />
        )}
      </AnimatePresence>
    </>
  )
}
