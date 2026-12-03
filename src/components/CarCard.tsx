import { Link } from 'react-router-dom'
import { Img } from './Img'
import { Arrow } from './ui'
import type { Car } from '../lib/cars'
import { int, km, money } from '../lib/format'

export function CarCard({ car, index, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' }: { car: Car; index?: number; sizes?: string }) {
  return (
    <Link to={`/stock/${car.id}`} className="group block" data-cursor="Ver" aria-label={`${car.brand} ${car.model}, ${car.color}, ${car.year}, ${money(car.price)}`}>
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-2">
        <Img name={car.images[0].name} alt={car.images[0].alt} sizes={sizes} className="size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.07]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-50" />
        {index !== undefined && <span className="eyebrow absolute left-4 top-4 text-[0.65rem] text-white/80">{String(index + 1).padStart(2, '0')}</span>}
        <span className="eyebrow absolute right-4 top-4 bg-ink/70 px-2.5 py-1.5 text-[0.6rem] text-white backdrop-blur-md">{car.year}</span>
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-sun transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
      </div>
      <div className="pt-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow text-[0.65rem] text-mist">{car.brand} · {car.color}</p>
            <h3 className="display mt-2 truncate text-2xl tracking-[-0.03em] md:text-[1.7rem]">{car.model}</h3>
          </div>
          <p className="display shrink-0 pt-5 text-xl tracking-[-0.02em] text-sun md:text-2xl">{money(car.price)}</p>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm text-white/70">
          <p className="flex gap-4">
            <span>{km(car.km)}</span>
            <span className="text-white/25">/</span>
            <span>{int(car.hp)} cv</span>
            <span className="text-white/25">/</span>
            <span>{car.fuel}</span>
          </p>
          <Arrow className="size-4 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:text-sun group-hover:opacity-100" />
        </div>
      </div>
    </Link>
  )
}
