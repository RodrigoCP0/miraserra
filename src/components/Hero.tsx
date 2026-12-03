import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Img } from './Img'
import { Arrow, Button } from './ui'
import { ease, useIntro } from '../lib/intro'
import { featured } from '../lib/cars'
import { scrollToEl } from '../lib/scroll'

const line1 = 'Carros com'
const line2 = 'caráter.'

function Chars({ text, start, ready, className = '' }: { text: string; start: number; ready: boolean; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`} aria-hidden>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block will-change-transform"
          initial={{ y: '110%', rotate: 8 }}
          animate={ready ? { y: '0%', rotate: 0 } : undefined}
          transition={{ duration: 1.1, delay: start + i * 0.04, ease }}
          style={{ originX: 0, originY: 1 }}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </span>
  )
}

export function Hero() {
  const { ready } = useIntro()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-45%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative h-svh min-h-[620px] overflow-hidden bg-ink" aria-labelledby="hero-title">
      <motion.div className="absolute inset-x-0 top-0 h-[56%] overflow-hidden sm:h-[66%] md:inset-0 md:h-full md:overflow-visible" style={{ y, scale }}>
        <div className="absolute inset-0 animate-kenburns">
          <Img name="m4y-hero" priority sizes="100vw" alt="BMW M4 Competition Austin Yellow parado numa estrada de serra, com Viseu ao fundo" className="size-full object-cover object-[28%_72%] sm:object-[40%_65%] md:object-[50%_62%]" />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent md:hidden" />
      </motion.div>
      <div aria-hidden className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/70 to-transparent" />
      <div aria-hidden className="absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-ink/90 via-ink/55 to-transparent md:block" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-ink from-35% via-ink/70 to-transparent md:h-[48%] md:from-0% md:via-ink/40" />

      <motion.div className="shell relative flex h-full flex-col justify-end pb-10 sm:pb-[max(6rem,14vh)]" style={{ y: textY, opacity: fade }}>
        <motion.p className="eyebrow mb-6 flex items-center gap-3 text-sun md:mb-8" initial={{ opacity: 0, x: -20 }} animate={ready ? { opacity: 1, x: 0 } : undefined} transition={{ duration: 1, delay: 0.15, ease }}>
          <span className="h-px w-10 bg-sun" /> Stand automóvel · Viseu
        </motion.p>
        <h1 id="hero-title" className="display text-[clamp(3.4rem,13.2vw,13.5rem)]" aria-label="Carros com caráter.">
          <Chars text={line1} start={0.25} ready={ready} />
          <Chars text={line2} start={0.25 + line1.length * 0.04} ready={ready} className="text-sun" />
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:mt-12 lg:flex-row lg:items-end lg:justify-between">
          <motion.p className="max-w-md text-lg leading-relaxed text-white/80 md:text-xl" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, delay: 0.9, ease }}>
            Desportivos seminovos, escolhidos um a um. Revistos, garantidos e prontos para a estrada.
          </motion.p>
          <motion.div className="flex flex-wrap gap-3" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, delay: 1.05, ease }}>
            <Button to="/stock">
              Ver stock <Arrow />
            </Button>
            <Button to="/test-drive" variant="ghost">
              Marca test drive
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => scrollToEl('#marquee', 0)}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-white/70 hover:text-sun md:flex"
        aria-label="Descer para o conteúdo"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <span className="eyebrow text-[0.62rem]">Desce</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-1/3 animate-scrolldot bg-sun" />
        </span>
      </motion.button>

      <motion.div className="absolute bottom-6 right-[clamp(1.25rem,4vw,4rem)] hidden text-right lg:block" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ duration: 1, delay: 1.5 }}>
        <p className="eyebrow text-[0.62rem] text-mist">Na foto</p>
        <p className="mt-1 text-sm font-semibold">{featured.brand} {featured.model} · {featured.color}</p>
      </motion.div>
    </section>
  )
}
