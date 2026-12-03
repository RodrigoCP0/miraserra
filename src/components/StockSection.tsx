import { useMemo, useState } from 'react'
import { CarCard } from './CarCard'
import { SectionHead } from './ui'
import { brands, cars, fuels, type Fuel } from '../lib/cars'
import { money } from '../lib/format'

const sorts = {
  recent: 'Mais recentes',
  priceAsc: 'Preço: do mais baixo',
  priceDesc: 'Preço: do mais alto',
  km: 'Menos quilómetros',
  hp: 'Mais potência',
} as const
type SortKey = keyof typeof sorts
const prices = [0, 40000, 50000, 60000, 75000]

export function StockSection() {
  const [brand, setBrand] = useState('Todas')
  const [fuel, setFuel] = useState<Fuel | 'Todos'>('Todos')
  const [max, setMax] = useState(0)
  const [sort, setSort] = useState<SortKey>('recent')

  const list = useMemo(() => {
    const out = cars.filter((c) => (brand === 'Todas' || c.brand === brand) && (fuel === 'Todos' || c.fuel === fuel) && (!max || c.price <= max))
    const fn: Record<SortKey, (a: (typeof cars)[0], b: (typeof cars)[0]) => number> = {
      recent: (a, b) => b.added - a.added,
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

        {list.length > 0 ? (
          <ul className="mt-6 grid grid-cols-12 gap-x-3 gap-y-3">
            {list.map((c) => (
              <li key={c.id} className="col-span-12 sm:col-span-6 lg:col-span-4">
                <CarCard car={c} />
              </li>
            ))}
          </ul>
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
