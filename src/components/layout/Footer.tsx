import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { AREAS } from '../../data/areas'
import { NAV, SITE } from '../../data/site'
import { scrollToId } from '../../lib/scroll'
import { InstagramIcon, WhatsAppIcon } from '../icons/Brand'
import { Signature } from '../ui/Signature'

const colTitle = 'eyebrow mb-7 text-gold'
const linkCls = 'link-luxe text-sm text-ivory/70 transition-colors hover:text-ivory'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-ink" aria-labelledby="rodape-titulo">
      <h2 id="rodape-titulo" className="sr-only">Rodapé</h2>
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[0.22em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[19vw] italic leading-none text-ivory/[0.025]">
        Faria &amp; Mariotti
      </div>

      <div className="container-luxe relative grid gap-14 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-4">
          <Signature size="lg" />
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-mute">
            Advocacia desde {SITE.foundedYear}, com atuação em Direito Previdenciário, Trabalhista e do Consumidor na Região dos Lagos — RJ.
          </p>
          <button
            type="button"
            onClick={() => {
              if (!scrollToId('inicio')) window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="group mt-10 inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-ivory/70 hover:text-gold"
          >
            <span className="flex h-9 w-9 items-center justify-center border border-ivory/15 transition-colors group-hover:border-gold">
              <ArrowUp size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5" />
            </span>
            Voltar ao topo
          </button>
        </div>

        <nav aria-label="Navegação do rodapé" className="md:col-span-2">
          <h3 className={colTitle}>Navegação</h3>
          <ul className="space-y-3.5">
            {NAV.map((n) => (
              <li key={n.label}>
                <Link to={n.to} className={linkCls}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Áreas de atuação" className="md:col-span-3">
          <h3 className={colTitle}>Áreas de atuação</h3>
          <ul className="space-y-3.5">
            {AREAS.map((a) => (
              <li key={a.slug}>
                <Link to={`/areas-de-atuacao/${a.slug}`} className={linkCls}>{a.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h3 className={colTitle}>Contato</h3>
          <ul className="space-y-4 text-sm">
            <li>
              <a href={SITE.whatsapp.urlWithMessage} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-ivory/80 hover:text-gold">
                <WhatsAppIcon size={16} className="text-gold" />
                <span className="link-luxe">{SITE.whatsapp.display}</span>
              </a>
            </li>
            <li>
              <a href={SITE.instagram.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-ivory/80 hover:text-gold">
                <InstagramIcon size={16} className="text-gold" />
                <span className="link-luxe">{SITE.instagram.handle}</span>
              </a>
            </li>
            <li className="pt-2 text-mute">Cabo Frio · Armação dos Búzios · Rio das Ostras — RJ</li>
          </ul>
        </div>
      </div>

      <div className="container-luxe relative">
        <div className="hairline" />
        <div className="flex flex-col gap-6 py-9 text-xs text-mute md:flex-row md:items-center md:justify-between">
          <p>© {year} {SITE.name}. Todos os direitos reservados.</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            <li><Link to="/politica-de-privacidade" className="link-luxe hover:text-ivory">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="link-luxe hover:text-ivory">Termos de Uso</Link></li>
          </ul>
          <a
            href={SITE.agency.url}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-1.5 text-mute/80 transition-colors hover:text-gold"
          >
            Desenvolvido por <span className="font-semibold tracking-wide text-ivory/70 group-hover:text-gold">{SITE.agency.name}</span>
            <ArrowUpRight size={12} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
        <p className="pb-10 text-[0.68rem] leading-relaxed text-mute/70">
          Conteúdo de caráter exclusivamente informativo, em observância ao Código de Ética e Disciplina da OAB e ao Provimento nº 205/2021 do Conselho Federal da OAB.
          {SITE.demoMode && <span className="block pt-1 text-mute/60">Proposta conceitual · versão de demonstração, sujeita à aprovação do escritório.</span>}
        </p>
      </div>
    </footer>
  )
}
