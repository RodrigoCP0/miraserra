import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { LogoHorizontal, Symbol } from './Brand'
import { Arrow, Button } from './ui'
import { ease, easeQuart } from '../lib/intro'
import { lockScroll } from '../lib/scroll'
import { cars } from '../lib/cars'

export const nav = [
  { to: '/stock', label: 'Stock', meta: `${cars.length} carros` },
  { to: '/#porque', label: 'Porquê nós', meta: '4 razões' },
  { to: '/test-drive', label: 'Test drive', meta: 'Em 3 passos' },
  { to: '/contactos', label: 'Contactos', meta: 'Viseu' },
]

export function Header() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(y > 40)
    if (open) return
    if (y > prev && y > 160) setHidden(true)
    else if (y < prev - 2) setHidden(false)
  })

  useEffect(() => {
    setOpen(false)
    setHidden(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[60]"
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.6, ease }}
      >
        <div className={`absolute inset-0 border-b transition-all duration-500 ${solid && !open ? 'border-white/8 bg-ink/70 backdrop-blur-xl backdrop-saturate-150' : 'border-transparent bg-transparent'}`} />
        <div className="shell relative flex h-18 items-center justify-between md:h-22">
          <Link to="/" aria-label="MiraSerra, página inicial" className="relative z-10 -my-2 py-2">
            <LogoHorizontal className="w-[150px] md:w-[188px]" />
          </Link>
          <nav aria-label="Principal" className="hidden items-center gap-10 lg:flex">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) => `group relative py-2 text-[0.82rem] font-semibold uppercase tracking-[0.14em] transition-colors ${isActive && !n.to.includes('#') ? 'text-white' : 'text-white/70 hover:text-white'}`}
              >
                {({ isActive }) => (
                  <>
                    {n.label}
                    <span className={`absolute -bottom-0.5 left-0 h-[2px] w-full origin-left bg-sun transition-transform duration-500 ease-[var(--ease-expo)] ${isActive && !n.to.includes('#') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <Button to="/test-drive" className="!h-11 !px-5">
                Marca test drive
              </Button>
            </span>
            <button
              type="button"
              className="relative z-10 flex size-11 items-center justify-center lg:hidden"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className={`absolute h-[2px] w-6 bg-white transition-transform duration-500 ease-[var(--ease-expo)] ${open ? 'rotate-45' : '-translate-y-[5px]'}`} />
              <span className={`absolute h-[2px] bg-white transition-all duration-500 ease-[var(--ease-expo)] ${open ? 'w-6 -rotate-45' : 'w-6 translate-y-[5px]'}`} />
            </button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      id="mobile-menu"
      className="fixed inset-0 z-[55] flex flex-col overflow-hidden bg-ink lg:hidden"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.8, ease: easeQuart }}
    >
      <motion.div className="absolute inset-x-0 top-0 h-[3px] bg-sun" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 0.3, ease }} style={{ originX: 0 }} />
      <Symbol className="pointer-events-none absolute -right-[18vw] bottom-[8vh] w-[80vw] opacity-[0.06]" />
      <nav aria-label="Menu" className="shell mt-28 flex flex-1 flex-col justify-center gap-1 pb-10">
        {nav.map((n, i) => (
          <div key={n.to} className="overflow-hidden">
            <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ duration: 0.8, delay: 0.25 + i * 0.07, ease }}>
              <Link to={n.to} onClick={onClose} className="group flex items-baseline justify-between border-b border-white/10 py-4">
                <span className="display text-[13vw] leading-none transition-colors group-hover:text-sun sm:text-7xl">{n.label}</span>
                <span className="eyebrow text-mist">{String(i + 1).padStart(2, '0')}</span>
              </Link>
            </motion.div>
          </div>
        ))}
      </nav>
      <motion.div className="shell flex items-end justify-between gap-6 pb-[max(2rem,env(safe-area-inset-bottom))]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, delay: 0.55, ease }}>
        <div className="text-sm text-mist">
          <p>+351 232 000 000</p>
          <p>Rua da Serra 120, Viseu</p>
        </div>
        <Button to="/test-drive" onClick={onClose}>
          Test drive <Arrow />
        </Button>
      </motion.div>
    </motion.div>
  )
}
