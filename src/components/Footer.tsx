import { Link } from 'react-router-dom'
import { LogoVertical } from './Brand'
import { nav } from './Header'

export function Footer() {
  return (
    <footer className="bg-ink">
      <div className="on-sun">
        <div className="wrap grid grid-cols-12 items-end gap-x-3 gap-y-3 py-6 lg:py-8">
          <p className="col-span-12 font-display text-h2 text-ink lg:col-span-7">Aqui o difícil é escolher.</p>
          <div className="col-span-12 flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
            <Link to="/#stock" className="btn btn-ink">Ver stock</Link>
            <Link to="/test-drive" className="btn btn-outline-ink">Marca test drive</Link>
          </div>
        </div>
      </div>
      <div className="wrap grid grid-cols-12 gap-x-3 gap-y-6 py-8 lg:py-12">
        <div className="col-span-12 lg:col-span-5">
          <LogoVertical className="w-[260px] lg:w-[320px]" />
          <p className="mt-8 max-w-[32ch] text-body text-fog">Desportivos seminovos, escolhidos um a um. Em Viseu, para todo o país.</p>
        </div>
        <nav aria-labelledby="f-nav" className="col-span-6 md:col-span-4 lg:col-span-2">
          <h2 id="f-nav" className="eyebrow">Navegação</h2>
          <ul className="mt-2 space-y-1 text-body">
            <li><Link to="/" className="text-paper hover:text-sun">Início</Link></li>
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-paper hover:text-sun">{n.label}</Link></li>
            ))}
            <li><Link to="/test-drive" className="text-paper hover:text-sun">Test drive</Link></li>
          </ul>
        </nav>
        <div className="col-span-6 md:col-span-4 lg:col-span-2">
          <h2 className="eyebrow">Visita-nos</h2>
          <address className="mt-2 text-body not-italic text-paper">
            Rua da Serra 120
            <br />
            3510-120 Viseu
          </address>
          <ul className="mt-2 space-y-1 text-body">
            <li><a href="tel:+351232000000" className="text-paper hover:text-sun">+351 232 000 000</a></li>
            <li><a href="mailto:ola@miraserra.pt" className="text-paper hover:text-sun">ola@miraserra.pt</a></li>
          </ul>
        </div>
        <div className="col-span-12 md:col-span-4 lg:col-span-3">
          <h2 className="eyebrow">Horário</h2>
          <dl className="mt-2 space-y-1 text-body">
            <div className="flex justify-between gap-3"><dt className="text-fog">Segunda a sexta</dt><dd className="tabular text-paper">9h30–19h00</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-fog">Sábado</dt><dd className="tabular text-paper">10h00–18h00</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-fog">Domingo</dt><dd className="text-paper">Fechado</dd></div>
          </dl>
          <p className="mt-3 text-body">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="link">
              Instagram<span className="sr-only"> (abre numa nova janela)</span>
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-1 py-3 text-caption text-fog md:flex-row md:justify-between">
          <p>© 2026 MiraSerra</p>
          <p>Preços com IVA incluído. Simulações de financiamento indicativas.</p>
        </div>
      </div>
    </footer>
  )
}
