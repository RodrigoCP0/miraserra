import { useId } from 'react'
import { motion } from 'motion/react'
import { HORIZONTAL, VERTICAL } from '../lib/brand'

const base = import.meta.env.BASE_URL

export function LogoHorizontal({ className = '', ...rest }: { className?: string; style?: React.CSSProperties }) {
  return (
    <img
      src={`${base}brand/miraserra-horizontal.svg`}
      alt="MiraSerra"
      width={HORIZONTAL.w}
      height={HORIZONTAL.h}
      className={`block h-auto select-none ${className}`}
      draggable={false}
      {...rest}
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
      className={`block h-auto select-none ${className}`}
      draggable={false}
    />
  )
}

export function Symbol({ className = '', title }: { className?: string; title?: string }) {
  return (
    <img
      src={`${base}brand/miraserra-simbolo.svg`}
      alt={title ?? ''}
      aria-hidden={title ? undefined : true}
      width={307}
      height={177}
      className={`block h-auto select-none ${className}`}
      draggable={false}
    />
  )
}

const car = HORIZONTAL.parts[5]
const CAR_BOX = { x: 420, y: 0, w: 492, h: 116 }

type CarLineProps = {
  className?: string
  color?: string
  duration?: number
  delay?: number
  inView?: boolean
  loop?: boolean
  animate?: boolean
}

export function CarLine({ className = '', color = '#FFD523', duration = 1.6, delay = 0, inView = false, loop = false, animate = true }: CarLineProps) {
  const id = useId().replace(/:/g, '')
  const draw = { pathLength: 1, opacity: 1 }
  const hidden = { pathLength: 0, opacity: 0 }
  const transition = loop
    ? { duration, delay, ease: [0.65, 0, 0.35, 1] as const, repeat: Infinity, repeatType: 'reverse' as const, repeatDelay: 0.6 }
    : { pathLength: { duration, delay, ease: [0.65, 0, 0.35, 1] as const }, opacity: { duration: 0.01, delay } }
  return (
    <svg viewBox={`${CAR_BOX.x} ${CAR_BOX.y} ${CAR_BOX.w} ${CAR_BOX.h}`} className={className} aria-hidden="true" fill="none">
      <defs>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x={CAR_BOX.x} y={CAR_BOX.y} width={CAR_BOX.w} height={CAR_BOX.h}>
          <path d={car.d} fill="#fff" />
        </mask>
      </defs>
      {animate ? (
        <motion.path
          d={HORIZONTAL.carCenter}
          stroke={color}
          strokeWidth={16}
          strokeLinecap="round"
          strokeLinejoin="round"
          mask={`url(#m${id})`}
          initial={hidden}
          {...(inView ? { whileInView: draw, viewport: { once: !loop, margin: '-10%' } } : { animate: draw })}
          transition={transition}
        />
      ) : (
        <path d={car.d} fill={color} />
      )}
    </svg>
  )
}
