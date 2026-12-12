import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const uid = useId()
  return (
    <div className="border-t border-ivory/10">
      {items.map((item, i) => {
        const isOpen = open === i
        const btnId = `${uid}-b${i}`
        const panelId = `${uid}-p${i}`
        return (
          <div key={item.q} className="border-b border-ivory/10">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start gap-6 py-7 text-left md:gap-10 md:py-8"
              >
                <span className="pt-1.5 font-display text-base italic text-gold">0{i + 1}</span>
                <span className={`flex-1 font-display text-[1.45rem] leading-snug transition-colors duration-300 md:text-[1.8rem] ${isOpen ? 'text-gold-light' : 'text-ivory group-hover:text-gold-light'}`}>
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center border transition-all duration-500 ease-[var(--ease-luxe)] ${
                    isOpen ? 'border-gold bg-gold text-ink' : 'border-ivory/20 text-gold group-hover:border-gold'
                  }`}
                >
                  <Plus size={16} strokeWidth={1.3} className={`transition-transform duration-500 ease-[var(--ease-luxe)] ${isOpen ? 'rotate-45' : ''}`} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-9 pl-10 text-[1rem] leading-[1.8] text-ivory/70 md:pl-[4.25rem]">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
