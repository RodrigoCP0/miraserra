import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { CarCard } from '../components/CarCard'
import { Arrow, Button, Eyebrow, SplitWords } from '../components/ui'
import { brands, cars, fuels, type Fuel } from '../lib/cars'
import { money } from '../lib/format'
import { ease } from '../lib/intro'

const sorts = {
  recent: { label: 'Mais recentes', fn: (a: (typeof cars)[0], b: (typeof cars)[0]) => b.added - a.added },
  priceAsc: { label: 'Preço: mais baixo', fn: (a: (typeof cars)[0], b: (typeof cars)[0]) => a.price - b.price },
  priceDesc: { label: 'Preço: mais alto', fn: (a: (typeof cars)[0], b: (typeof cars)[0]) => b.price - a.price },
  km: { label: 'Menos quilómetros', fn: (a: (typeof cars)[0], b: (typeof cars)[0]) => a.km - b.km },
  hp: { label: 'Mais potência', fn: (a: (typeof cars)[0], b: (typeof cars)[0]) => b.hp - a.hp },
} as const
type SortKey = keyof typeof sorts

const minP = 25000
const maxP = 95000

function Chip({ active, onClick, children, count, disabled }: { active: boolean; onClick: () => void; children: React.ReactNode; count?: number; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      disabled={disabled}
      className={`relative inline-flex h-10 items-center gap-2 px-4 text-sm font-semibold transition-colors duration-300 disabled:opacity-35 ${active ? 'text-ink' : 'text-white/80 hover:text-white'}`}
    >
      {active && <motion.span layoutId="chip" className="absolute inset-0 bg-sun" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
      {!active && <span className="absolute inset-0 border border-white/15" />}
      <span className="relative">{children}</span>
      {count !== undefined && <span className={`relative tabular text-xs ${active ? 'text-ink/60' : 'text-white/70'}`}>{count}</span>}
    </button>
  )
}

export default function Stock() {
  const [brand, setBrand] = useState<string>('Todas')
  const [fuel, setFuel] = useState<Fuel | 'Todos'>('Todos')
  const [price, setPrice] = useState(maxP)
  const [sort, setSort] = useState<SortKey>('recent')

  const list = useMemo(
    () =>
      cars
        .filter((c) => (brand === 'Todas' || c.brand === brand) && (fuel === 'Todos' || c.fuel === fuel) && c.price <= price)
        .sort(sorts[sort].fn),
    [brand, fuel, price, sort],
  )
  const reset = () => {
    setBrand('Todas')
    setFuel('Todos')
    setPrice(maxP)
  }
  const pct = ((price - minP) / (maxP - minP)) * 100
  const filtered = brand !== 'Todas' || fuel !== 'Todos' || price < maxP

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-10 pt-32 md:pb-12 md:pt-40">
        <div className="shell">
          <Eyebrow>Stock · Atualizado esta semana</Eyebrow>
          <div className="mt-6 flex items-end justify-between gap-6">
            <h1 className="display text-[clamp(4rem,15vw,15rem)]">
              <SplitWords text="Stock." accent={['Stock.']} />
            </h1>
            <motion.p className="mb-[2vw] max-w-xs text-right text-white/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }}>
              <span className="display tabular block text-5xl text-white md:text-7xl">{String(cars.length).padStart(2, '0')}</span>
              desportivos prontos a sair.
            </motion.p>
          </div>
        </div>
      </section>

      <section aria-label="Filtros" className="relative z-40 border-y md:sticky md:top-0 border-white/10 bg-ink/85 backdrop-blur-xl">
        <div className="shell flex flex-col gap-4 py-4 xl:flex-row xl:flex-wrap xl:items-center xl:justify-between xl:gap-x-8">
          <LayoutGroup id="brand">
            <div className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex shrink-0 items-center gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] xl:mx-0 xl:px-0" role="group" aria-label="Marca">
              <span className="eyebrow mr-2 hidden text-[0.62rem] text-mist 2xl:inline">Marca</span>
              {['Todas', ...brands].map((b) => (
                <Chip key={b} active={brand === b} onClick={() => setBrand(b)} count={b === 'Todas' ? cars.length : cars.filter((c) => c.brand === b).length}>
                  {b}
                </Chip>
              ))}
            </div>
          </LayoutGroup>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <LayoutGroup id="fuel">
              <div className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex w-[calc(100%+2*clamp(1.25rem,4vw,4rem))] items-center gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] sm:mx-0 sm:w-auto sm:px-0" role="group" aria-label="Combustível">
                <span className="eyebrow mr-2 hidden text-[0.62rem] text-mist 2xl:inline">Combustível</span>
                {(['Todos', ...fuels] as const).map((f) => (
                  <Chip key={f} active={fuel === f} onClick={() => setFuel(f)}>
                    {f}
                  </Chip>
                ))}
              </div>
            </LayoutGroup>
            <label className="flex min-w-[220px] flex-1 flex-col gap-1">
              <span className="flex justify-between text-xs">
                <span className="eyebrow text-[0.62rem] text-mist">Preço até</span>
                <span className="tabular font-semibold text-sun">{price >= maxP ? 'Sem limite' : money(price)}</span>
              </span>
              <input
                type="range"
                className="range"
                min={minP}
                max={maxP}
                step={2500}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                style={{ '--p': `${pct}%` } as React.CSSProperties}
                aria-valuetext={price >= maxP ? 'Sem limite' : money(price)}
              />
            </label>
            <label className="relative flex items-center">
              <span className="sr-only">Ordenar</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="h-10 appearance-none border border-white/15 bg-ink pl-4 pr-10 text-sm font-semibold text-white hover:border-white/40">
                {Object.entries(sorts).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
              <Arrow className="pointer-events-none absolute right-3 size-3.5 rotate-90 text-sun" />
            </label>
          </div>
        </div>
      </section>

      <section className="bg-ink pb-16 pt-10 md:pb-24 md:pt-12" aria-labelledby="results-title">
        <div className="shell">
          <h2 id="results-title" className="sr-only">Carros em stock</h2>
          <div className="mb-10 flex items-center justify-between text-sm text-white/75" aria-live="polite">
            <p>
              <span className="font-semibold text-white">{list.length}</span> {list.length === 1 ? 'carro' : 'carros'}
            </p>
            {filtered && (
              <button type="button" onClick={reset} className="font-semibold text-sun hover:underline">Limpar filtros</button>
            )}
          </div>
          <motion.div layout className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((c, i) => (
                <motion.div
                  key={c.id}
                  layout
                  initial={{ opacity: 0, y: 40, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.35 } }}
                  transition={{ duration: 0.8, delay: i * 0.05, ease }}
                >
                  <CarCard car={c} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          <AnimatePresence>
            {list.length === 0 && (
              <motion.div className="flex flex-col items-start gap-6 border border-white/10 p-10 md:p-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <p className="display text-4xl md:text-6xl">Ainda não temos este.</p>
                <p className="max-w-lg text-white/70">Diz-nos o que procuras. Encontramos o carro certo para ti e avisamos quando chegar.</p>
                <div className="flex flex-wrap gap-3">
                  <Button to="/contactos">Encontrem-mo <Arrow /></Button>
                  <Button variant="ghost" onClick={reset}>Limpar filtros</Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
