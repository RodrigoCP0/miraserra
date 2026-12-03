import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CarCard } from './CarCard'
import { Img } from './Img'
import { Arrow, SectionHead } from './ui'
import { brands, cars, featured, fuels, type Car, type Fuel } from '../lib/cars'
import { int, km, money, one } from '../lib/format'

const sorts = {
  recent: 'Destaques primeiro',
  priceAsc: 'Preço: do mais baixo',
  priceDesc: 'Preço: do mais alto',
  km: 'Menos quilómetros',
  hp: 'Mais potência',
} as const
type SortKey = keyof typeof sorts
const prices = [0, 40000, 50000, 60000, 75000]

function Spotlight({ car }: { car: Car }) {
  const isFeatured = car.id === featured.id
  const specs: [string, string][] = [
    ['Ano', String(car.year)],
    ['Quilómetros', km(car.km)],
    ['Potência', `${int(car.hp)} cv`],
    ['0–100 km/h', `${one(car.accel)} s`],
    ['Caixa', car.transmission],
    ['Garantia', `${car.warranty} meses`],
  ]
  return (
    <article className="grid grid-cols-12 gap-x-3 gap-y-3" aria-labelledby="spot-title">
      <div className="col-span-12 lg:col-span-8">
        <div className="relative aspect-[4/3] overflow-hidden bg-ink-2">
          <Img name={car.images[0].name} alt={car.images[0].alt} sizes="(min-width: 1280px) 845px, (min-width: 1024px) 66vw, 100vw" className="size-full object-cover" />
          <p className="absolute left-0 top-0 bg-sun px-2 py-1 text-caption font-semibold uppercase tracking-[0.14em] text-ink">
            {isFeatured ? 'Destaque do mês' : 'Em destaque'}
          </p>
        </div>
      </div>
      <div className="col-span-12 flex flex-col bg-ink-2 p-3 lg:col-span-4 lg:p-4">
        <p className="text-caption text-fog">{car.brand} · {car.color}</p>
        <h3 id="spot-title" className="mt-1 font-display text-[2.075rem] font-extrabold leading-[1.05] tracking-[-0.02em] text-paper">{car.model}</h3>
        <p className="mt-1 text-body text-fog">{car.tagline}</p>
        <p className="mt-3 font-display text-[2.075rem] font-extrabold leading-none tracking-[-0.02em] tabular text-sun">{money(car.price)}</p>
        <dl className="mt-3 border-t border-line">
          {specs.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-2 border-b border-line py-1 text-body">
              <dt className="text-fog">{k}</dt>
              <dd className="text-right font-semibold tabular text-paper">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex flex-col gap-2 pt-4">
          <Link to={`/stock/${car.id}`} className="btn btn-primary">
            Ver este carro <Arrow />
          </Link>
          <Link to={`/test-drive?carro=${car.id}`} className="btn btn-secondary">
            Marca test drive
          </Link>
        </div>
      </div>
    </article>
  )
}

function Carousel({ list }: { list: Car[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const update = () => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
  }
  useEffect(update, [list])
  const move = (dir: number) => {
    const el = track.current
    if (!el) return
    const item = el.querySelector('li')
    const step = item ? item.getBoundingClientRect().width + 24 : el.clientWidth
    el.scrollBy({ left: dir * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return (
    <div className="mt-6">
      <div className="flex items-end justify-between gap-3">
        <h3 className="font-display text-h3 text-paper">
          Mais {list.length} {list.length === 1 ? 'carro' : 'carros'} em stock
        </h3>
        <div className="flex gap-1">
          <button type="button" onClick={() => move(-1)} disabled={edge.start} className="btn btn-secondary px-2 disabled:cursor-not-allowed disabled:border-mute disabled:text-mute">
            <Arrow className="size-2 rotate-180" />
            <span className="sr-only">Carros anteriores</span>
          </button>
          <button type="button" onClick={() => move(1)} disabled={edge.end} className="btn btn-secondary px-2 disabled:cursor-not-allowed disabled:border-mute disabled:text-mute">
            <Arrow className="size-2" />
            <span className="sr-only">Carros seguintes</span>
          </button>
        </div>
      </div>
      <ul
        ref={track}
        onScroll={update}
        aria-label="Restantes carros em stock"
        className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1"
      >
        {list.map((c) => (
          <li key={c.id} className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]">
            <CarCard car={c} headingLevel={3} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function StockSection() {
  const [brand, setBrand] = useState('Todas')
  const [fuel, setFuel] = useState<Fuel | 'Todos'>('Todos')
  const [max, setMax] = useState(0)
  const [sort, setSort] = useState<SortKey>('recent')

  const list = useMemo(() => {
    const out = cars.filter((c) => (brand === 'Todas' || c.brand === brand) && (fuel === 'Todos' || c.fuel === fuel) && (!max || c.price <= max))
    const fn: Record<SortKey, (a: Car, b: Car) => number> = {
      recent: (a, b) => (b.id === featured.id ? 1 : 0) - (a.id === featured.id ? 1 : 0) || b.added - a.added,
      priceAsc: (a, b) => a.price - b.price,
      priceDesc: (a, b) => b.price - a.price,
      km: (a, b) => a.km - b.km,
      hp: (a, b) => b.hp - a.hp,
    }
    return out.sort(fn[sort])
  }, [brand, fuel, max, sort])

  const reset = () => {
    setBrand('Todas')
    setFuel('Todos')
    setMax(0)
  }
  const filtered = brand !== 'Todas' || fuel !== 'Todos' || max > 0
  const [first, ...rest] = list

  return (
    <section id="stock" className="section bg-ink" aria-labelledby="stock-title">
      <div className="wrap">
        <SectionHead id="stock-title" eyebrow="Stock" title="Em stock agora." intro={`${cars.length} desportivos seminovos, revistos e com garantia. Filtra por marca, combustível e preço.`} />

        <form className="mt-6 grid grid-cols-12 gap-x-3 gap-y-3 border-y border-line py-3" onSubmit={(e) => e.preventDefault()} aria-label="Filtrar stock">
          <fieldset className="col-span-12 lg:col-span-5">
            <legend className="mb-1 text-caption font-semibold text-fog">Marca</legend>
            <div className="flex flex-wrap gap-1">
              {['Todas', ...brands].map((b) => (
                <label key={b} className="chip">
                  <input type="radio" name="marca" value={b} checked={brand === b} onChange={() => setBrand(b)} className="sr-only" />
                  {b}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="col-span-12 lg:col-span-7">
            <legend className="mb-1 text-caption font-semibold text-fog">Combustível</legend>
            <div className="flex flex-wrap gap-1">
              {(['Todos', ...fuels] as const).map((f) => (
                <label key={f} className="chip">
                  <input type="radio" name="combustivel" value={f} checked={fuel === f} onChange={() => setFuel(f)} className="sr-only" />
                  {f}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <label htmlFor="f-preco" className="mb-1 block text-caption font-semibold text-fog">Preço máximo</label>
            <select id="f-preco" className="field" value={max} onChange={(e) => setMax(Number(e.target.value))}>
              {prices.map((p) => (
                <option key={p} value={p}>{p ? `Até ${money(p)}` : 'Sem limite'}</option>
              ))}
            </select>
          </div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <label htmlFor="f-ordem" className="mb-1 block text-caption font-semibold text-fog">Ordenar por</label>
            <select id="f-ordem" className="field" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              {Object.entries(sorts).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
          <div className="col-span-12 flex items-end justify-between gap-3 lg:col-span-6 lg:justify-end">
            <p className="text-body text-paper" role="status" aria-live="polite">
              <span className="font-semibold tabular">{list.length}</span> {list.length === 1 ? 'carro' : 'carros'}
            </p>
            {filtered && (
              <button type="button" onClick={reset} className="btn btn-secondary">
                Limpar filtros
              </button>
            )}
          </div>
        </form>

        {first ? (
          <div className="mt-6">
            <Spotlight car={first} />
            {rest.length > 0 && <Carousel list={rest} />}
          </div>
        ) : (
          <div className="mt-6 bg-ink-2 p-4 lg:p-6">
            <h3 className="font-display text-h3 text-paper">Ainda não temos este carro.</h3>
            <p className="mt-1 max-w-prose text-body text-fog">Diz-nos o que procuras. Encontramos o carro certo para ti e avisamos-te quando chegar.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href="#contactos" className="btn btn-primary">Falar connosco</a>
              <button type="button" onClick={reset} className="btn btn-secondary">Limpar filtros</button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
