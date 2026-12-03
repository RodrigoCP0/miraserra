import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Gallery } from '../components/Gallery'
import { Finance } from '../components/Finance'
import { CarCard } from '../components/CarCard'
import { Arrow, Button, Eyebrow, Reveal, SplitWords } from '../components/ui'
import { cars, getCar } from '../lib/cars'
import { int, km, money, monthly, one } from '../lib/format'
import NotFound from './NotFound'

export default function CarPage() {
  const { id } = useParams()
  const car = getCar(id)

  useEffect(() => {
    if (car) document.title = `${car.brand} ${car.model} ${car.color} · MiraSerra`
  }, [car])

  if (!car) return <NotFound />

  const others = cars.filter((c) => c.id !== car.id).sort((a, b) => Math.abs(a.price - car.price) - Math.abs(b.price - car.price)).slice(0, 3)
  const specs: [string, string][] = [
    ['Ano', `${car.month} ${car.year}`],
    ['Quilómetros', km(car.km)],
    ['Combustível', car.fuel],
    ['Potência', `${int(car.hp)} cv`],
    ['Binário', `${int(car.torque)} Nm`],
    ['0–100 km/h', `${one(car.accel)} s`],
    ['Velocidade máxima', `${car.top} km/h`],
    ['Motor', car.engine],
    ['Caixa', car.transmission],
    ['Tração', car.drive],
    ['Cor', car.color],
    ['Portas / Lugares', `${car.doors} / ${car.seats}`],
    ['Consumo combinado', `${one(car.consumption)} l/100 km`],
    ['Donos anteriores', String(car.owners)],
    ['Garantia', `${car.warranty} meses`],
  ]
  const from = monthly(car.price * 0.8, 120)

  return (
    <>
      <Gallery car={car} />

      <section className="bg-ink pb-20 pt-14 md:pb-28 md:pt-20" aria-labelledby="car-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Eyebrow>{car.brand} · {car.version}</Eyebrow>
            <h1 id="car-title" className="display mt-6 text-[clamp(3rem,9vw,8.5rem)]">
              <SplitWords text={car.model} />
            </h1>
            <Reveal delay={0.2}>
              <p className="mt-6 text-xl text-white/80 md:text-2xl">{car.tagline}</p>
              <p className="mt-6 max-w-2xl leading-relaxed text-white/65">{car.description}</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-4 lg:pt-10" delay={0.15}>
            <div className="border-t-[3px] border-sun bg-ink-2 p-7 md:p-8">
              <p className="eyebrow text-mist">Preço</p>
              <p className="display mt-3 text-5xl md:text-6xl">{money(car.price)}</p>
              <p className="mt-2 text-sm text-white/60">ou desde <span className="font-semibold text-sun">{money(Math.ceil(from))}/mês</span>*</p>
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div><dt className="text-xs text-mist">Ano</dt><dd className="mt-1 font-semibold">{car.year}</dd></div>
                <div><dt className="text-xs text-mist">Km</dt><dd className="mt-1 font-semibold">{int(car.km)}</dd></div>
                <div><dt className="text-xs text-mist">Potência</dt><dd className="mt-1 font-semibold">{car.hp} cv</dd></div>
              </dl>
              <div className="mt-8 flex flex-col gap-3">
                <Button to={`/test-drive?carro=${car.id}`}>Marca test drive <Arrow /></Button>
                <Button href="tel:+351232000000" variant="ghost">Ligar +351 232 000 000</Button>
              </div>
              <p className="mt-5 text-xs text-white/40">*Com 20% de entrada, 120 meses, TAN 7,9%. Simulação indicativa.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink py-20 md:py-28" aria-labelledby="specs-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Ficha técnica</Eyebrow>
            <h2 id="specs-title" className="display mt-6 text-5xl md:text-6xl">Os números.</h2>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { v: int(car.hp), u: 'cv' },
                { v: one(car.accel), u: 's' },
                { v: car.top, u: 'km/h' },
              ].map((s) => (
                <div key={s.u} className="border-l-2 border-sun pl-3">
                  <p className="display tabular text-3xl">{s.v}</p>
                  <p className="text-xs text-mist">{s.u}</p>
                </div>
              ))}
            </div>
          </div>
          <dl className="grid sm:grid-cols-2 lg:col-span-8 lg:gap-x-10">
            {specs.map(([k, v], i) => (
              <Reveal key={k} y={16} delay={Math.min(i, 8) * 0.03} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-4">
                <dt className="text-white/55">{k}</dt>
                <dd className="text-right font-semibold">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ink pb-20 md:pb-28" aria-labelledby="equip-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Equipamento</Eyebrow>
            <h2 id="equip-title" className="display mt-6 text-5xl md:text-6xl">O que traz.</h2>
          </div>
          <ul className="flex flex-wrap content-start gap-2 lg:col-span-8">
            {car.equipment.map((e) => (
              <li key={e} className="border border-white/15 px-4 py-2.5 text-sm">{e}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink py-20 md:py-28" aria-labelledby="fin-title">
        <div className="shell">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Simulador de financiamento</Eyebrow>
              <h2 id="fin-title" className="display mt-6 text-5xl md:text-7xl">Faz as contas.</h2>
            </div>
            <p className="max-w-sm text-white/60">Mexe na entrada e no prazo. A prestação atualiza-se na hora.</p>
          </div>
          <Finance car={car} />
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink py-20 md:py-28" aria-labelledby="others-title">
        <div className="shell">
          <div className="mb-14 flex items-end justify-between gap-6">
            <div>
              <Eyebrow>Também podes gostar</Eyebrow>
              <h2 id="others-title" className="display mt-6 text-5xl md:text-7xl">Outros carros.</h2>
            </div>
            <Button to="/stock" variant="ghost" className="hidden md:inline-flex">Ver stock <Arrow /></Button>
          </div>
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.1}>
                <CarCard car={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
