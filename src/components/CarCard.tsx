import { Link } from 'react-router-dom'
import { Img } from './Img'
import type { Car } from '../lib/cars'
import { int, km, money } from '../lib/format'

export function CarCard({ car, headingLevel = 3 }: { car: Car; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className="group relative flex h-full flex-col bg-ink-2 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-sun">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Img
          name={car.images[0].name}
          alt={car.images[0].alt}
          sizes="(min-width: 1280px) 410px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-sun transition-transform duration-500 ease-out group-hover:scale-x-100" />
      </div>
      <div className="flex flex-1 flex-col p-3">
        <p className="text-caption text-fog">
          {car.brand} · {car.color}
        </p>
        <H className="mt-1 font-display text-h3 text-paper">
          <Link to={`/stock/${car.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {car.model}
          </Link>
        </H>
        <p className="mt-1 font-display text-h3 tabular text-sun">{money(car.price)}</p>
        <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-line pt-2 text-caption">
          <div className="pt-1">
            <dt className="text-fog">Ano</dt>
            <dd className="tabular text-paper">{car.year}</dd>
          </div>
          <div className="pt-1">
            <dt className="text-fog">Quilómetros</dt>
            <dd className="tabular text-paper">{km(car.km)}</dd>
          </div>
          <div className="pt-1">
            <dt className="text-fog">Potência</dt>
            <dd className="tabular text-paper">{int(car.hp)} cv</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
