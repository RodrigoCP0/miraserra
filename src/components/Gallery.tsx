import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import { Img } from './Img'
import { Arrow } from './ui'
import type { Car } from '../lib/cars'
import { pad } from '../lib/format'
import { ease, easeQuart } from '../lib/intro'
import { lockScroll } from '../lib/scroll'

function Track({ car, index, setIndex, fit, priority }: { car: Car; index: number; setIndex: (i: number) => void; fit: 'cover' | 'contain'; priority?: boolean }) {
  const n = car.images.length
  const onDragEnd = (_: unknown, info: PanInfo) => {
    const w = window.innerWidth
    if (info.offset.x < -w * 0.12 || info.velocity.x < -500) setIndex(Math.min(n - 1, index + 1))
    else if (info.offset.x > w * 0.12 || info.velocity.x > 500) setIndex(Math.max(0, index - 1))
  }
  return (
    <motion.div
      className="flex h-full touch-pan-y"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.35}
      onDragEnd={onDragEnd}
      animate={{ x: `${-index * 100}%` }}
      transition={{ duration: 0.9, ease: easeQuart }}
      data-cursor="Arrasta"
    >
      {car.images.map((im, i) => (
        <div key={im.name} className="relative h-full w-full shrink-0 overflow-hidden" aria-hidden={i !== index} role="group" aria-roledescription="fotografia" aria-label={`${i + 1} de ${n}: ${im.label}`}>
          <motion.div className="size-full" animate={{ scale: i === index ? 1 : 1.12 }} transition={{ duration: 1.2, ease }}>
            <Img name={im.name} alt={im.alt} priority={priority && i === 0} sizes="100vw" className={`size-full ${fit === 'cover' ? 'object-cover' : 'object-contain'}`} />
          </motion.div>
        </div>
      ))}
    </motion.div>
  )
}

export function Gallery({ car }: { car: Car }) {
  const [index, setIndex] = useState(0)
  const [full, setFull] = useState(false)
  const n = car.images.length
  const go = useCallback((d: number) => setIndex((i) => (i + d + n) % n), [n])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'Escape') setFull(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  useEffect(() => {
    if (!full) return
    lockScroll(true)
    return () => lockScroll(false)
  }, [full])

  const controls = (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => go(-1)} aria-label="Fotografia anterior" className="flex size-12 items-center justify-center rounded-full border border-white/25 bg-ink/40 backdrop-blur-md transition-colors hover:border-sun hover:bg-sun hover:text-ink">
        <Arrow className="size-4 rotate-180" />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Fotografia seguinte" className="flex size-12 items-center justify-center rounded-full border border-white/25 bg-ink/40 backdrop-blur-md transition-colors hover:border-sun hover:bg-sun hover:text-ink">
        <Arrow className="size-4" />
      </button>
    </div>
  )

  return (
    <>
      <section className="relative h-[88svh] min-h-[520px] overflow-hidden bg-ink md:h-svh" aria-roledescription="galeria" aria-label={`Fotografias do ${car.brand} ${car.model}`}>
        <Track car={car} index={index} setIndex={setIndex} fit="cover" priority />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/50" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0">
          <div className="shell">
            <p className="eyebrow text-sun">{car.brand} · {car.color}</p>
            <p className="display mt-2 text-3xl md:text-5xl">{car.model}</p>
          </div>
          <div className="shell pointer-events-auto mt-6 flex items-end justify-between gap-6 border-t border-white/15 pb-8 pt-6 md:pb-12">
            <div className="flex items-end gap-6">
              <p className="display tabular text-5xl md:text-7xl" aria-live="polite">
                {pad(index + 1)}
                <span className="text-xl text-white/40 md:text-2xl"> / {pad(n)}</span>
              </p>
              <div className="hidden gap-2 pb-2 md:flex">
                {car.images.map((im, i) => (
                  <button key={im.name} type="button" onClick={() => setIndex(i)} aria-label={`Ver fotografia ${i + 1}: ${im.label}`} aria-current={i === index} className={`relative h-14 w-20 overflow-hidden transition-opacity ${i === index ? 'opacity-100' : 'opacity-45 hover:opacity-80'}`}>
                    <Img name={im.name} alt="" sizes="80px" className="size-full object-cover" />
                    {i === index && <motion.span layoutId="thumb" className="absolute inset-x-0 bottom-0 h-[3px] bg-sun" />}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setFull(true)} className="mr-2 hidden h-12 items-center gap-2 rounded-full border border-white/25 bg-ink/40 px-5 text-xs font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition-colors hover:border-sun hover:text-sun sm:flex">
                Ecrã inteiro
              </button>
              {controls}
            </div>
          </div>
        </div>
      </section>
      <AnimatePresence>
        {full && (
          <motion.div role="dialog" aria-modal="true" aria-label="Galeria em ecrã inteiro" className="fixed inset-0 z-[96] bg-ink" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.8, ease: easeQuart }}>
            <Track car={car} index={index} setIndex={setIndex} fit="contain" />
            <div className="absolute inset-x-0 top-0 shell flex items-center justify-between py-6">
              <p className="eyebrow text-mist">{car.images[index].label} · {pad(index + 1)} / {pad(n)}</p>
              <button type="button" autoFocus onClick={() => setFull(false)} className="flex h-12 items-center gap-3 rounded-full border border-white/25 px-5 text-xs font-semibold uppercase tracking-[0.14em] hover:border-sun hover:text-sun">
                Fechar <span aria-hidden className="text-lg leading-none">×</span>
              </button>
            </div>
            <div className="absolute bottom-6 right-0 shell flex justify-end">{controls}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
