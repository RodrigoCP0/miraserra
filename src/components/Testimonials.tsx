import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import { Arrow, Eyebrow } from './ui'
import { ease } from '../lib/intro'
import { pad } from '../lib/format'

const items = [
  { quote: 'Disseram-me tudo sobre o carro antes de eu perguntar. Fui buscá-lo a Viseu e vim pela serra só para o sentir.', name: 'Ricardo M.', place: 'Porto', car: 'BMW M4 Competition' },
  { quote: 'Sem pressão, sem truques. Fiz o test drive, pensei uma semana e o carro ainda lá estava à minha espera.', name: 'Ana S.', place: 'Coimbra', car: 'Volkswagen Golf GTI' },
  { quote: 'Trataram da retoma, do financiamento e da papelada. Eu só tive de escolher a música para a viagem.', name: 'Tiago F.', place: 'Viseu', car: 'Audi RS3 Sedan' },
  { quote: 'Já comprei dois carros na MiraSerra. O segundo foi por telefone, porque confio no que me dizem.', name: 'Marta L.', place: 'Lisboa', car: 'Golf GTI Clubsport' },
  { quote: 'O carro vinha melhor do que nas fotos. Isso já diz muito sobre quem o vende.', name: 'João P.', place: 'Guarda', car: 'BMW M4' },
]

const DURATION = 7000

export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1])
  const [paused, setPaused] = useState(false)
  const go = useCallback((d: number) => setState(([i]) => [(i + d + items.length) % items.length, d]), [])

  useEffect(() => {
    if (paused) return
    const t = window.setTimeout(() => go(1), DURATION)
    return () => window.clearTimeout(t)
  }, [index, paused, go])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1)
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1)
  }

  const t = items[index]
  return (
    <section
      className="relative overflow-hidden border-y border-white/10 bg-ink-2 py-16 md:py-24"
      aria-roledescription="carrossel"
      aria-label="Testemunhos de clientes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="shell relative">
        <div className="flex items-end justify-between gap-6">
          <Eyebrow>Quem já levou</Eyebrow>
          <p className="display tabular text-sm text-white/70" aria-live="polite">
            <span className="text-white">{pad(index + 1)}</span> / {pad(items.length)}
          </p>
        </div>
        <div className="relative mt-10 min-h-[400px] sm:min-h-[340px] md:mt-12 md:min-h-[320px]">
          <AnimatePresence mode="popLayout" custom={dir} initial={false}>
            <motion.figure
              key={index}
              custom={dir}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={onDragEnd}
              className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
              data-cursor="Arrasta"
              variants={{
                enter: (d: number) => ({ x: d * 80, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: d * -80, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.8, ease }}
            >
              <blockquote className="display max-w-5xl text-[clamp(1.75rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.035em]">
                <span className="text-sun">“</span>
                {t.quote}
                <span className="text-sun">”</span>
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="flex size-12 items-center justify-center rounded-full bg-sun font-semibold text-ink">{t.name.charAt(0)}</span>
                <span>
                  <span className="block font-semibold">{t.name} · {t.place}</span>
                  <span className="block text-sm text-mist">Comprou um {t.car}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex items-center gap-6">
          <div className="flex flex-1 gap-2" role="tablist" aria-label="Escolher testemunho">
            {items.map((it, i) => (
              <button
                key={it.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Testemunho ${i + 1}: ${it.name}`}
                onClick={() => setState([i, i > index ? 1 : -1])}
                className="relative h-8 flex-1"
              >
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden bg-white/15">
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-0 origin-left bg-sun"
                      initial={{ scaleX: paused ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: paused ? 0 : DURATION / 1000, ease: 'linear' }}
                    />
                  )}
                  {i < index && <span className="absolute inset-0 bg-white/40" />}
                </span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Testemunho anterior" className="flex size-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-sun hover:bg-sun hover:text-ink">
              <Arrow className="size-4 rotate-180" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Testemunho seguinte" className="flex size-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-sun hover:bg-sun hover:text-ink">
              <Arrow className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
