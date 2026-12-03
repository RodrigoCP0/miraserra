import { useEffect } from 'react'
import { motion } from 'motion/react'
import { CarLine } from '../components/Brand'
import { Arrow, Button } from '../components/ui'
import { ease } from '../lib/intro'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Página não encontrada · MiraSerra'
  }, [])
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-ink pb-20 pt-32" aria-labelledby="nf-title">
      <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-[3vw] opacity-90">
        {[0, 1, 2, 3].map((i) => (
          <CarLine key={i} className="ml-[-6vw] w-[112vw] md:ml-[8vw] md:w-[90vw]" color={i === 1 ? '#FFD523' : 'rgba(255,255,255,0.07)'} duration={2.4} delay={0.3 + i * 0.25} loop={i === 1} />
        ))}
      </div>
      <div className="shell relative">
        <motion.p className="display tabular text-[clamp(7rem,30vw,26rem)] leading-[0.8] text-white/90" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease }}>
          4<span className="text-sun">0</span>4
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease }}>
          <h1 id="nf-title" className="display mt-6 text-[clamp(2rem,5vw,4.5rem)]">Saíste da estrada.</h1>
          <p className="mt-4 max-w-md text-lg text-white/70">Esta página não existe ou o carro já foi vendido. Acontece aos melhores.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/">Voltar ao início <Arrow /></Button>
            <Button to="/stock" variant="ghost">Ver stock</Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
