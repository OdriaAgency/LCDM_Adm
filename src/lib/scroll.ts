import type Lenis from 'lenis'

let lenis: Lenis | null = null

export const setLenis = (instance: Lenis | null) => {
  lenis = instance
}
export const getLenis = () => lenis

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
}

/** Rola até a seção pelo id e move o foco para ela (acessibilidade). */
export function scrollToId(id: string, immediate = false) {
  const el = document.getElementById(id)
  if (!el) return false
  if (lenis && !immediate) {
    lenis.scrollTo(el, { duration: 1.5, force: true })
  } else {
    if (lenis) lenis.scrollTo(el, { immediate: true, force: true })
    else el.scrollIntoView({ behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
  return true
}

export const lockScroll = (locked: boolean) => {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
