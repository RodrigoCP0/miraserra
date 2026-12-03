import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Img } from '../components/Img'
import { CarCard } from '../components/CarCard'
import { Arrow } from '../components/ui'
import { cars, getCar, type Car } from '../lib/cars'
import { int, km, money, money2, monthly, one, TAN } from '../lib/format'
import NotFound from './NotFound'

function Gallery({ car }: { car: Car }) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const n = car.images.length
  const go = (i: number) => {
    const el = track.current
    if (!el) return
    const next = Math.max(0, Math.min(n - 1, i))
    el.scrollTo({ left: next * el.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    setIndex(next)
  }
  return (
    <div>
      <div
        ref={track}
        tabIndex={0}
        role="region"
        aria-roledescription="galeria"
        aria-label={`Fotografias do ${car.brand} ${car.model}. Usa as setas para navegar.`}
        className="no-scrollbar flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto bg-ink-2"
        onScroll={(e) => {
          const el = e.currentTarget
          setIndex(Math.round(el.scrollLeft / el.clientWidth))
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault()
            go(index + 1)
          }
          if (e.key === 'ArrowLeft') {
            e.preventDefault()
            go(index - 1)
          }
        }}
      >
        {car.images.map((im, i) => (
          <div key={im.name} className="relative h-full w-full shrink-0 snap-start" role="group" aria-roledescription="fotografia" aria-label={`${i + 1} de ${n}: ${im.label}`}>
            <Img name={im.name} alt={im.alt} priority={i === 0} sizes="(min-width: 1280px) 845px, (min-width: 1024px) 66vw, 100vw" className="size-full object-cover" />
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <div className="flex gap-1">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className="btn btn-secondary px-2 disabled:cursor-not-allowed disabled:border-mute disabled:text-mute">
            <Arrow className="size-2 rotate-180" />
            <span className="sr-only">Fotografia anterior</span>
          </button>
          <button type="button" onClick={() => go(index + 1)} disabled={index === n - 1} className="btn btn-secondary px-2 disabled:cursor-not-allowed disabled:border-mute disabled:text-mute">
            <Arrow className="size-2" />
            <span className="sr-only">Fotografia seguinte</span>
          </button>
        </div>
        <p className="text-body tabular text-paper" aria-live="polite">
          {index + 1} / {n} <span className="text-fog">· {car.images[index].label}</span>
        </p>
      </div>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {car.images.map((im, i) => (
          <button key={im.name} type="button" onClick={() => go(i)} aria-pressed={i === index} className={`relative block aspect-[4/3] overflow-hidden border-2 ${i === index ? 'border-sun' : 'border-transparent hover:border-paper'}`}>
            <Img name={im.name} alt="" sizes="200px" className="size-full object-cover" />
            <span className="sr-only">Ver fotografia {i + 1}: {im.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Slider({ id, label, value, min, max, step, onChange, display, fmt }: { id: string; label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; display: string; fmt: (n: number) => string }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-body font-semibold text-paper">{label}</label>
        <output htmlFor={id} className="font-display text-h3 tabular text-paper">{display}</output>
      </div>
      <input id={id} type="range" className="range mt-1" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ '--p': `${pct}%` } as React.CSSProperties} aria-valuetext={display} />
      <div className="flex justify-between text-caption tabular text-fog">
        <span>{fmt(min)}</span>
        <span>{fmt(max)}</span>
      </div>
    </div>
  )
}

function Finance({ car }: { car: Car }) {
  const [down, setDown] = useState(Math.round((car.price * 0.2) / 500) * 500)
  const [months, setMonths] = useState(72)
  const maxDown = Math.round((car.price * 0.6) / 500) * 500
  const principal = car.price - down
  const pay = monthly(principal, months)
  return (
    <div className="grid grid-cols-12 gap-x-3 gap-y-3">
      <div className="col-span-12 space-y-4 bg-ink-2 p-3 lg:col-span-7 lg:p-4">
        <Slider id="fin-entrada" label="Entrada" value={down} min={0} max={maxDown} step={500} onChange={setDown} display={money(down)} fmt={money} />
        <Slider id="fin-prazo" label="Prazo" value={months} min={24} max={120} step={12} onChange={setMonths} display={`${months} meses`} fmt={(v) => `${v} meses`} />
      </div>
      <div className="col-span-12 flex flex-col justify-between gap-3 bg-ink-2 p-3 lg:col-span-5 lg:p-4">
        <div>
          <p className="text-caption font-semibold text-fog">Prestação mensal estimada</p>
          <p className="mt-1 font-display text-h2 tabular text-sun" aria-live="polite">{money2(pay)}</p>
          <dl className="mt-3 space-y-1 text-body">
            <div className="flex justify-between gap-2"><dt className="text-fog">Montante financiado</dt><dd className="tabular text-paper">{money(principal)}</dd></div>
            <div className="flex justify-between gap-2"><dt className="text-fog">Prazo</dt><dd className="tabular text-paper">{months} meses</dd></div>
            <div className="flex justify-between gap-2"><dt className="text-fog">TAN fixa</dt><dd className="tabular text-paper">{one(TAN * 100)}%</dd></div>
          </dl>
        </div>
        <p className="text-caption text-fog">Simulação indicativa, sem valor contratual e sujeita a aprovação da entidade financeira. Não inclui seguros nem comissões.</p>
      </div>
    </div>
  )
}

export default function CarPage() {
  const { id } = useParams()
  const car = getCar(id)
  if (!car) return <NotFound />

  const others = cars
    .filter((c) => c.id !== car.id)
    .sort((a, b) => Math.abs(a.price - car.price) - Math.abs(b.price - car.price))
    .slice(0, 3)
  const specs: [string, string][] = [
    ['Marca', car.brand],
    ['Modelo', `${car.model} ${car.version}`],
    ['Ano', `${car.month} ${car.year}`],
    ['Quilómetros', km(car.km)],
    ['Combustível', car.fuel],
    ['Motor', car.engine],
    ['Potência', `${int(car.hp)} cv`],
    ['Binário', `${int(car.torque)} Nm`],
    ['0–100 km/h', `${one(car.accel)} s`],
    ['Velocidade máxima', `${car.top} km/h`],
    ['Caixa', car.transmission],
    ['Tração', car.drive],
    ['Cor', car.color],
    ['Portas / lugares', `${car.doors} / ${car.seats}`],
    ['Consumo combinado', `${one(car.consumption)} l/100 km`],
    ['Donos anteriores', String(car.owners)],
    ['Garantia', `${car.warranty} meses`],
  ]
  const from = monthly(car.price * 0.8, 120)

  return (
    <>
      <section className="bg-ink pb-8 pt-[104px] lg:pb-12 lg:pt-[136px]" aria-labelledby="car-title">
        <div className="wrap">
          <nav aria-label="Caminho">
            <ol className="flex flex-wrap gap-1 text-caption text-fog">
              <li><Link to="/" className="link">Início</Link> <span aria-hidden="true">/</span></li>
              <li><Link to="/#stock" className="link">Stock</Link> <span aria-hidden="true">/</span></li>
              <li aria-current="page" className="text-paper">{car.brand} {car.model}</li>
            </ol>
          </nav>
          <div className="mt-3 grid grid-cols-12 gap-x-3 gap-y-4">
            <div className="col-span-12">
              <p className="eyebrow">{car.brand} · {car.version}</p>
              <h1 id="car-title" className="mt-2 font-display text-display text-paper">{car.model}</h1>
              <p className="mt-2 max-w-prose text-lead text-paper">{car.tagline}</p>
            </div>
            <div className="col-span-12 lg:col-span-8">
              <Gallery car={car} />
            </div>
            <aside className="col-span-12 lg:col-span-4" aria-label="Preço e contacto">
              <div className="bg-ink-2 p-3 lg:sticky lg:top-12 lg:p-4">
                <p className="text-caption font-semibold text-fog">Preço</p>
                <p className="font-display text-h2 tabular text-sun">{money(car.price)}</p>
                <p className="mt-1 text-body text-fog">ou desde <span className="font-semibold text-paper">{money(Math.ceil(from))}/mês</span>*</p>
                <dl className="mt-3 grid grid-cols-3 gap-2 border-y border-line py-2">
                  <div><dt className="text-caption text-fog">Ano</dt><dd className="text-body tabular text-paper">{car.year}</dd></div>
                  <div><dt className="text-caption text-fog">Km</dt><dd className="text-body tabular text-paper">{int(car.km)}</dd></div>
                  <div><dt className="text-caption text-fog">Potência</dt><dd className="text-body tabular text-paper">{car.hp} cv</dd></div>
                </dl>
                <div className="mt-3 flex flex-col gap-2">
                  <Link to={`/test-drive?carro=${car.id}`} className="btn btn-primary">
                    Marca test drive <Arrow />
                  </Link>
                  <a href="tel:+351232000000" className="btn btn-secondary">Ligar +351 232 000 000</a>
                </div>
                <p className="mt-2 text-caption text-fog">*Com 20% de entrada, a 120 meses e TAN de 7,9%. Simulação indicativa.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-ink" aria-labelledby="ficha-title">
        <div className="wrap grid grid-cols-12 gap-x-3 gap-y-6">
          <div className="col-span-12 lg:col-span-7" data-reveal>
            <p className="eyebrow">Ficha técnica</p>
            <h2 id="ficha-title" className="mt-2 font-display text-h2 text-paper">Os números.</h2>
            <p className="mt-3 max-w-prose text-body text-fog">{car.description}</p>
            <table className="mt-4 w-full text-body">
              <caption className="sr-only">Ficha técnica do {car.brand} {car.model}</caption>
              <tbody>
                {specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-line">
                    <th scope="row" className="py-2 pr-3 text-left align-top font-normal text-fog">{k}</th>
                    <td className="py-2 text-right align-top font-semibold text-paper">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9" data-reveal>
            <h3 className="font-display text-h3 text-paper">Equipamento de destaque</h3>
            <ul className="mt-2 border-t border-line">
              {car.equipment.map((e) => (
                <li key={e} className="flex gap-2 border-b border-line py-2 text-body text-paper">
                  <svg viewBox="0 0 16 16" className="mt-0.5 size-2 shrink-0 text-sun" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><path d="M3 8l3 3 7-7" /></svg>
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-ink" aria-labelledby="fin-title">
        <div className="wrap">
          <div data-reveal>
            <p className="eyebrow">Financiamento</p>
            <h2 id="fin-title" className="mt-2 font-display text-h2 text-paper">Simulador de financiamento.</h2>
            <p className="mt-3 max-w-prose text-body text-fog">Ajusta a entrada e o prazo. A prestação atualiza-se no momento.</p>
          </div>
          <div className="mt-6">
            <Finance car={car} />
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-ink" aria-labelledby="outros-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-3" data-reveal>
            <div>
              <p className="eyebrow">Também podes gostar</p>
              <h2 id="outros-title" className="mt-2 font-display text-h2 text-paper">Outros carros.</h2>
            </div>
            <Link to="/#stock" className="btn btn-secondary">Ver todo o stock</Link>
          </div>
          <ul className="mt-6 grid grid-cols-12 gap-x-3 gap-y-3">
            {others.map((c) => (
              <li key={c.id} className="col-span-12 sm:col-span-6 lg:col-span-4">
                <CarCard car={c} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
