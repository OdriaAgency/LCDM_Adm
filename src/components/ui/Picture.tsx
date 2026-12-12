import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { IMAGES, src, srcSet, type ImageKey } from '../../data/images'

type PictureProps = {
  image: ImageKey
  sizes?: string
  className?: string
  imgClassName?: string
  priority?: boolean
  alt?: string
}

/** Imagem responsiva com lazy loading e decodificação assíncrona. */
export function Picture({ image, sizes = '100vw', className = '', imgClassName = '', priority, alt }: PictureProps) {
  const i = IMAGES[image]
  return (
    <div className={`overflow-hidden bg-ink-800 ${className}`}>
      <img
        src={src(i)}
        srcSet={srcSet(i)}
        sizes={sizes}
        alt={alt ?? i.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}

/** Imagem com parallax discreto vinculado à rolagem. */
export function ParallaxPicture({
  image,
  sizes = '100vw',
  className = '',
  imgClassName = '',
  strength = 8,
  alt,
}: PictureProps & { strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])
  const i = IMAGES[image]
  return (
    <div ref={ref} className={`relative overflow-hidden bg-ink-800 ${className}`}>
      <motion.img
        style={{ y, scale: 1 + (strength * 2.4) / 100 }}
        src={src(i)}
        srcSet={srcSet(i)}
        sizes={sizes}
        alt={alt ?? i.alt}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  )
}
