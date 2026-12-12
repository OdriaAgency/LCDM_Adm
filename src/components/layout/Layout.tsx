import { AnimatePresence } from 'framer-motion'
import { lazy, Suspense, useEffect, useRef, type ReactNode } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Home from '../../pages/Home'
import { scrollToId, scrollToTop } from '../../lib/scroll'
import { Footer } from './Footer'
import { Header } from './Header'
import { WhatsAppFloat } from './WhatsAppFloat'

const AreaPage = lazy(() => import('../../pages/AreaPage'))
const ArticlesPage = lazy(() => import('../../pages/ArticlesPage'))
const ArticlePage = lazy(() => import('../../pages/ArticlePage'))
const PrivacyPage = lazy(() => import('../../pages/PrivacyPage'))
const TermsPage = lazy(() => import('../../pages/TermsPage'))
const NotFound = lazy(() => import('../../pages/NotFound'))

const Lazy = ({ children }: { children: ReactNode }) => (
  <Suspense fallback={<div className="min-h-screen bg-ink" aria-busy="true" />}>{children}</Suspense>
)

export function Layout() {
  const location = useLocation()
  const locRef = useRef(location)
  const prevPath = useRef(location.pathname)
  locRef.current = location

  // Âncoras na mesma página (ex.: /#areas estando na home)
  useEffect(() => {
    const samePage = prevPath.current === location.pathname
    prevPath.current = location.pathname
    if (samePage && location.hash) scrollToId(decodeURIComponent(location.hash.slice(1)))
  }, [location.key, location.hash, location.pathname])

  // Carregamento inicial com âncora
  useEffect(() => {
    const h = window.location.hash
    if (h) window.setTimeout(() => scrollToId(decodeURIComponent(h.slice(1)), true), 450)
  }, [])

  const onExitComplete = () => {
    scrollToTop()
    const h = locRef.current.hash
    if (h) window.setTimeout(() => scrollToId(decodeURIComponent(h.slice(1)), true), 80)
  }

  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-4 z-[80] -translate-y-24 bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-transform focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/areas-de-atuacao/:slug" element={<Lazy><AreaPage /></Lazy>} />
          <Route path="/artigos" element={<Lazy><ArticlesPage /></Lazy>} />
          <Route path="/artigos/:slug" element={<Lazy><ArticlePage /></Lazy>} />
          <Route path="/politica-de-privacidade" element={<Lazy><PrivacyPage /></Lazy>} />
          <Route path="/termos-de-uso" element={<Lazy><TermsPage /></Lazy>} />
          <Route path="*" element={<Lazy><NotFound /></Lazy>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
