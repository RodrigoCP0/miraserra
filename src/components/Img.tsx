const base = import.meta.env.BASE_URL
const widths = [480, 800, 1280, 2048]

export const photo = (name: string, w = 1280, ext: 'webp' | 'avif' = 'webp') => `${base}photos/${name}-${w}.${ext}`
const set = (name: string, ext: 'webp' | 'avif') => widths.map((w) => `${photo(name, w, ext)} ${w}w`).join(', ')

type Props = {
  name: string
  alt: string
  sizes?: string
  className?: string
  priority?: boolean
}

export function Img({ name, alt, sizes = '100vw', className = '', priority }: Props) {
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={set(name, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set(name, 'webp')} sizes={sizes} />
      <img
        src={photo(name)}
        alt={alt}
        width={2048}
        height={1536}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable={false}
        className={className}
      />
    </picture>
  )
}
