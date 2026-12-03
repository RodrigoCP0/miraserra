import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'

const TEXT = 'DESPORTIVOS · SEMINOVOS · SELECIONADOS · VISEU ·'

export function Marquee() {
  const ref = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()
  const v = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 })
  const skew = useTransform(v, [-2500, 0, 2500], [4, 0, -4], { clamp: true })
  const items = Array.from({ length: 4 })
  return (
    <section id="marquee" ref={ref} aria-label="Desportivos, seminovos, selecionados, Viseu" className="relative z-10 overflow-hidden bg-ink py-10 md:py-16">
      <div className="-rotate-2 scale-105 bg-sun py-4 text-ink md:py-6">
        <motion.div style={{ skewX: skew }} aria-hidden>
          <div className="flex w-max animate-marquee whitespace-nowrap">
            {items.map((_, i) => (
              <span key={i} className="display px-4 text-[clamp(2.4rem,7vw,6.5rem)] leading-none">
                {TEXT}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="mt-1 rotate-1 scale-105 border-y border-white/10 py-3 text-white/75 md:py-4">
        <div className="flex w-max animate-marquee-rev whitespace-nowrap" aria-hidden>
          {items.map((_, i) => (
            <span key={i} className="eyebrow px-6 text-sm md:text-base">
              Revistos · Garantidos · Financiamento à medida · Retoma do teu carro · Entrega em todo o país ·
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
