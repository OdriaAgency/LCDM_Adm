import { SITE } from '../../data/site'
import { Button } from './Button'
import { Reveal, RevealTitle } from './Reveal'

/** Faixa de chamada institucional para páginas internas (sem apelo comercial agressivo). */
export function CtaBand({ title = 'Precisa de *orientação* jurídica?', text }: { title?: string; text?: string }) {
  return (
    <section aria-label="Contato" className="grain relative isolate overflow-hidden border-t border-gold/10 bg-ink-900 py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_50%,rgba(197,164,109,0.09),transparent_55%)]" />
      <div className="container-luxe grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <RevealTitle text={title} className="text-[2.3rem] leading-[1.05] text-ivory sm:text-5xl lg:text-[3.4rem]" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-ivory/65">
              {text ?? 'Entre em contato com o escritório para obter informações sobre atendimento. Cada situação é analisada de forma individualizada.'}
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:justify-end">
          <Button href={SITE.whatsapp.urlWithMessage}>Falar pelo WhatsApp</Button>
          <Button to="/#contato" variant="outline">Formulário</Button>
        </Reveal>
      </div>
    </section>
  )
}
