import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Img } from '../components/Img'
import { CarLine } from '../components/Brand'
import { Arrow, SectionHead } from '../components/ui'
import { StockSection } from '../components/StockSection'
import { featured as car } from '../lib/cars'
import { int, km, money, one } from '../lib/format'

function Hero() {
  return (
    <section className="relative bg-ink pt-[72px]" aria-labelledby="hero-title">
      <div className="relative aspect-[4/3] w-full lg:absolute lg:inset-0 lg:aspect-auto">
        <Img
          name="m4y-front"
          priority
          sizes="100vw"
          alt="BMW M4 Competition Austin Yellow numa estrada de serra, com Viseu ao fundo"
          className="size-full object-cover object-[50%_60%] lg:object-[72%_62%]"
        />
        <div aria-hidden="true" className="absolute inset-0 hidden lg:block scrim-hero" />
      </div>
      <div className="wrap relative grid grid-cols-12 gap-x-3 pb-8 pt-4 lg:min-h-[calc(100svh-72px)] lg:content-end lg:pb-12 lg:pt-12">
        <div className="col-span-12 lg:col-span-7">
          <p className="eyebrow">Stand automóvel · Viseu</p>
          <h1 id="hero-title" className="mt-2 font-display text-display text-paper">
            Carros com <span className="text-sun">caráter.</span>
          </h1>
          <p className="mt-3 max-w-[44ch] text-lead text-paper">Desportivos seminovos, escolhidos um a um, revistos e prontos para a estrada.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="#stock" className="btn btn-primary">
              Ver stock <Arrow />
            </a>
            <Link to="/test-drive" className="btn btn-secondary">
              Marca test drive
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Featured() {
  const [active, setActive] = useState(0)
  const stats = [
    { label: 'Potência', value: `${int(car.hp)}`, unit: 'cv' },
    { label: '0–100 km/h', value: one(car.accel), unit: 's' },
    { label: 'Quilómetros', value: km(car.km).replace(' km', ''), unit: 'km' },
  ]
  return (
    <section id="destaque" className="section border-t border-line bg-ink" aria-labelledby="destaque-title">
      <div className="wrap">
        <SectionHead
          id="destaque-title"
          eyebrow="Destaque do mês"
          title={
            <>
              {car.brand} {car.model}
            </>
          }
          intro={`${car.color} · ${car.year} · ${car.version}. ${car.description}`}
        />
        <div className="mt-6 grid grid-cols-12 gap-x-3 gap-y-4">
          <div className="col-span-12 lg:col-span-8" data-reveal>
            <div className="aspect-[4/3] overflow-hidden bg-ink-2">
              <Img name={car.images[active].name} alt={car.images[active].alt} sizes="(min-width: 1280px) 845px, (min-width: 1024px) 66vw, 100vw" className="size-full object-cover" />
            </div>
            <div className="mt-2 grid grid-cols-4 gap-2" role="group" aria-label="Escolher fotografia">
              {car.images.map((im, i) => (
                <button
                  key={im.name}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`relative block aspect-[4/3] overflow-hidden border-2 ${i === active ? 'border-sun' : 'border-transparent hover:border-paper'}`}
                >
                  <Img name={im.name} alt="" sizes="200px" className="size-full object-cover" />
                  <span className="sr-only">Ver fotografia: {im.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="col-span-12 flex flex-col lg:col-span-4" data-reveal>
            <dl className="grid grid-cols-1 gap-3 border-y border-line py-3 sm:grid-cols-3 lg:grid-cols-1">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-caption text-fog">{s.label}</dt>
                  <dd className="mt-0.5 font-display text-stat tabular text-paper">
                    {s.value}
                    <span className="ml-1 font-sans text-body font-semibold text-sun">{s.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-caption text-fog">Preço</p>
            <p className="font-display text-h2 tabular text-sun">{money(car.price)}</p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row lg:flex-col">
              <Link to={`/stock/${car.id}`} className="btn btn-primary">
                Ver este carro <Arrow />
              </Link>
              <Link to={`/test-drive?carro=${car.id}`} className="btn btn-secondary">
                Marca test drive
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const points = [
  {
    title: 'Escolhidos a dedo',
    text: 'Cada carro passa por 120 pontos de inspeção antes de entrar no stand. Se não o comprávamos para nós, não o vendemos.',
    paths: ['M21 34a13 13 0 1 1 0-26 13 13 0 0 1 0 26Z', 'M30.5 30.5 42 42', 'M15 21l4 4 8-8'],
  },
  {
    title: 'Garantia por escrito',
    text: 'Até 24 meses de garantia, sem letras pequenas e com oficinas parceiras em todo o país.',
    paths: ['M24 4 40 10v12c0 10-7 18-16 22C15 40 8 32 8 22V10Z', 'M17 24l5 5 9-10'],
  },
  {
    title: 'Histórico aberto',
    text: 'Quilómetros certificados, revisões e donos anteriores. Tudo o que sabemos, tu sabes também.',
    paths: ['M12 4h17l9 9v31H12Z', 'M29 4v9h9', 'M18 24h14M18 31h14M18 38h8'],
  },
  {
    title: 'Financiamento à medida',
    text: 'Simulas aqui e decides com calma. Aceitamos o teu carro como retoma e tratamos da papelada.',
    paths: ['M7 34a17 17 0 1 1 34 0', 'M24 34 33 23', 'M11 34h3M34 34h3M24 17v3M14 22l2 2M34 22l-2 2'],
  },
]

function Why() {
  return (
    <section id="porque" className="section border-t border-line bg-ink" aria-labelledby="porque-title">
      <div className="wrap">
        <SectionHead id="porque-title" eyebrow="Porquê a MiraSerra" title={<>Menos conversa. <span className="text-sun">Mais estrada.</span></>} intro="Somos um stand pequeno de propósito: poucos carros, todos bons, e alguém que te atende pelo nome." />
        <ul className="mt-6 grid grid-cols-12 gap-x-3 gap-y-3">
          {points.map((p) => (
            <li key={p.title} className="col-span-12 bg-ink-2 p-3 sm:col-span-6 lg:col-span-3 lg:p-4" data-reveal>
              <svg viewBox="0 0 48 48" className="size-6 text-sun" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                {p.paths.map((d) => (
                  <path key={d} d={d} />
                ))}
              </svg>
              <h3 className="mt-3 font-display text-h3 text-paper">{p.title}</h3>
              <p className="mt-1 text-body text-fog">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const quotes = [
  { quote: 'Disseram-me tudo sobre o carro antes de eu perguntar. Fui buscá-lo a Viseu e voltei pela serra só para o sentir.', name: 'Ricardo M.', place: 'Porto', car: 'BMW M4 Competition' },
  { quote: 'Sem pressão e sem truques. Fiz o test drive, pensei uma semana e o carro ainda lá estava à minha espera.', name: 'Ana S.', place: 'Coimbra', car: 'Volkswagen Golf GTI' },
  { quote: 'Trataram da retoma, do financiamento e da papelada. Eu só tive de escolher a música para a viagem.', name: 'Tiago F.', place: 'Viseu', car: 'Audi RS3 Sedan' },
]

function Testimonials() {
  return (
    <section id="testemunhos" className="section border-t border-line bg-ink" aria-labelledby="testemunhos-title">
      <div className="wrap">
        <SectionHead id="testemunhos-title" eyebrow="Testemunhos" title="Quem já levou." />
        <ul className="mt-6 grid grid-cols-12 gap-x-3 gap-y-3">
          {quotes.map((q) => (
            <li key={q.name} className="col-span-12 md:col-span-4" data-reveal>
              <figure className="flex h-full flex-col bg-ink-2 p-3 lg:p-4">
                <svg viewBox="0 0 32 24" className="h-3 w-4 text-sun" fill="currentColor" aria-hidden="true" focusable="false">
                  <path d="M0 24V13.6C0 5.9 4.4 1.3 12.4 0l1.3 3.3C9.4 4.6 7.4 7 7.2 10.4H13V24H0Zm18 0V13.6C18 5.9 22.4 1.3 30.4 0l1.3 3.3c-4.3 1.3-6.3 3.7-6.5 7.1H31V24H18Z" />
                </svg>
                <blockquote className="mt-3 flex-1 text-lead text-paper">
                  <p>{q.quote}</p>
                </blockquote>
                <figcaption className="mt-4 border-t border-line pt-2">
                  <span className="block text-body font-semibold text-paper">{q.name}, {q.place}</span>
                  <span className="block text-caption text-fog">Comprou um {q.car}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function TestDriveCta() {
  return (
    <section className="section border-t border-line bg-ink" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-3 gap-y-4 bg-ink-2 p-3 md:p-6 lg:p-8" data-reveal>
          <CarLine className="col-span-12 w-[240px]" />
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow">Test drive</p>
            <h2 id="cta-title" className="mt-2 font-display text-h2 text-paper">Sente-o antes de decidires.</h2>
            <p className="mt-3 max-w-prose text-body text-fog">Escolhe o carro, o dia e a hora. Confirmamos por telefone no mesmo dia e o carro fica à tua espera, revisto e com o depósito cheio.</p>
          </div>
          <div className="col-span-12 flex flex-col gap-2 sm:flex-row lg:col-span-5 lg:items-end lg:justify-end">
            <Link to="/test-drive" className="btn btn-primary">
              Marca test drive <Arrow />
            </Link>
            <a href="tel:+351232000000" className="btn btn-secondary">
              Ligar 232 000 000
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

const hours = [
  { d: 'Segunda a sexta', h: '9h30–19h00', days: [1, 2, 3, 4, 5] },
  { d: 'Sábado', h: '10h00–18h00', days: [6] },
  { d: 'Domingo', h: 'Fechado', days: [0] },
]

function MapArt() {
  return (
    <figure className="relative aspect-[4/3] overflow-hidden bg-ink-2">
      <svg viewBox="0 0 800 600" className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
        <g stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" fill="none">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${20 + i * 38} L800 ${-30 + i * 38 + ((i * 37) % 60)}`} />
          ))}
          {Array.from({ length: 14 }, (_, i) => (
            <path key={`v${i}`} d={`M${20 + i * 58} 0 L${60 + i * 58 - ((i * 41) % 90)} 600`} />
          ))}
        </g>
        <path d="M0 520 C 140 480, 260 560, 400 520 S 640 440, 800 500" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="16" fill="none" />
        <ellipse cx="440" cy="300" rx="150" ry="104" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="3" fill="none" />
        <g stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="3" fill="none">
          <path d="M0 450 C 120 410, 220 370, 320 320 S 560 220, 800 110" />
          <path d="M60 0 C 110 110, 190 210, 300 320 S 380 520, 420 600" />
          <path d="M0 230 C 140 240, 260 270, 380 300 S 640 380, 800 420" />
          <path d="M660 0 C 620 110, 580 190, 530 270 S 430 460, 350 600" />
        </g>
        <path d="M0 140 C 170 170, 300 220, 400 270 S 470 300, 480 302" stroke="#FFD523" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="480" cy="302" r="14" fill="#FFD523" stroke="#231F20" strokeWidth="5" />
      </svg>
      <figcaption className="absolute left-2 top-2 border border-line bg-ink p-2">
        <span className="block text-body font-semibold text-paper">MiraSerra</span>
        <span className="block text-caption text-fog">Rua da Serra 120, Viseu</span>
      </figcaption>
      <p className="absolute bottom-2 left-2 border border-line bg-ink px-1 text-caption text-fog">A25 · saída Viseu Centro</p>
    </figure>
  )
}

function Contacts() {
  const [today, setToday] = useState(-1)
  useEffect(() => setToday(new Date().getDay()), [])
  return (
    <section id="contactos" className="section border-t border-line bg-ink" aria-labelledby="contactos-title">
      <div className="wrap">
        <SectionHead id="contactos-title" eyebrow="Contactos" title={<>Passa cá. <span className="text-sun">O café é por nossa conta.</span></>} />
        <div className="mt-6 grid grid-cols-12 gap-x-3 gap-y-6">
          <div className="col-span-12 lg:col-span-5" data-reveal>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-caption font-semibold text-fog">Morada</dt>
                <dd className="mt-0.5 text-body text-paper">
                  Rua da Serra 120
                  <br />
                  3510-120 Viseu
                </dd>
              </div>
              <div>
                <dt className="text-caption font-semibold text-fog">Telefone e email</dt>
                <dd className="mt-0.5 text-body">
                  <a href="tel:+351232000000" className="link">+351 232 000 000</a>
                  <br />
                  <a href="mailto:ola@miraserra.pt" className="link">ola@miraserra.pt</a>
                </dd>
              </div>
            </dl>
            <table className="mt-4 w-full text-body">
              <caption className="mb-1 text-left text-caption font-semibold text-fog">Horário</caption>
              <tbody>
                {hours.map((h) => {
                  const isToday = h.days.includes(today)
                  return (
                    <tr key={h.d} className="border-b border-line">
                      <th scope="row" className="py-1 text-left font-normal text-paper">
                        {h.d}
                        {isToday && <span className="ml-1 text-caption font-semibold text-sun">(hoje)</span>}
                      </th>
                      <td className="py-1 text-right tabular text-paper">{h.h}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="https://www.google.com/maps/search/?api=1&query=Viseu" target="_blank" rel="noreferrer" className="btn btn-primary">
                Como chegar<span className="sr-only"> (abre numa nova janela)</span>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">
                Instagram<span className="sr-only"> (abre numa nova janela)</span>
              </a>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7" data-reveal>
            <MapArt />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <StockSection />
      <Why />
      <Testimonials />
      <TestDriveCta />
      <Contacts />
    </>
  )
}
