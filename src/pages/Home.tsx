import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Img } from '../components/Img'
import { CarDivider } from '../components/Brand'
import { Arrow, SectionHead } from '../components/ui'
import { StockSection } from '../components/StockSection'
import { cars } from '../lib/cars'

function Hero() {
  return (
    <section className="hero-split on-sun relative pt-[72px] lg:min-h-[calc(var(--h)+72px)]" aria-labelledby="hero-title">
      <div className="wrap relative z-10 grid grid-cols-12 gap-x-3 pb-6 pt-6 lg:min-h-[var(--h)] lg:content-center lg:py-12">
        <div className="col-span-12 lg:col-span-6">
          <p className="eyebrow">MiraSerra · Stand automóvel em Viseu</p>
          <h1 id="hero-title" className="mt-2 font-display text-display text-ink">
            Aqui o difícil é escolher.
          </h1>
          <p className="mt-4 max-w-[40ch] text-lead text-ink">Desportivos seminovos, escolhidos um a um, revistos e com garantia.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="#stock" className="btn btn-ink">
              Ver stock <Arrow />
            </a>
            <Link to="/test-drive" className="btn btn-outline-ink">
              Marca test drive
            </Link>
          </div>
        </div>
      </div>
      <div className="cut-hero-photo tint relative -mt-6 aspect-[4/3] w-full overflow-hidden bg-ink lg:absolute lg:bottom-0 lg:left-[52%] lg:right-0 lg:top-[72px] lg:mt-0 lg:aspect-auto lg:w-auto">
        <div aria-hidden="true" className="absolute inset-0 hidden scale-110 blur-[24px] brightness-[.6] lg:block">
          <Img name="m4y-front" alt="" sizes="48vw" className="size-full object-cover" />
        </div>
        <div className="relative size-full lg:absolute lg:bottom-0 lg:right-0 lg:size-auto lg:w-full lg:[mask-image:linear-gradient(to_bottom,transparent_0,#000_22%)]">
          <Img
            name="m4y-front"
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
            alt="BMW M4 Competition Austin Yellow numa estrada de serra, com Viseu ao fundo"
            className="size-full object-cover lg:aspect-[4/3] lg:h-auto"
          />
        </div>
      </div>
    </section>
  )
}

const facts = [
  { n: '+120', label: 'pontos de inspeção em cada carro' },
  { n: '24', label: 'meses de garantia, por escrito' },
  { n: String(cars.length), label: 'desportivos selecionados em stock' },
  { n: '48 h', label: 'para tratar de toda a papelada' },
]

