import { ArrowUpRight, MapPin } from 'lucide-react'
import { SITE } from '../data/site'
import { ContactForm } from '../components/ContactForm'
import { InstagramIcon, WhatsAppIcon } from '../components/icons/Brand'
import { ParallaxPicture } from '../components/ui/Picture'
import { Reveal, RevealTitle, SectionLabel } from '../components/ui/Reveal'

export function Contact() {
  const channels = [
    { icon: WhatsAppIcon, label: 'WhatsApp', value: SITE.whatsapp.display, href: SITE.whatsapp.urlWithMessage },
    { icon: InstagramIcon, label: 'Instagram', value: SITE.instagram.handle, href: SITE.instagram.url },
  ]
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="grain relative isolate overflow-hidden bg-ink py-28 md:py-40">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <ParallaxPicture image="libraryWarm" alt="" strength={6} className="h-full w-full" imgClassName="opacity-[0.22] saturate-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(197,164,109,0.10),transparent_50%)]" />
      </div>

      <div className="container-luxe grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="08">Contato</SectionLabel>
          <RevealTitle
            id="contato-titulo"
            text="Orientação jurídica | começa com *informação.*"
            className="mt-8 text-[2.5rem] leading-[1.02] text-ivory sm:text-5xl lg:text-[4.2rem]"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-[1.02rem] leading-relaxed text-ivory/70">
              Entre em contato com a Faria &amp; Mariotti Advogados para obter informações sobre atendimento e áreas de atuação.
            </p>
          </Reveal>

          <ul className="mt-12 border-t border-ivory/10">
            {channels.map((c, i) => (
              <Reveal as="li" key={c.label} delay={0.1 + i * 0.08} className="border-b border-ivory/10">
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-6 py-6">
                  <span className="flex items-center gap-5">
                    <span className="flex h-11 w-11 items-center justify-center border border-gold/30 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                      <c.icon size={18} />
                    </span>
                    <span>
                      <span className="block text-[0.6rem] uppercase tracking-[0.28em] text-mute">{c.label}</span>
                      <span className="mt-1 block font-display text-[1.6rem] leading-none text-ivory transition-colors group-hover:text-gold-light">{c.value}</span>
                    </span>
                  </span>
                  <ArrowUpRight size={18} strokeWidth={1.3} aria-hidden="true" className="text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </Reveal>
            ))}
            <Reveal as="li" delay={0.26} className="flex items-center gap-5 py-6">
              <span className="flex h-11 w-11 items-center justify-center border border-gold/30 text-gold">
                <MapPin size={18} strokeWidth={1.2} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.6rem] uppercase tracking-[0.28em] text-mute">Região de atuação</span>
                <span className="mt-1 block text-[0.95rem] text-ivory/80">Cabo Frio · Armação dos Búzios · Rio das Ostras — RJ</span>
              </span>
            </Reveal>
          </ul>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <div className="relative border border-gold/15 bg-ink-900/85 p-7 backdrop-blur-sm sm:p-10 lg:p-14">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            <p className="eyebrow mb-10 text-gold">Formulário de contato</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
