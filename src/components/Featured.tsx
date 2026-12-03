import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Img } from './Img'
import { Arrow, Eyebrow } from './ui'
import { featured as car } from '../lib/cars'
import { int, one } from '../lib/format'
import { loadGsap, prefersReduced } from '../lib/scroll'

const stats = [
  { key: 'hp', value: car.hp, unit: 'cv', label: 'Potência', fmt: (v: number) => int(v) },
  { key: 'accel', value: car.accel, unit: 's', label: '0–100 km/h', fmt: (v: number) => one(v) },
  { key: 'km', value: car.km, unit: 'km', label: 'Quilómetros', fmt: (v: number) => int(Math.round(v / 100) * 100) },
]

export function Featured() {
  const root = useRef<HTMLElement>(null)
  const reduced = prefersReduced()

  useLayoutEffect(() => {
    const el = root.current
    if (!el || reduced) return
    let cancelled = false
    let cleanup = () => {}
    loadGsap().then(({ gsap, ScrollTrigger }) => {
    if (cancelled) return
    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray<HTMLElement>('[data-slide]')
      const imgs = gsap.utils.toArray<HTMLElement>('[data-slide-img]')
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]')
      const nums = gsap.utils.toArray<HTMLElement>('[data-num]')
      const bar = el.querySelector<HTMLElement>('[data-bar]')
      let active = -1

      gsap.set(slides.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' })
      gsap.set(imgs.slice(1), { scale: 1.25, yPercent: 8 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el.querySelector('[data-pin]'),
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.8}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          const p = tl.progress()
          const k = Math.min(1, p / 0.55)
          const e = 1 - Math.pow(1 - k, 3)
          nums.forEach((n, i) => {
            const s = stats[i]
            n.textContent = s.fmt(s.value * e)
          })
          if (bar) bar.style.transform = `scaleX(${p})`
          const idx = Math.max(0, Math.min(slides.length - 1, Math.floor(tl.time() + 0.05)))
          if (idx !== active) {
            active = idx
            steps.forEach((s, i) => s.toggleAttribute('data-active', i === idx))
          }
        },
      })
      slides.forEach((s, i) => {
        if (i === 0) {
          tl.to(imgs[0], { scale: 1.12, duration: 1 }, 0)
          return
        }
        tl.to(s, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' }, i - 0.5)
        tl.to(imgs[i], { scale: 1.02, yPercent: 0, duration: 1.4, ease: 'power2.out' }, i - 0.5)
      })
      tl.to({}, { duration: 0.3 })
    }, el)
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    const pics = el.querySelectorAll('img')
    pics.forEach((im) => !im.complete && im.addEventListener('load', refresh, { once: true }))
    cleanup = () => {
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
    })
    return () => {
      cancelled = true
      cleanup()
    }
  }, [reduced])

  if (reduced) {
    return (
      <section className="bg-ink py-24" aria-labelledby="featured-title">
        <div className="shell">
          <Eyebrow>Destaque do mês</Eyebrow>
          <h2 id="featured-title" className="display mt-6 text-[clamp(2.6rem,7vw,6.5rem)]">{car.brand} {car.model}</h2>
          <p className="mt-3 text-mist">{car.color} · {car.year}</p>
          <div className="mt-10 grid grid-cols-2 gap-2">
            {car.images.map((im) => (
              <Img key={im.name} name={im.name} alt={im.alt} sizes="50vw" className="aspect-[4/3] w-full object-cover" />
            ))}
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.key}>
                <dt className="eyebrow text-mist">{s.label}</dt>
                <dd className="display mt-2 text-5xl">{s.fmt(s.value)} <span className="text-2xl text-sun">{s.unit}</span></dd>
              </div>
            ))}
          </dl>
          <Link to={`/stock/${car.id}`} className="mt-10 inline-flex items-center gap-3 font-semibold text-sun">Ver este carro <Arrow /></Link>
        </div>
      </section>
    )
  }

  return (
    <section ref={root} className="relative bg-ink" aria-labelledby="featured-title">
      <div data-pin className="relative h-svh overflow-hidden">
        {car.images.map((im, i) => (
          <div key={im.name} data-slide className="absolute inset-0 overflow-hidden" style={{ zIndex: i }}>
            <div data-slide-img className="absolute inset-0 will-change-transform">
              <Img name={im.name} alt={im.alt} sizes="100vw" className="size-full object-cover" />
            </div>
          </div>
        ))}
        <div aria-hidden className="absolute inset-0 z-10 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
        <div aria-hidden className="absolute inset-0 z-10 bg-gradient-to-r from-ink/90 via-ink/30 to-transparent" />

        <div className="shell relative z-20 flex h-full flex-col justify-between pb-8 pt-28 md:pb-12 md:pt-36">
          <div className="flex items-start justify-between gap-6">
            <div>
              <Eyebrow>Destaque do mês</Eyebrow>
              <h2 id="featured-title" className="display mt-5 text-[clamp(2.6rem,8vw,8rem)]">
                {car.brand} <br className="hidden md:block" />
                {car.model}
              </h2>
              <p className="mt-4 text-lg text-white/75">{car.color} · {car.year} · {car.version}</p>
            </div>
            <ol className="hidden flex-col items-end gap-3 pt-2 md:flex" aria-label="Fotografias">
              {car.images.map((im, i) => (
                <li key={im.name} data-step data-active={i === 0 ? '' : undefined} className="group flex items-center gap-3 text-white/75 transition-colors duration-500 data-[active]:text-white">
                  <span className="eyebrow text-[0.65rem]">{im.label}</span>
                  <span className="tabular text-xs">{String(i + 1).padStart(2, '0')}</span>
                  <span className="h-px w-6 bg-current transition-all duration-500 group-data-[active]:w-12 group-data-[active]:bg-sun" />
                </li>
              ))}
            </ol>
          </div>

          <div>
            <dl className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6 md:gap-10 md:pt-8">
              {stats.map((s) => (
                <div key={s.key}>
                  <dt className="eyebrow text-[0.6rem] text-mist md:text-[0.72rem]">{s.label}</dt>
                  <dd className="display tabular mt-2 whitespace-nowrap text-[clamp(1.55rem,6.4vw,6.2rem)] leading-none">
                    <span data-num>0</span>
                    <span className="ml-1 text-[0.36em] text-sun md:ml-2">{s.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex items-center justify-between gap-6 md:mt-10">
              <div className="relative h-[2px] flex-1 bg-white/15">
                <div data-bar className="absolute inset-0 origin-left scale-x-0 bg-sun" />
              </div>
              <Link to={`/stock/${car.id}`} className="group inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] hover:text-sun" data-cursor="Ver">
                Ver este carro <Arrow className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
