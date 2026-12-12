import { Link } from 'react-router'

/**
 * Assinatura tipográfica PROVISÓRIA — não representa a logomarca oficial.
 * Substituir pelo arquivo da logo original quando disponibilizado pelo escritório.
 */
export function Signature({ size = 'md', onClick }: { size?: 'md' | 'lg'; onClick?: () => void }) {
  const lg = size === 'lg'
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Faria & Mariotti Advogados — página inicial"
      className="group inline-flex flex-col leading-none"
    >
      <span className={`font-display text-ivory ${lg ? 'text-4xl md:text-5xl' : 'text-[1.45rem] md:text-[1.6rem]'} tracking-[0.01em]`}>
        Faria <span className="italic text-gold transition-colors duration-500 group-hover:text-gold-light">&amp;</span> Mariotti
      </span>
      <span className={`mt-1.5 flex items-center gap-2 text-gold/90 ${lg ? 'text-[0.68rem] tracking-[0.5em]' : 'text-[0.52rem] tracking-[0.55em]'} font-medium uppercase`}>
        <span aria-hidden="true" className="h-px w-4 bg-gold/50 transition-all duration-700 group-hover:w-7" />
        Advogados
      </span>
    </Link>
  )
}
