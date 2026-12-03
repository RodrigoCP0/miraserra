import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { Marquee } from '../components/Marquee'
import { Featured } from '../components/Featured'
import { Why } from '../components/Why'
import { Testimonials } from '../components/Testimonials'
import { ContactBlock } from '../components/Contact'
import { CarCard } from '../components/CarCard'
import { Arrow, Button, Reveal, SectionTitle } from '../components/ui'
import { CarLine } from '../components/Brand'
import { cars } from '../lib/cars'
import { scrollToEl } from '../lib/scroll'

const latest = [...cars].sort((a, b) => b.added - a.added).slice(1, 4)

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const t = window.setTimeout(() => scrollToEl(hash), 900)
    return () => window.clearTimeout(t)
  }, [hash])

  return (
    <>
      <Hero />
      <Marquee />
      <Featured />
      <section className="bg-ink py-16 md:py-24" aria-labelledby="stock-title">
        <div className="shell">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <SectionTitle eyebrow="Acabados de chegar" title="Em stock agora." accent={['agora.']} id="stock-title" />
            <Reveal>
              <Button to="/stock" variant="ghost">
                Ver os {cars.length} carros <Arrow />
              </Button>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
            {latest.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.06}>
                <CarCard car={c} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Why />
      <section className="relative overflow-hidden bg-sun py-16 text-ink md:py-24" aria-label="Retoma">
        <CarLine color="#231F20" inView className="pointer-events-none absolute -right-[8%] top-1/2 w-[70%] -translate-y-1/2 opacity-[0.14] md:w-[52%]" duration={1.4} />
        <div className="shell relative flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <Reveal>
            <p className="eyebrow">Retoma</p>
            <p className="display mt-4 max-w-3xl text-[clamp(2.2rem,5.6vw,5rem)]">O teu carro vale mais do que pensas.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <Button to="/contactos" variant="dark">
              Avaliar o meu carro <Arrow />
            </Button>
          </Reveal>
        </div>
      </section>
      <Testimonials />
      <ContactBlock />
    </>
  )
}
