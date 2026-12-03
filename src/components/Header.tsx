import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LogoHorizontal } from './Brand'

export const nav = [
  { to: '/#stock', label: 'Stock' },
  { to: '/#porque', label: 'Porquê nós' },
  { to: '/#testemunhos', label: 'Testemunhos' },
  { to: '/#contactos', label: 'Contactos' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => setOpen(false), [location.pathname, location.hash])

  useEffect(() => {
    if (!open) return
    document.documentElement.style.overflow = 'hidden'
    panel.current?.querySelector<HTMLElement>('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
      if (e.key === 'Tab' && panel.current) {
        const items = [toggle.current, ...Array.from(panel.current.querySelectorAll<HTMLElement>('a'))].filter(Boolean) as HTMLElement[]
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${open ? 'border-line bg-ink' : scrolled ? 'border-line bg-ink/95 backdrop-blur-md' : 'border-transparent bg-ink'}`}>
      <div className="wrap flex h-[72px] items-center justify-between gap-3">
        <Link to="/" className="block py-2" aria-label="MiraSerra, página inicial">
          <LogoHorizontal className="w-[160px]" />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-4">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="py-1 text-ui font-semibold text-paper transition-colors duration-200 hover:text-sun">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/test-drive" className="btn btn-primary hidden md:inline-flex">
            Marca test drive
          </Link>
          <button
            ref={toggle}
            type="button"
            className="flex size-6 items-center justify-center text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movel"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
            <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
            </svg>
          </button>
        </div>
      </div>
      <div
        ref={panel}
        id="menu-movel"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto border-t border-line bg-ink lg:hidden"
      >
        <nav aria-label="Menu" className="wrap flex min-h-full flex-col justify-between gap-6 py-6">
          <ul>
            {nav.map((n) => (
              <li key={n.to} className="border-b border-line">
                <Link to={n.to} className="block py-3 font-display text-h2 text-paper hover:text-sun">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <Link to="/test-drive" className="btn btn-primary w-full">
              Marca test drive
            </Link>
            <p className="text-body text-fog">
              <a href="tel:+351232000000" className="link">+351 232 000 000</a>
            </p>
          </div>
        </nav>
      </div>
    </header>
  )
}