function Facts() {
  return (
    <section className="bg-ink py-8 lg:py-12" aria-label="A MiraSerra em números">
      <dl className="wrap grid grid-cols-12 gap-x-3 gap-y-4">
        {facts.map((f) => (
          <div key={f.label} className="col-span-6 border-l-2 border-sun pl-2 lg:col-span-3" data-reveal>
            <dt className="sr-only">{f.label}</dt>
            <dd>
              <span className="block font-display text-stat tabular text-sun">{f.n}</span>
              <span className="mt-1 block max-w-[22ch] text-body text-paper">{f.label}</span>
            </dd>
          </div>
        ))}
      </dl>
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
    <section id="porque" className="on-sun cut-top pb-8 lg:pb-12" aria-labelledby="porque-title">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-3" data-reveal>
          <div className="col-span-12 lg:col-span-8">
            <p className="eyebrow">Porquê a MiraSerra</p>
            <h2 id="porque-title" className="mt-2 font-display text-h2 text-ink">Menos conversa. Mais estrada.</h2>
            <p className="mt-3 max-w-prose text-body text-ink">Somos um stand pequeno de propósito: poucos carros, todos bons, e alguém que te atende pelo nome.</p>
          </div>
        </div>
        <ol className="mt-6 grid grid-cols-12 gap-x-3 gap-y-4">
          {points.map((p, i) => (
            <li key={p.title} className="col-span-12 border-t-2 border-ink pt-3 sm:col-span-6 lg:col-span-3" data-reveal>
              <div className="flex items-start justify-between gap-2">
                <span className="font-display text-stat tabular text-ink" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <svg viewBox="0 0 48 48" className="size-6 text-ink" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  {p.paths.map((d) => (
                    <path key={d} d={d} />
                  ))}
                </svg>
              </div>
              <h3 className="mt-3 font-display text-h3 text-ink">{p.title}</h3>
              <p className="mt-1 text-body text-ink">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const quotes = [
  { quote: 'Disseram-me tudo sobre o carro antes de eu perguntar. Fui buscá-lo a Viseu e voltei pela serra só para o sentir.', name: 'Ricardo M.', place: 'Porto', car: 'bmw-m4-competition-g82-preto' },
  { quote: 'Sem pressão e sem truques. Fiz o test drive, pensei uma semana e o carro ainda lá estava à minha espera.', name: 'Ana S.', place: 'Coimbra', car: 'vw-golf-gti-performance' },
  { quote: 'Trataram da retoma, do financiamento e da papelada. Eu só tive de escolher a música para a viagem.', name: 'Tiago F.', place: 'Viseu', car: 'audi-rs3-sedan-nardo' },
]

function Testimonials() {
  return (
    <section id="testemunhos" className="section bg-ink" aria-labelledby="testemunhos-title">
      <div className="wrap">
        <SectionHead id="testemunhos-title" eyebrow="Testemunhos" title="Quem já levou." />
        <ul tabIndex={0} aria-label="Testemunhos de clientes. Desliza para ver mais." className="no-scrollbar -mx-3 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 md:mx-0 md:grid md:grid-cols-12 md:overflow-visible md:px-0">
          {quotes.map((q) => {
            const c = cars.find((x) => x.id === q.car)!
            return (
              <li key={q.name} className="w-[85%] shrink-0 snap-start md:col-span-4 md:w-auto" data-reveal>
                <figure className="flex h-full flex-col bg-ink-2">
                  <div className="aspect-[4/3] overflow-hidden">
                    <Img name={c.images[0].name} alt="" sizes="(min-width: 768px) 33vw, 85vw" className="size-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-3">
                    <svg viewBox="0 0 32 24" className="h-3 w-4 text-sun" fill="currentColor" aria-hidden="true" focusable="false">
                      <path d="M0 24V13.6C0 5.9 4.4 1.3 12.4 0l1.3 3.3C9.4 4.6 7.4 7 7.2 10.4H13V24H0Zm18 0V13.6C18 5.9 22.4 1.3 30.4 0l1.3 3.3c-4.3 1.3-6.3 3.7-6.5 7.1H31V24H18Z" />
                    </svg>
                    <blockquote className="mt-2 flex-1 text-body text-paper">
                      <p>{q.quote}</p>
                    </blockquote>
                    <figcaption className="mt-3 border-t border-line pt-2">
                      <span className="block text-body font-semibold text-paper">{q.name}, {q.place}</span>
                      <span className="block text-caption text-fog">Comprou um {c.brand} {c.model}</span>
                    </figcaption>
                  </div>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

type Quick = { name: string; phone: string; car: string }

function TestDriveBanner() {
  const [f, setF] = useState<Quick>({ name: '', phone: '', car: '' })
  const [err, setErr] = useState<Partial<Record<keyof Quick, string>>>({})
  const [sent, setSent] = useState(false)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const x: Partial<Record<keyof Quick, string>> = {}
    if (f.name.trim().length < 2) x.name = 'Escreve o teu nome.'
    if (!/^(\+351\s?)?[29]\d{2}\s?\d{3}\s?\d{3}$/.test(f.phone.trim())) x.phone = 'Indica um número com 9 algarismos.'
    if (!f.car) x.car = 'Escolhe um carro.'
    setErr(x)
    if (!Object.keys(x).length) setSent(true)
    else document.getElementById(`q-${Object.keys(x)[0]}`)?.focus()
  }
  const msg = (k: keyof Quick) =>
    err[k] ? (
      <p id={`qe-${k}`} className="mt-1 text-caption font-semibold text-sun">
        <span aria-hidden="true">⚠ </span>
        <span className="sr-only">Erro: </span>
        {err[k]}
      </p>
    ) : null
  const car = cars.find((c) => c.id === f.car)
  return (
    <section id="test-drive" className="section relative overflow-hidden bg-ink" aria-labelledby="banner-title">
      <div className="wrap grid grid-cols-12 gap-x-3 gap-y-6">
        <div className="relative col-span-12 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:self-center">
          <div className="tint relative aspect-[4/3]">
            <Img name="m4y-rear" alt="Traseira do BMW M4 Competition Austin Yellow" sizes="(min-width: 1280px) 740px, (min-width: 1024px) 58vw, 100vw" className="size-full object-cover" />
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:col-start-1 lg:row-start-1" data-reveal>
          <p className="eyebrow">Test drive</p>
          <h2 id="banner-title" className="mt-2 font-display text-h2 text-paper">
            Sente-o antes de <span className="text-sun">decidires.</span>
          </h2>
          <p className="mt-3 max-w-[44ch] text-body text-paper">Deixa o nome e o telemóvel. Ligamos-te no mesmo dia útil para combinar a hora, e o carro fica à tua espera, revisto e com o depósito cheio.</p>
          <p className="mt-3 text-body">
            <Link to="/test-drive" className="link">Prefiro escolher dia e hora no formulário completo</Link>
          </p>
        </div>
        <div className="col-span-12 md:col-span-8 lg:col-span-5 lg:col-start-1 lg:row-start-2" data-reveal>
          <div className="bg-ink-2 p-3 lg:p-4">
            {sent ? (
              <div role="status">
                <h3 className="font-display text-h3 text-paper">Obrigado, {f.name.trim().split(' ')[0]}.</h3>
                <p className="mt-2 text-body text-fog">Ligamos-te para o {f.phone} hoje ou no próximo dia útil para marcar o test drive do {car?.brand} {car?.model}.</p>
                <Link to={`/test-drive?carro=${f.car}`} className="btn btn-secondary mt-3">Escolher já o dia e a hora</Link>
              </div>
            ) : (
              <form noValidate onSubmit={submit} aria-label="Pedido rápido de test drive">
                <h3 className="font-display text-h3 text-paper">Pedido rápido</h3>
                <div className="mt-3 space-y-3">
                  <div>
                    <label htmlFor="q-name" className="text-body font-semibold text-paper">Nome</label>
                    <input id="q-name" className="field mt-1" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={err.name ? true : undefined} aria-describedby={err.name ? 'qe-name' : undefined} />
                    {msg('name')}
                  </div>
                  <div>
                    <label htmlFor="q-phone" className="text-body font-semibold text-paper">Telemóvel</label>
                    <input id="q-phone" type="tel" inputMode="tel" className="field mt-1" autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} aria-invalid={err.phone ? true : undefined} aria-describedby={err.phone ? 'qe-phone' : undefined} />
                    {msg('phone')}
                  </div>
                  <div>
                    <label htmlFor="q-car" className="text-body font-semibold text-paper">Carro</label>
                    <select id="q-car" className="field mt-1" value={f.car} onChange={(e) => setF({ ...f, car: e.target.value })} aria-invalid={err.car ? true : undefined} aria-describedby={err.car ? 'qe-car' : undefined}>
                      <option value="">Escolhe um carro</option>
                      {cars.map((c) => (
                        <option key={c.id} value={c.id}>{c.brand} {c.model} · {c.color}</option>
                      ))}
                    </select>
                    {msg('car')}
                  </div>
                </div>
                <button type="submit" className="btn btn-primary mt-4 w-full">
                  Pedir test drive <Arrow />
                </button>
                <p className="mt-2 text-caption text-fog">Demonstração: este formulário não envia dados.</p>
              </form>
            )}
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
    <section id="contactos" className="section bg-ink" aria-labelledby="contactos-title">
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
                {hours.map((h) => (
                  <tr key={h.d} className="border-b border-line">
                    <th scope="row" className="py-1 text-left font-normal text-paper">
                      {h.d}
                      {h.days.includes(today) && <span className="ml-1 text-caption font-semibold text-sun">(hoje)</span>}
                    </th>
                    <td className="py-1 text-right tabular text-paper">{h.h}</td>
                  </tr>
                ))}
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
      <Facts />
      <StockSection />
      <Why />
      <Testimonials />
      <TestDriveBanner />
      <CarDivider className="pt-8 lg:pt-12" />
      <Contacts />
    </>
  )
}
