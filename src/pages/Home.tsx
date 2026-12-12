import { PageTransition } from '../components/layout/PageTransition'
import { Seo } from '../components/Seo'
import { FAQ } from '../data/faq'
import { About } from '../sections/About'
import { Areas } from '../sections/Areas'
import { ArticlesSection } from '../sections/ArticlesSection'
import { Contact } from '../sections/Contact'
import { Faq } from '../sections/Faq'
import { Hero } from '../sections/Hero'
import { Principles } from '../sections/Principles'
import { Region } from '../sections/Region'
import { Team } from '../sections/Team'

const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export default function Home() {
  return (
    <PageTransition>
      <Seo
        description="Faria & Mariotti Advogados: atuação em Direito Previdenciário (INSS), Direito Trabalhista e Direito do Consumidor desde 2013, atendendo Cabo Frio, Armação dos Búzios e Rio das Ostras (RJ)."
        jsonLd={FAQ_LD}
      />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <About />
        <Areas />
        <Principles />
        <Team />
        <Region />
        <ArticlesSection />
        <Faq />
        <Contact />
      </main>
    </PageTransition>
  )
}
