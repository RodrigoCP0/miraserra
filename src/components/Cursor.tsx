import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'

export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [state, setState] = useState<{ hover: boolean; label: string | null; down: boolean; hidden: boolean }>({ hover: false, label: null, down: false, hidden: true })
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(mq.matches && !rm.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as HTMLElement | null
      const el = t?.closest<HTMLElement>('a, button, [data-cursor], label, select, input[type="range"], [role="button"]')
      const label = t?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? null
      const textInput = t?.closest('input:not([type="range"]):not([type="checkbox"]):not([type="radio"]), textarea')
      setState((s) => {
        const next = { ...s, hover: !!el, label, hidden: !!textInput }
        return next.hover === s.hover && next.label === s.label && next.hidden === s.hidden ? s : next
      })
    }
    const down = () => setState((s) => ({ ...s, down: true }))
    const up = () => setState((s) => ({ ...s, down: false }))
    const leave = () => setState((s) => ({ ...s, hidden: true }))
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  const size = state.label ? 96 : state.hover ? 56 : 34
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[110]">
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${state.label ? 'bg-sun' : 'border border-white/60'} ${state.hover && !state.label ? 'border-sun bg-sun/10' : ''}`}
          animate={{ width: size, height: size, opacity: state.hidden ? 0 : 1, scale: state.down ? 0.85 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          <AnimatePresence>
            {state.label && (
              <motion.span key={state.label} className="eyebrow text-[0.62rem] text-ink" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}>
                {state.label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <motion.div className="absolute left-0 top-0" style={{ x, y }}>
        <motion.div className="size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun" animate={{ opacity: state.hidden || state.label ? 0 : 1 }} />
      </motion.div>
    </div>
  )
}
