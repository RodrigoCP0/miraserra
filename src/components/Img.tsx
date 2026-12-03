import type { ImgHTMLAttributes } from 'react'

const base = import.meta.env.BASE_URL
const widths = [480, 800, 1280, 2048]

export const imgUrl = (name: string, w = 1280) => `${base}img/${name}-${w}.webp`
export const srcSet = (name: string) => widths.map((w) => `${imgUrl(name, w)} ${w}w`).join(', ')

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & { name: string; alt: string; priority?: boolean }

export function Img({ name, alt, priority, sizes = '100vw', className, ...rest }: Props) {
  return (
    <img
      src={imgUrl(name)}
      srcSet={srcSet(name)}
      sizes={sizes}
      alt={alt}
      width={2048}
      height={1536}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      draggable={false}
      className={className}
      {...rest}
    />
  )
}
