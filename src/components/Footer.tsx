import { Link } from 'react-router-dom'
import { LogoVertical } from './Brand'
import { Arrow } from './ui'
import { nav } from './Header'
import { getLenis } from '../lib/scroll'

export function Footer({ cta = true }: { cta?: boolean }) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      {cta && (
      <Link to="/test-drive" className="group relative isolate block border-b border-white/10" data-cursor="Marcar">
        <div className="shell flex items-center justify-between gap-6 py-14 md:py-20">
          <p className="display text-[clamp(2.4rem,8.5vw,9rem)] transition-colors duration-500 group-hover:text-ink">
            Marca o teu <span className="text-sun transition-colors duration-500 group-hover:text-ink">test drive.</span>
          </p>
          <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border border-white/30 transition-all duration-500 group-hover:border-ink group-hover:text-ink md:size-24">
            <Arrow className="size-6 md:size-9" />
          </span>
        </div>
        <span aria-hidden className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-sun transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100" style={{ zIndex: -1 }} />
      </Link>
      )}

      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <LogoVertical className="w-[220px] md:w-[260px]" />
          <p className="eyebrow mt-8 text-sun">Stand automóvel</p>
          <p className="mt-4 max-w-xs text-white/75">Desportivos seminovos, escolhidos um a um. Em Viseu, para todo o país.</p>
        </div>
        <nav aria-label="Rodapé" className="md:col-span-2 md:col-start-6">
          <p className="eyebrow text-mist">Navegação</p>
          <ul className="mt-6 space-y-3">
            <li><Link to="/" className="hover:text-sun">Início</Link></li>
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="hover:text-sun">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="eyebrow text-mist">Visita-nos</p>
          <address className="mt-6 space-y-1 not-italic">
            <p>Rua da Serra 120</p>
            <p>3510-120 Viseu</p>
            <p className="pt-3"><a href="tel:+351232000000" className="hover:text-sun">+351 232 000 000</a></p>
            <p><a href="mailto:ola@miraserra.pt" className="hover:text-sun">ola@miraserra.pt</a></p>
          </address>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow text-mist">Horário</p>
          <ul className="mt-6 space-y-1 text-sm">
            <li>Seg a Sex · 9h30–19h00</li>
            <li>Sábado · 10h00–18h00</li>
            <li className="text-white/75">Domingo · Fechado</li>
          </ul>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 hover:text-sun">
            Instagram <Arrow className="size-3.5 -rotate-45" />
          </a>
        </div>
      </div>

      <div className="shell flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-white/75 md:flex-row md:items-center md:justify-between">
        <p>© 2026 MiraSerra. Todos os direitos reservados.</p>
        <p>Preços com IVA incluído. Simulações indicativas.</p>
        <button type="button" onClick={() => { const l = getLenis(); if (l) l.scrollTo(0, { duration: 1.8 }); else window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="inline-flex items-center gap-2 self-start hover:text-sun md:self-auto">
          Voltar ao topo <Arrow className="size-3.5 -rotate-90" />
        </button>
      </div>
    </footer>
  )
}
