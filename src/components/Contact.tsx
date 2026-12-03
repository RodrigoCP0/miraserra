import { motion } from 'motion/react'
import { Arrow, Button, Reveal } from './ui'
import { Symbol } from './Brand'

const hours = [
  { d: 'Segunda a sexta', h: '9h30 – 19h00', days: [1, 2, 3, 4, 5] },
  { d: 'Sábado', h: '10h00 – 18h00', days: [6] },
  { d: 'Domingo', h: 'Fechado', days: [0] },
]

const roads = [
  'M-20 520 C 120 470, 220 430, 330 380 S 560 300, 700 250 S 900 180, 1020 120',
  'M60 -20 C 120 120, 200 220, 330 380 S 420 600, 470 720',
  'M-20 260 C 140 270, 260 300, 400 330 S 700 420, 1020 470',
  'M780 -20 C 740 120, 700 200, 640 300 S 520 520, 420 720',
  'M-20 640 C 200 600, 400 560, 560 520 S 860 470, 1020 430',
  'M300 -20 C 330 100, 360 200, 400 330',
  'M900 720 C 860 600, 820 520, 760 430 S 640 330, 560 300',
]
const minor = Array.from({ length: 22 }, (_, i) => {
  const y = 30 + i * 32
  return `M-20 ${y + ((i * 37) % 40)} L1020 ${y - 60 + ((i * 53) % 70)}`
})
const minorV = Array.from({ length: 18 }, (_, i) => {
  const x = 20 + i * 58
  return `M${x} -20 L${x + 80 - ((i * 41) % 120)} 720`
})

export function MapArt() {
  return (
    <div className="relative aspect-[10/7] w-full overflow-hidden bg-ink-2">
      <svg viewBox="0 0 1000 700" className="absolute inset-0 size-full" role="img" aria-label="Mapa estilizado de Viseu com a localização da MiraSerra">
        <defs>
          <radialGradient id="mapfade" cx="50%" cy="50%" r="70%">
            <stop offset="0.55" stopColor="#2A2627" stopOpacity="0" />
            <stop offset="1" stopColor="#2A2627" stopOpacity="1" />
          </radialGradient>
        </defs>
        <g stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1">
          {minor.map((d, i) => <path key={i} d={d} />)}
          {minorV.map((d, i) => <path key={`v${i}`} d={d} />)}
        </g>
        <path d="M-20 600 C 160 560, 260 640, 420 610 S 700 520, 1020 590" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="18" fill="none" />
        <ellipse cx="560" cy="340" rx="170" ry="120" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="3" fill="none" />
        <g fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="3">
          {roads.map((d, i) => (
            <motion.path key={i} d={d} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, delay: i * 0.12, ease: [0.65, 0, 0.35, 1] }} />
          ))}
        </g>
        <motion.path d="M-20 160 C 200 200, 360 250, 470 310 S 560 345, 600 352" stroke="#FFD523" strokeWidth="4" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, delay: 0.6, ease: [0.65, 0, 0.35, 1] }} />
        <text x="96" y="150" fill="#A3A0A0" fontSize="15" fontFamily="Inter" letterSpacing="3">A25 · AVEIRO</text>
        <text x="610" y="236" fill="#A3A0A0" fontSize="15" fontFamily="Inter" letterSpacing="3">CENTRO</text>
        <text x="740" y="610" fill="#A3A0A0" fontSize="15" fontFamily="Inter" letterSpacing="3">RIO PAVIA</text>
        <rect width="1000" height="700" fill="url(#mapfade)" />
      </svg>
      <div className="absolute left-[60%] top-[50.3%] -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 m-auto size-5 animate-ping-slow rounded-full bg-sun" />
        <span className="relative block size-5 rounded-full border-4 border-ink bg-sun shadow-[0_0_0_1px_#FFD523]" />
      </div>
      <div className="absolute left-[60%] top-[50.3%] ml-6 -translate-y-[130%] whitespace-nowrap bg-ink px-4 py-3 shadow-2xl">
        <Symbol className="mb-2 w-7" />
        <p className="text-sm font-semibold">MiraSerra</p>
        <p className="text-xs text-mist">Rua da Serra 120</p>
      </div>
    </div>
  )
}

export function ContactBlock({ heading = true }: { heading?: boolean }) {
  const today = new Date().getDay()
  return (
    <section className="bg-ink py-16 md:py-24" aria-labelledby={heading ? 'contact-title' : undefined} aria-label={heading ? undefined : 'Contactos e localização'}>
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          {heading && (
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-sun"><span className="h-px w-8 bg-sun" />Visita-nos</p>
              <h2 id="contact-title" className="display mt-6 text-[clamp(2.6rem,6vw,5.5rem)]">Passa cá. <span className="text-sun">O café é por nossa conta.</span></h2>
            </Reveal>
          )}
          <Reveal delay={0.1} className={heading ? 'mt-12' : ''}>
            <dl className="grid gap-8 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-mist">Morada</dt>
                <dd className="mt-3 text-lg leading-snug">Rua da Serra 120<br />3510-120 Viseu</dd>
              </div>
              <div>
                <dt className="eyebrow text-mist">Fala connosco</dt>
                <dd className="mt-3 space-y-1 text-lg leading-snug">
                  <a href="tel:+351232000000" className="block hover:text-sun">+351 232 000 000</a>
                  <a href="mailto:ola@miraserra.pt" className="block hover:text-sun">ola@miraserra.pt</a>
                </dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <p className="eyebrow text-mist">Horário</p>
            <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {hours.map((h) => {
                const isToday = h.days.includes(today)
                return (
                  <li key={h.d} className={`flex items-center justify-between py-3.5 ${isToday ? 'text-white' : 'text-white/75'}`}>
                    <span className="flex items-center gap-3">
                      {isToday && <span className="size-1.5 rounded-full bg-sun" aria-hidden />}
                      {h.d}
                      {isToday && <span className="eyebrow text-[0.6rem] text-sun">Hoje</span>}
                    </span>
                    <span className="tabular">{h.h}</span>
                  </li>
                )
              })}
            </ul>
          </Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3">
            <Button href="https://maps.google.com/?q=Viseu" ariaLabel="Abrir direções no mapa (abre numa nova janela)">Como chegar <Arrow className="size-4 -rotate-45" /></Button>
            <Button href="https://instagram.com/" variant="ghost" ariaLabel="Instagram da MiraSerra (abre numa nova janela)">Instagram</Button>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7 lg:self-center" delay={0.15}>
          <MapArt />
        </Reveal>
      </div>
    </section>
  )
}
