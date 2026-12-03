import { Link } from 'react-router-dom'
import { CarLine } from '../components/Brand'

export default function NotFound() {
  return (
    <section className="bg-ink pb-8 pt-[104px] lg:pb-12 lg:pt-[136px]" aria-labelledby="nf-title">
      <div className="wrap grid grid-cols-12 gap-x-3">
        <div className="col-span-12 lg:col-span-8">
          <p className="eyebrow">Erro 404</p>
          <h1 id="nf-title" className="mt-2 font-display text-display text-paper">
            Saíste da <span className="text-sun">estrada.</span>
          </h1>
          <p className="mt-3 max-w-prose text-lead text-paper">Esta página não existe ou o carro já foi vendido.</p>
          <CarLine draw className="mt-6 w-full max-w-[560px]" />
          <div className="mt-6 flex flex-wrap gap-2">
            <Link to="/" className="btn btn-primary">Voltar ao início</Link>
            <Link to="/#stock" className="btn btn-secondary">Ver stock</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
