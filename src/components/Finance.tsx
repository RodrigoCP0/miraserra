import { useEffect, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import type { Car } from '../lib/cars'
import { money, money2, monthly, one, TAN } from '../lib/format'
import { Arrow, Button } from './ui'

function Slider({ label, value, min, max, step, onChange, display, id, fmt = String }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; display: string; id: string; fmt?: (n: number) => string }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="eyebrow text-mist">{label}</label>
        <output htmlFor={id} className="display tabular text-2xl md:text-3xl">{display}</output>
      </div>
      <input id={id} type="range" className="range mt-3" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ '--p': `${pct}%` } as React.CSSProperties} aria-valuetext={display} />
      <div className="mt-1 flex justify-between text-xs text-white/70">
        <span>{fmt(min)}</span>
        <span>{fmt(max)}</span>
      </div>
    </div>
  )
}

export function Finance({ car }: { car: Car }) {
  const [down, setDown] = useState(Math.round((car.price * 0.2) / 500) * 500)
  const [months, setMonths] = useState(72)
  const maxDown = Math.round((car.price * 0.6) / 500) * 500
  const principal = car.price - down
  const pay = monthly(principal, months)
  const mv = useMotionValue(pay)
  const shown = useTransform(mv, (v) => money2(v))

  useEffect(() => {
    const c = animate(mv, pay, { duration: 0.5, ease: [0.16, 1, 0.3, 1] })
    return () => c.stop()
  }, [pay, mv])

  return (
    <div className="grid gap-px overflow-hidden bg-white/10 lg:grid-cols-5">
      <div className="space-y-10 bg-ink-2 p-7 md:p-10 lg:col-span-3">
        <Slider id="fin-down" label="Entrada" value={down} min={0} max={maxDown} step={500} onChange={setDown} display={money(down)} fmt={money} />
        <Slider id="fin-months" label="Prazo" value={months} min={24} max={120} step={12} onChange={setMonths} display={`${months} meses`} fmt={(n) => `${n} meses`} />
        <dl className="grid grid-cols-2 gap-6 border-t border-white/10 pt-8 text-sm sm:grid-cols-3">
          <div><dt className="text-mist">Preço</dt><dd className="mt-1 font-semibold">{money(car.price)}</dd></div>
          <div><dt className="text-mist">Montante financiado</dt><dd className="mt-1 font-semibold">{money(principal)}</dd></div>
          <div><dt className="text-mist">TAN fixa</dt><dd className="mt-1 font-semibold">{one(TAN * 100)} %</dd></div>
        </dl>
      </div>
      <div className="relative flex flex-col justify-between gap-10 bg-sun p-7 text-ink md:p-10 lg:col-span-2">
        <div>
          <p className="eyebrow">Prestação mensal</p>
          <motion.p className="display tabular mt-4 text-[clamp(2.8rem,6vw,4.8rem)] leading-none" aria-live="polite">{shown}</motion.p>
          <p className="mt-3 text-sm text-ink/70">durante {months} meses, com {money(down)} de entrada.</p>
        </div>
        <div>
          <Button to={`/test-drive?carro=${car.id}`} variant="dark" className="w-full">
            Quero este carro <Arrow />
          </Button>
          <p className="mt-4 text-xs leading-relaxed text-ink/70">Simulação indicativa, sem valor contratual. Sujeita a aprovação da entidade financeira. Não inclui seguros nem comissões.</p>
        </div>
      </div>
    </div>
  )
}
