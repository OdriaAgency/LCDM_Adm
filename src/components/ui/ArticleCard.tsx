import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { formatDate, type Article } from '../../data/articles'
import { IMAGES, src, srcSet } from '../../data/images'

type Props = { article: Article; variant?: 'feature' | 'compact' | 'grid'; tone?: 'light' | 'dark' }

export function ArticleCard({ article, variant = 'grid', tone = 'light' }: Props) {
  const img = IMAGES[article.image]
  const light = tone === 'light'
  const meta = light ? 'text-mute-dark' : 'text-mute'
  const title = light ? 'text-ink' : 'text-ivory'
  const accent = light ? 'text-gold-deep' : 'text-gold'

  const Meta = (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.64rem] uppercase tracking-[0.22em] ${meta}`}>
      <span className={`font-semibold ${accent}`}>{article.category}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      <span aria-hidden="true">·</span>
      <span>{article.readingMinutes} min de leitura</span>
    </p>
  )

  const Draft = article.draft && (
    <span className={`inline-block border px-2.5 py-1 text-[0.56rem] uppercase tracking-[0.2em] ${light ? 'border-ink/15 text-mute-dark' : 'border-ivory/15 text-mute'}`}>
      Demonstrativo · sujeito à revisão jurídica
    </span>
  )

  if (variant === 'compact') {
    return (
      <article className="group relative grid grid-cols-[7.5rem_1fr] gap-6 sm:grid-cols-[10rem_1fr]">
        <div className="aspect-[4/5] overflow-hidden bg-ink-800">
          <img src={src(img, 800)} srcSet={srcSet(img)} sizes="160px" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-luxe)] group-hover:scale-[1.06]" />
        </div>
        <div className="flex flex-col justify-center">
          {Meta}
          <h3 className={`mt-3 text-[1.5rem] leading-[1.12] md:text-[1.7rem] ${title}`}>
            <Link to={`/artigos/${article.slug}`} className="after:absolute after:inset-0">
              <span className="link-luxe">{article.title}</span>
            </Link>
          </h3>
          <div className="mt-4">{Draft}</div>
        </div>
      </article>
    )
  }

  const feature = variant === 'feature'
  return (
    <article className="group relative flex flex-col">
      <div className={`overflow-hidden bg-ink-800 ${feature ? 'aspect-[16/11]' : 'aspect-[4/3]'}`}>
        <img
          src={src(img)}
          srcSet={srcSet(img)}
          sizes={feature ? '(min-width: 1024px) 55vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.05]"
        />
      </div>
      <div className="mt-7">
        {Meta}
        <h3 className={`mt-4 leading-[1.08] ${feature ? 'text-[2rem] md:text-[2.7rem]' : 'text-[1.7rem] md:text-[1.9rem]'} ${title}`}>
          <Link to={`/artigos/${article.slug}`} className="after:absolute after:inset-0">
            <span className="link-luxe">{article.title}</span>
          </Link>
        </h3>
        <p className={`mt-4 max-w-xl text-[0.95rem] leading-relaxed ${light ? 'text-mute-dark' : 'text-ivory/65'}`}>{article.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          {Draft}
          <span className={`inline-flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.24em] ${accent}`}>
            Ler artigo
            <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  )
}
