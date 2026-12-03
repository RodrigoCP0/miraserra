import { HORIZONTAL, VERTICAL } from '../lib/brand'

const base = import.meta.env.BASE_URL

export function LogoHorizontal({ className = '' }: { className?: string }) {
  return (
    <img
      src={`${base}brand/miraserra-horizontal.svg`}
      alt="MiraSerra"
      width={HORIZONTAL.w}
      height={HORIZONTAL.h}
      className={`h-auto ${className}`}
      draggable={false}
    />
  )
}

export function LogoVertical({ className = '' }: { className?: string }) {
  return (
    <img
      src={`${base}brand/miraserra-vertical.svg`}
      alt="MiraSerra"
      width={VERTICAL.w}
      height={VERTICAL.h}
      loading="lazy"
      className={`h-auto ${className}`}
      draggable={false}
    />
  )
}

const BOX = '420 0 492 116'

export function CarLine({ className = '', draw = false }: { className?: string; draw?: boolean }) {
  return (
    <svg viewBox={BOX} className={className} fill="none" aria-hidden="true" focusable="false">
      <path
        d={HORIZONTAL.carCenter}
        pathLength={1}
        stroke="#FFD523"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className={draw ? 'carline-draw' : undefined}
      />
    </svg>
  )
}

export function CarDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`wrap flex items-end gap-2 ${className}`} aria-hidden="true">
      <span className="mb-px h-[2px] flex-1 bg-sun" />
      <CarLine className="-ml-2 h-auto w-[160px] shrink-0 lg:w-[220px]" />
    </div>
  )
}
