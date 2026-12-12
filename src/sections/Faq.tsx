import { FAQ } from '../data/faq'
import { SITE } from '../data/site'
import { Accordion } from '../components/ui/Accordion'
import { Button } from '../components/ui/Button'
import { Reveal, RevealTitle, SectionLabel } from '../components/ui/Reveal'

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-titulo" className="relative bg-ink py-28 md:py-40">
      <div className="container-luxe grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <SectionLabel index="07">Perguntas Frequentes</SectionLabel>
            <RevealTitle
              id="faq-titulo"
              text="Dúvidas *frequentes.*"
              className="mt-8 text-[2.4rem] leading-[1.04] text-ivory sm:text-5xl lg:text-[3.6rem]"
            />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-sm text-[1rem] leading-relaxed text-ivory/65">
                Respostas informativas às dúvidas mais comuns. Para questões específicas, fale diretamente com o escritório.
              </p>
              <div className="mt-8">
                <Button href={SITE.whatsapp.urlWithMessage} variant="text">Conversar pelo WhatsApp</Button>
              </div>
            </Reveal>
          </div>
        </div>
        <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
          <Accordion items={FAQ} />
        </Reveal>
      </div>
    </section>
  )
}
