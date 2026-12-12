import { motion } from 'framer-motion'
import { useState } from 'react'
import { SITE } from '../data/site'
import { ParallaxPicture } from '../components/ui/Picture'
import { Reveal, RevealTitle, SectionLabel } from '../components/ui/Reveal'

// Projeção simples (equiretangular) — representação ilustrativa, sem escala.
const BOUNDS = { minLon: -42.16, maxLon: -41.74, minLat: -22.98, maxLat: -22.42 }
const project = (lat: number, lon: number) => ({
  x: ((lon - BOUNDS.minLon) / (BOUNDS.maxLon - BOUNDS.minLon)) * 400,
  y: ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * 400,
})

function RegionMap({ active }: { active: number | null }) {
  const pts = SITE.regions.map((r) => project(r.lat, r.lon))
  return (
    <figure className="relative">
      <div className="relative aspect-square w-full border border-gold/15 bg-ink/70 backdrop-blur-[2px]">
        <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Mapa ilustrativo com a localização de Cabo Frio, Armação dos Búzios e Rio das Ostras">
          {/* Graticulado */}
          {Array.from({ length: 9 }).map((_, i) => (
            <g key={i} stroke="rgba(245,242,236,0.06)" strokeWidth="0.5">
              <line x1={i * 50} y1="0" x2={i * 50} y2="400" />
              <line x1="0" y1={i * 50} x2="400" y2={i * 50} />
            </g>
          ))}
          {/* Ondas — oceano */}
          {Array.from({ length: 7 }).map((_, i) => (
            <path
              key={i}
              d={`M ${300 + i * 4} ${20 + i * 55} q 12 -8 24 0 t 24 0 t 24 0`}
              fill="none"
              stroke="rgba(197,164,109,0.18)"
              strokeWidth="0.8"
            />
          ))}
          <text x="388" y="388" textAnchor="end" className="fill-ivory/40 font-display italic" fontSize="14">
            Oceano Atlântico
          </text>
          {/* Rosa dos ventos simplificada */}
          <g transform="translate(40 52)" className="text-gold">
            <line x1="0" y1="-18" x2="0" y2="18" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
            <line x1="-18" y1="0" x2="18" y2="0" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
            <path d="M0 -18 L4 0 L0 18 L-4 0 Z" fill="currentColor" opacity="0.6" />
            <text x="0" y="-25" textAnchor="middle" fontSize="9" fill="currentColor" letterSpacing="2">N</text>
          </g>
          {/* Conexões */}
          <motion.path
            d={`M ${pts[0].x} ${pts[0].y} L ${pts[1].x} ${pts[1].y} L ${pts[2].x} ${pts[2].y}`}
            fill="none"
            stroke="rgba(197,164,109,0.55)"
            strokeWidth="0.8"
            strokeDasharray="3 5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          />
          {pts.map((p, i) => {
            const on = active === i
            const r = SITE.regions[i]
            const left = p.x > 240
            return (
              <g key={r.name}>
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  r={on ? 20 : 12}
                  fill="none"
                  stroke="#C5A46D"
                  strokeWidth="0.6"
                  animate={{ opacity: on ? 0.9 : 0.35 }}
                  transition={{ duration: 0.5 }}
                />
                <circle cx={p.x} cy={p.y} r={on ? 4.5 : 3.2} fill={on ? '#E2C99A' : '#C5A46D'} />
                <text
                  x={left ? p.x - 18 : p.x + 18}
                  y={p.y + 4}
                  textAnchor={left ? 'end' : 'start'}
                  fontSize="13"
                  className={`font-display transition-colors ${on ? 'fill-gold-light' : 'fill-ivory/80'}`}
                >
                  {r.name}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <figcaption className="mt-4 text-[0.6rem] uppercase tracking-[0.3em] text-mute/70">Representação ilustrativa · sem escala</figcaption>
    </figure>
  )
}

export function Region() {
  const [active, setActive] = useState<number | null>(null)
  return (
    <section id="regiao" aria-labelledby="regiao-titulo" className="relative isolate overflow-hidden bg-ink-900 py-28 md:py-40">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-full lg:w-3/5">
        <ParallaxPicture image="coast" alt="" strength={10} className="h-full w-full" imgClassName="opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/70 to-ink-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-ink-900" />
      </div>

      <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionLabel index="05">Presença Regional</SectionLabel>
          <RevealTitle
            id="regiao-titulo"
            text="Atuação na | Região dos *Lagos.*"
            className="mt-8 text-[2.4rem] leading-[1.04] text-ivory sm:text-5xl lg:text-[3.9rem]"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-[1.02rem] leading-relaxed text-ivory/70">
              O escritório atende clientes de Cabo Frio, Armação dos Búzios e Rio das Ostras, no litoral do Estado do Rio de Janeiro.
            </p>
          </Reveal>

          <ul className="mt-12 border-t border-ivory/10" onMouseLeave={() => setActive(null)}>
            {SITE.regions.map((r, i) => (
              <Reveal as="li" key={r.name} delay={i * 0.08} className="border-b border-ivory/10">
                <div
                  className="group flex cursor-default items-baseline justify-between gap-6 py-6"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  tabIndex={0}
                  aria-label={`${r.name}, Rio de Janeiro`}
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-display text-base italic text-gold">0{i + 1}</span>
                    <span className={`font-display text-[1.9rem] leading-none transition-colors duration-500 md:text-[2.2rem] ${active === i ? 'text-gold-light' : 'text-ivory'}`}>
                      {r.name}
                    </span>
                  </span>
                  <span className="hidden text-[0.62rem] tabular-nums tracking-[0.18em] text-mute sm:block">{r.coords}</span>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-8 max-w-md text-xs leading-relaxed text-mute/80">
            Informações sobre formas de atendimento podem ser obtidas pelos canais oficiais do escritório.
          </p>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <RegionMap active={active} />
        </Reveal>
      </div>
    </section>
  )
}
