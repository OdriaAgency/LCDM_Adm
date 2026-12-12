import { useEffect, useState } from 'react'

/** Retorna o id da seção visível no centro da viewport. */
export function useActiveSection(ids: string[], enabled = true) {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join('|')

  useEffect(() => {
    if (!enabled) {
      setActive(null)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    const t = window.setTimeout(() => {
      key.split('|').forEach((id) => {
        const el = document.getElementById(id)
        if (el) observer.observe(el)
      })
    }, 200)
    return () => {
      window.clearTimeout(t)
      observer.disconnect()
    }
  }, [key, enabled])

  return active
}
