import { Plus } from 'lucide-react'
import { TEAM, type Member } from '../data/team'
import { SITE } from '../data/site'
import { InstagramIcon } from '../components/icons/Brand'
import { Reveal, RevealTitle, SectionLabel } from '../components/ui/Reveal'

function Portrait({ member }: { member: Member }) {
  if (member.photo) {
    return <img src={member.photo} alt={`Fotografia de ${member.name}`} loading="lazy" className="h-full w-full object-cover grayscale-[20%]" />
  }
  // Retrato tipográfico (sem fotografia fictícia)
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#1d1a15,#0c0c0c_70%)]">
      <span aria-hidden="true" className="absolute h-[78%] w-[78%] rounded-full border border-gold/10" />
      <span aria-hidden="true" className="absolute h-[58%] w-[58%] rounded-full border border-gold/15" />
      <span aria-hidden="true" className="relative font-display text-[7.5rem] italic leading-none text-gold/85 md:text-[9rem]">
        {member.initials}
      </span>
      {['left-4 top-4 border-l border-t', 'right-4 top-4 border-r border-t', 'bottom-4 left-4 border-b border-l', 'bottom-4 right-4 border-b border-r'].map((c) => (
        <span key={c} aria-hidden="true" className={`absolute h-5 w-5 border-gold/40 ${c}`} />
      ))}
      {SITE.demoMode && (
        <span className="absolute inset-x-0 bottom-8 text-center text-[0.58rem] uppercase tracking-[0.3em] text-ivory/40">Retrato oficial a ser incluído</span>
      )}
    </div>
  )
}

function MemberCard({ member }: { member: Member }) {
  return (
    <article className="grid border border-ivory/10 bg-ink-900/60 md:grid-cols-2" aria-labelledby={`membro-${member.initials}`}>
      <div className="aspect-[4/5] md:aspect-auto md:min-h-[32rem]">
        <Portrait member={member} />
      </div>
      <div className="flex flex-col justify-between gap-10 p-8 md:p-10 lg:p-12">
        <div>
          {member.reference && <p className="eyebrow text-gold">Profissional de referência</p>}
          <h3 id={`membro-${member.initials}`} className="mt-5 text-[2.3rem] leading-[1.02] text-ivory lg:text-[2.7rem]">
            {member.name}
          </h3>
          <p className="mt-3 text-sm uppercase tracking-[0.2em] text-ivory/60">{member.role}</p>
          <div className="my-8 h-px w-16 bg-gold/50" />
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="text-[0.62rem] uppercase tracking-[0.28em] text-mute">Escritório</dt>
              <dd className="mt-1.5 text-ivory/85">{SITE.name}</dd>
            </div>
            {member.oab && (
              <div>
                <dt className="text-[0.62rem] uppercase tracking-[0.28em] text-mute">Inscrição</dt>
                <dd className="mt-1.5 text-ivory/85">{member.oab}</dd>
              </div>
            )}
          </dl>
          {member.bio ? (
            <p className="mt-8 text-[0.95rem] leading-relaxed text-ivory/70">{member.bio}</p>
          ) : (
            SITE.demoMode && (
              <p className="mt-8 border-l border-gold/30 pl-4 text-xs leading-relaxed text-mute">
                Número de inscrição na OAB, formação e biografia profissional serão incluídos a partir de informações oficiais fornecidas pelo escritório.
              </p>
            )
          )}
        </div>
        <a
          href={SITE.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 self-start text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-gold hover:text-gold-light"
        >
          <InstagramIcon size={15} /> <span className="link-luxe pb-0.5">Acompanhe o escritório</span>
        </a>
      </div>
    </article>
  )
}

export function Team() {
  return (
    <section id="equipe" aria-labelledby="equipe-titulo" className="relative bg-ink py-28 md:py-40">
      <div className="container-luxe">
        <div className="max-w-3xl">
          <SectionLabel index="04">Equipe Jurídica</SectionLabel>
          <RevealTitle
            id="equipe-titulo"
            text="Profissionais comprometidos com a *advocacia.*"
            className="mt-8 text-[2.4rem] leading-[1.04] text-ivory sm:text-5xl lg:text-[3.9rem]"
          />
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1} className="lg:col-span-8">
              <MemberCard member={m} />
            </Reveal>
          ))}

          {SITE.demoMode && (
            <Reveal delay={0.2} className="flex flex-col justify-between gap-8 lg:col-span-4">
              <p className="text-[0.98rem] leading-relaxed text-ivory/60">
                Esta seção está estruturada para apresentar os demais integrantes do escritório, com fotografias oficiais, inscrições na OAB e biografias.
              </p>
              <ul className="grid grid-cols-2 gap-4 lg:grid-cols-1" aria-label="Espaços reservados para a equipe">
                {[1, 2].map((n) => (
                  <li key={n} className="flex aspect-[4/3] items-center justify-center border border-dashed border-ivory/15 text-ivory/35 lg:aspect-[16/7]">
                    <span className="flex flex-col items-center gap-3 text-[0.6rem] uppercase tracking-[0.28em]">
                      <Plus size={16} strokeWidth={1} aria-hidden="true" />
                      Integrante da equipe
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
