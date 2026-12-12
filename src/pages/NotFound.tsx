import { motion } from 'framer-motion'
import { PageTransition } from '../components/layout/PageTransition'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { RevealTitle } from '../components/ui/Reveal'

export default function NotFound() {
  return (
    <PageTransition>
      <Seo title="Página não encontrada" description="A página solicitada não foi encontrada." noindex />
      <main id="conteudo" tabIndex={-1} className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink">
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 -z-10 flex select-none items-center justify-center font-display text-[42vw] font-light leading-none text-outline-gold opacity-50"
        >
          404
        </motion.span>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_0%,#080808_70%)]" />
        <div className="container-luxe py-40 text-center">
          <p className="eyebrow text-gold">Erro 404</p>
          <RevealTitle as="h1" animateOnMount delay={0.4} text="Página não *encontrada.*" className="mx-auto mt-8 max-w-3xl text-5xl leading-[1.02] text-ivory md:text-7xl" />
          <p className="mx-auto mt-8 max-w-md text-ivory/65">O endereço acessado não existe ou foi alterado. Utilize os links abaixo para continuar a navegação.</p>
          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <Button to="/">Voltar ao início</Button>
            <Button to="/#contato" variant="outline">Entre em contato</Button>
          </div>
        </div>
      </main>
    </PageTransition>
  )
}
