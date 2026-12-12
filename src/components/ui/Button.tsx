import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

type Variant = 'primary' | 'outline' | 'text'

type Common = {
  children: ReactNode
  variant?: Variant
  icon?: ReactNode | false
  className?: string
  tone?: 'dark' | 'light'
}

type AsLink = Common & { to: string; href?: never; onClick?: () => void; type?: never; disabled?: never }
type AsAnchor = Common & { href: string; to?: never; onClick?: () => void; type?: never; disabled?: never }
type AsButton = Common & { to?: never; href?: never; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean }

export type ButtonProps = AsLink | AsAnchor | AsButton

const base =
  'group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden text-[0.7rem] font-semibold uppercase tracking-[0.24em] transition-colors duration-500 ease-[var(--ease-luxe)] disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary: 'bg-gold px-7 py-[1.05rem] text-ink hover:text-ink',
  outline: 'border border-ivory/25 px-7 py-[1rem] text-ivory hover:border-gold hover:text-ink',
  text: 'py-2 text-gold hover:text-gold-light',
}

const lightOverrides: Partial<Record<Variant, string>> = {
  outline: 'border-ink/25 text-ink hover:border-ink hover:text-ivory',
  text: 'text-gold-deep hover:text-ink',
}

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', icon, className = '', tone = 'dark' } = props
  const cls = `${base} ${variants[variant]} ${tone === 'light' ? lightOverrides[variant] ?? '' : ''} ${className}`

  const sweep =
    variant === 'text' ? null : (
      <span
        aria-hidden="true"
        className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-700 ease-[var(--ease-luxe)] group-hover/btn:scale-x-100 group-focus-visible/btn:scale-x-100 ${
          variant === 'primary' ? 'bg-gold-light' : tone === 'light' ? 'bg-ink' : 'bg-gold'
        }`}
      />
    )

  const arrow =
    icon === false ? null : (
      <span className="relative inline-flex overflow-hidden" aria-hidden="true">
        {icon ?? (
          <>
            <ArrowRight size={15} strokeWidth={1.5} className="transition-transform duration-500 ease-[var(--ease-luxe)] group-hover/btn:translate-x-[140%]" />
            <ArrowRight size={15} strokeWidth={1.5} className="absolute -translate-x-[140%] transition-transform duration-500 ease-[var(--ease-luxe)] group-hover/btn:translate-x-0" />
          </>
        )}
      </span>
    )

  const inner = (
    <>
      {sweep}
      <span className={`relative ${variant === 'text' ? 'link-luxe pb-1' : ''}`}>{children}</span>
      {arrow}
    </>
  )

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={cls} onClick={props.onClick}>
        {inner}
      </Link>
    )
  }
  if ('href' in props && props.href) {
    return (
      <a href={props.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={props.onClick}>
        {inner}
      </a>
    )
  }
  const b = props as AsButton
  return (
    <button type={b.type ?? 'button'} disabled={b.disabled} onClick={b.onClick} className={cls}>
      {inner}
    </button>
  )
}
