import { useEffect, useId, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import { VERTICAL } from '../lib/brand'
import { ease, easeQuart } from '../lib/intro'
import { prefersReduced } from '../lib/scroll'

const { w, h, parts, carCenter } = VERTICAL
const carPart = parts[0]
const outlines = parts.slice(1, 10)
const mPart = parts[10]
const letters = parts.slice(11)

export function Loader({ onDone }: { onDone: () => void }) {
  const id = useId().replace(/:/g, '')
  const [leaving, setLeaving] = useState(false)
  const reduced = prefersReduced()
  const count = useMotionValue(0)
  const label = useTransform(count, (v) => String(Math.round(v)).padStart(3, '0'))

  useEffect(() => {
    const total = reduced ? 0.5 : 2.05
    const c = animate(count, 100, { duration: total, ease: [0.45, 0, 0.2, 1] })
    const t = window.setTimeout(() => setLeaving(true), total * 1000 + 150)
    return () => {
      c.stop()
      window.clearTimeout(t)
    }
  }, [count, reduced])

  const d = (s: number) => (reduced ? 0 : s)

  return (
    <motion.div
      role="status"
      aria-label="A carregar MiraSerra"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      initial={{ y: 0 }}
      animate={leaving ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: reduced ? 0.3 : 0.9, ease: easeQuart }}
      onAnimationComplete={() => leaving && onDone()}
    >
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-sun" />
      <motion.svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-[min(62vw,360px)] overflow-visible"
        aria-hidden="true"
        animate={leaving ? { y: -40, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease }}
      >
        <defs>
          <mask id={`car${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
            <path d={carPart.d} fill="#fff" />
          </mask>
        </defs>
        <motion.path
          d={carCenter}
          fill="none"
          stroke="#FFD523"
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
          mask={`url(#car${id})`}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ pathLength: { duration: d(1.15), delay: d(0.75), ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.01, delay: d(0.75) } }}
        />
        {outlines.map((p, i) => (
          <path key={i} d={p.d} fill={p.fill} stroke={p.stroke} strokeWidth={p.sw} strokeLinejoin="round" fillRule={p.rule as 'nonzero'} />
        ))}
        <motion.path
          d={mPart.d}
          stroke="#FFD523"
          strokeWidth={1.4}
          strokeLinejoin="round"
          initial={{ pathLength: 0, fillOpacity: 0, strokeOpacity: 1 }}
          animate={{ pathLength: 1, fillOpacity: 1, strokeOpacity: 0 }}
          fill="#FFD523"
          transition={{
            pathLength: { duration: d(0.9), ease: [0.65, 0, 0.35, 1] },
            fillOpacity: { duration: d(0.45), delay: d(0.7) },
            strokeOpacity: { duration: d(0.3), delay: d(1.2) },
          }}
        />
        {letters.map((p, i) => (
          <motion.path
            key={i}
            d={p.d}
            fill={p.fill}
            fillRule={p.rule as 'nonzero'}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: d(0.6), delay: d(1.35 + i * 0.06), ease }}
          />
        ))}
      </motion.svg>
      <motion.p
        className="eyebrow mt-10 text-sun"
        initial={{ opacity: 0, y: 8 }}
        animate={leaving ? { opacity: 0 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: leaving ? 0 : d(1.8), ease }}
      >
        Stand automóvel
      </motion.p>
      <div className="absolute bottom-8 left-0 right-0 shell flex items-end justify-between text-mist">
        <span className="eyebrow">Viseu</span>
        <motion.span className="display tabular text-4xl text-white md:text-6xl">{label}</motion.span>
      </div>
    </motion.div>
  )
}
