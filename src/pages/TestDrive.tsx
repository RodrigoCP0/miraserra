import { useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Img } from '../components/Img'
import { CarLine } from '../components/Brand'
import { Arrow, Button, Eyebrow, SplitWords } from '../components/ui'
import { cars, getCar } from '../lib/cars'
import { CarCard } from '../components/CarCard'
import { money } from '../lib/format'
import { ease } from '../lib/intro'
import { scrollToEl } from '../lib/scroll'

const steps = ['Carro', 'Data', 'Contactos'] as const
const slots = ['10:00', '11:30', '14:30', '16:00', '17:30']
const dayFmt = new Intl.DateTimeFormat('pt-PT', { weekday: 'short' })
const monthFmt = new Intl.DateTimeFormat('pt-PT', { month: 'short' })
const longFmt = new Intl.DateTimeFormat('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })

function nextDays() {
  const out: Date[] = []
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  while (out.length < 12) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0) out.push(new Date(d))
  }
  return out
}

type Form = { name: string; phone: string; email: string; notes: string; consent: boolean }
type Errors = Partial<Record<keyof Form | 'car' | 'date' | 'slot', string>>

export default function TestDrive() {
  const [params] = useSearchParams()
  const pre = getCar(params.get('carro') ?? undefined)
  const [step, setStep] = useState(pre ? 1 : 0)
  const [dir, setDir] = useState(1)
  const [carId, setCarId] = useState<string | null>(pre?.id ?? null)
  const [date, setDate] = useState<Date | null>(null)
  const [slot, setSlot] = useState<string | null>(null)
  const [form, setForm] = useState<Form>({ name: '', phone: '', email: '', notes: '', consent: false })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const days = useMemo(nextDays, [])
  const car = getCar(carId ?? undefined)
  const top = useRef<HTMLDivElement>(null)

  const validate = (s: number): Errors => {
    const e: Errors = {}
    if (s === 0 && !carId) e.car = 'Escolhe o carro que queres conduzir.'
    if (s === 1) {
      if (!date) e.date = 'Escolhe um dia.'
      if (!slot) e.slot = 'Escolhe uma hora.'
    }
    if (s === 2) {
      if (form.name.trim().length < 2) e.name = 'Diz-nos o teu nome.'
      if (!/^(\+351\s?)?[29]\d{2}\s?\d{3}\s?\d{3}$/.test(form.phone.trim())) e.phone = 'Indica um número português válido, por exemplo 912 345 678.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = 'Indica um email válido.'
      if (!form.consent) e.consent = 'Precisamos da tua autorização para te contactar.'
    }
    return e
  }

  const goTo = (n: number) => {
    setDir(n > step ? 1 : -1)
    setStep(n)
    setErrors({})
    if (top.current) scrollToEl(top.current, -100)
  }

  const next = () => {
    const e = validate(step)
    setErrors(e)
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0]
      window.setTimeout(() => document.getElementById(`f-${first}`)?.focus(), 50)
      return
    }
    if (step < 2) goTo(step + 1)
    else {
      setSent(true)
      if (top.current) scrollToEl(top.current, -100)
    }
  }

  const field = (k: keyof Form) => ({
    id: `f-${k}`,
    value: form[k] as string,
    onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [k]: ev.target.value }))
      if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
    },
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `e-${k}` : undefined,
  })

  const inputCls = (k: keyof Form) => `peer w-full border-b bg-transparent pb-3 pt-7 text-lg outline-none transition-colors placeholder:text-transparent focus:border-sun ${errors[k] ? 'border-sun' : 'border-white/20'}`
  const labelCls = 'pointer-events-none absolute left-0 top-7 text-lg text-white/70 transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-sun peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs'
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <motion.p id={`e-${k}`} role="alert" className="mt-2 text-sm text-sun" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
        {errors[k]}
      </motion.p>
    ) : null

  const highlights = cars.filter((c) => c.id !== carId).sort((a, b) => b.added - a.added).slice(0, 3)

  return (
    <>
    <section className="relative min-h-svh bg-ink pb-16 pt-32 md:pb-24 md:pt-40" aria-labelledby="td-title">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <aside className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Eyebrow>Test drive</Eyebrow>
            <h1 id="td-title" className="display mt-6 text-[clamp(3rem,5.6vw,5.6rem)]">
              <SplitWords text="Sente-o primeiro." accent={['primeiro.']} />
            </h1>
            <p className="mt-6 max-w-sm text-white/70">Três passos, um minuto. Confirmamos por telefone no mesmo dia.</p>
            <AnimatePresence mode="wait">
              {car && (
                <motion.div key={car.id} className="mt-10 hidden overflow-hidden lg:block" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.6, ease }}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Img name={car.images[0].name} alt={car.images[0].alt} sizes="30vw" className="size-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 h-[3px] bg-sun" />
                  </div>
                  <p className="eyebrow mt-4 text-[0.65rem] text-mist">{car.brand} · {car.color}</p>
                  <p className="display mt-1 text-2xl">{car.model}</p>
                  {date && slot && <p className="mt-2 text-sm text-sun first-letter:uppercase">{longFmt.format(date)}, às {slot}</p>}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </aside>

        <div ref={top} className="min-w-0 lg:col-span-8">
          {!sent && (
            <ol className="mb-12 grid grid-cols-3 gap-2" aria-label="Passos">
              {steps.map((s, i) => (
                <li key={s}>
                  <button type="button" disabled={i > step} onClick={() => i < step && goTo(i)} className="w-full text-left disabled:cursor-default" aria-current={i === step ? 'step' : undefined}>
                    <span className="relative block h-[3px] overflow-hidden bg-white/15">
                      <motion.span className="absolute inset-0 origin-left bg-sun" initial={false} animate={{ scaleX: i <= step ? 1 : 0 }} transition={{ duration: 0.8, ease }} />
                    </span>
                    <span className={`mt-3 flex items-baseline gap-2 text-sm font-semibold ${i <= step ? 'text-white' : 'text-white/70'}`}>
                      <span className="tabular text-xs text-sun">0{i + 1}</span> {s}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          )}

          <AnimatePresence mode="wait" custom={dir}>
            {sent ? (
              <motion.div key="ok" className="flex flex-col items-start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} role="status">
                <svg viewBox="0 0 80 80" className="size-24 text-sun" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <motion.circle cx="40" cy="40" r="36" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }} />
                  <motion.path d="M25 41l10 10 20-22" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.9, ease: [0.65, 0, 0.35, 1] }} />
                </svg>
                <h2 className="display mt-10 text-[clamp(3rem,8vw,7rem)]">
                  <SplitWords text="Está marcado." accent={['marcado.']} delay={0.6} />
                </h2>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9, ease }}>
                  <p className="mt-6 max-w-lg text-lg text-white/75">
                    Obrigado, {form.name.trim().split(' ')[0]}. Ligamos-te para o {form.phone} para confirmar o test drive do {car?.brand} {car?.model}
                    {date && slot ? <> na {longFmt.format(date)}, às {slot}</> : null}.
                  </p>
                  <CarLine className="mt-12 w-full max-w-xl" delay={1.3} duration={2} />
                  <div className="mt-12 flex flex-wrap gap-3">
                    <Button to="/stock">Ver mais carros <Arrow /></Button>
                    <Button to="/" variant="ghost">Voltar ao início</Button>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              <motion.form
                key={step}
                custom={dir}
                noValidate
                onSubmit={(e) => {
                  e.preventDefault()
                  next()
                }}
                variants={{ enter: (d: number) => ({ opacity: 0, x: d * 60 }), center: { opacity: 1, x: 0 }, exit: (d: number) => ({ opacity: 0, x: d * -60 }) }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease }}
              >
                {step === 0 && (
                  <fieldset className="min-w-0">
                    <legend className="display text-3xl md:text-4xl">Que carro queres conduzir?</legend>
                    <div id="f-car" tabIndex={-1} role="radiogroup" aria-label="Carro" aria-describedby={errors.car ? 'e-car' : undefined} className="mt-8 grid gap-3 outline-none sm:grid-cols-2">
                      {cars.map((c) => {
                        const on = carId === c.id
                        return (
                          <button
                            type="button"
                            role="radio"
                            aria-checked={on}
                            key={c.id}
                            onClick={() => {
                              setCarId(c.id)
                              setErrors({})
                            }}
                            className={`group relative flex items-center gap-4 overflow-hidden border p-3 text-left transition-colors duration-300 ${on ? 'border-sun bg-sun/[0.07]' : 'border-white/12 hover:border-white/35'}`}
                          >
                            <span className="relative h-16 w-24 shrink-0 overflow-hidden">
                              <Img name={c.images[0].name} alt="" sizes="96px" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-semibold leading-snug">{c.brand} {c.model}</span>
                              <span className="mt-0.5 block text-sm text-white/75">{c.color} · {money(c.price)}</span>
                            </span>
                            <span className={`mr-1 flex size-5 shrink-0 items-center justify-center rounded-full border ${on ? 'border-sun bg-sun' : 'border-white/30'}`}>
                              {on && <motion.span layoutId="radio" className="size-2 rounded-full bg-ink" />}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                    {err('car')}
                  </fieldset>
                )}

                {step === 1 && (
                  <fieldset className="min-w-0">
                    <legend className="display text-3xl md:text-4xl">Quando te dá jeito?</legend>
                    <p className="eyebrow mt-8 text-mist">Dia</p>
                    <div id="f-date" tabIndex={-1} role="radiogroup" aria-label="Dia" className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] mt-4 flex gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-2 outline-none lg:mx-0 lg:grid lg:grid-cols-6 lg:px-0">
                      {days.map((d) => {
                        const on = date?.toDateString() === d.toDateString()
                        return (
                          <button
                            key={d.toISOString()}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            aria-label={longFmt.format(d)}
                            onClick={() => {
                              setDate(d)
                              setErrors((e) => ({ ...e, date: undefined }))
                            }}
                            className={`flex w-20 shrink-0 flex-col items-center border py-4 transition-colors lg:w-auto ${on ? 'border-sun bg-sun text-ink' : 'border-white/12 hover:border-white/40'}`}
                          >
                            <span className={`text-xs uppercase ${on ? 'text-ink/70' : 'text-white/70'}`}>{dayFmt.format(d).replace('.', '')}</span>
                            <span className="display tabular mt-1 text-3xl">{d.getDate()}</span>
                            <span className={`text-xs ${on ? 'text-ink/70' : 'text-white/70'}`}>{monthFmt.format(d).replace('.', '')}</span>
                          </button>
                        )
                      })}
                    </div>
                    {err('date')}
                    <p className="eyebrow mt-10 text-mist">Hora</p>
                    <div id="f-slot" tabIndex={-1} role="radiogroup" aria-label="Hora" className="mt-4 flex flex-wrap gap-2 outline-none">
                      {slots.map((s) => {
                        const on = slot === s
                        return (
                          <button
                            key={s}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            onClick={() => {
                              setSlot(s)
                              setErrors((e) => ({ ...e, slot: undefined }))
                            }}
                            className={`tabular h-12 min-w-24 border px-5 font-semibold transition-colors ${on ? 'border-sun bg-sun text-ink' : 'border-white/12 hover:border-white/40'}`}
                          >
                            {s}
                          </button>
                        )
                      })}
                    </div>
                    {err('slot')}
                  </fieldset>
                )}

                {step === 2 && (
                  <fieldset className="min-w-0">
                    <legend className="display text-3xl md:text-4xl">Como te contactamos?</legend>
                    <div className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                      <div className="relative sm:col-span-2">
                        <input type="text" autoComplete="name" placeholder="Nome" className={inputCls('name')} {...field('name')} />
                        <label htmlFor="f-name" className={labelCls}>Nome</label>
                        {err('name')}
                      </div>
                      <div className="relative">
                        <input type="tel" inputMode="tel" autoComplete="tel" placeholder="Telemóvel" className={inputCls('phone')} {...field('phone')} />
                        <label htmlFor="f-phone" className={labelCls}>Telemóvel</label>
                        {err('phone')}
                      </div>
                      <div className="relative">
                        <input type="email" autoComplete="email" placeholder="Email" className={inputCls('email')} {...field('email')} />
                        <label htmlFor="f-email" className={labelCls}>Email</label>
                        {err('email')}
                      </div>
                      <div className="relative sm:col-span-2">
                        <textarea rows={2} placeholder="Notas" className={`${inputCls('notes')} resize-none`} {...field('notes')} />
                        <label htmlFor="f-notes" className={labelCls}>Notas (opcional)</label>
                      </div>
                    </div>
                    <label htmlFor="f-consent" className="mt-8 flex cursor-pointer items-start gap-4">
                      <input
                        id="f-consent"
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, consent: e.target.checked }))
                          setErrors((er) => ({ ...er, consent: undefined }))
                        }}
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? 'e-consent' : undefined}
                        className="peer sr-only"
                      />
                      <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center border border-white/30 transition-colors peer-checked:border-sun peer-checked:bg-sun peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sun">
                        <svg viewBox="0 0 12 12" className={`size-3 text-ink ${form.consent ? 'opacity-100' : 'opacity-0'}`} fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 6l3 3 5-6" /></svg>
                      </span>
                      <span className="text-sm text-white/70">Aceito que a MiraSerra me contacte sobre este test drive. Não enviamos publicidade.</span>
                    </label>
                    {err('consent')}
                  </fieldset>
                )}

                <div className="mt-14 flex items-center justify-between gap-4 border-t border-white/10 pt-8">
                  {step > 0 ? (
                    <button type="button" onClick={() => goTo(step - 1)} className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-white/70 hover:text-white">
                      <Arrow className="size-4 rotate-180" /> Voltar
                    </button>
                  ) : (
                    <Link to="/stock" className="text-sm text-white/75 hover:text-white">Ainda a ver o stock?</Link>
                  )}
                  <Button type="submit">
                    {step < 2 ? 'Continuar' : 'Marcar test drive'} <Arrow />
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
    <section className="border-t border-white/10 bg-ink-2 py-16 md:py-24" aria-labelledby="td-more">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Em destaque</Eyebrow>
            <h2 id="td-more" className="display mt-6 text-[clamp(2.4rem,5vw,4.5rem)]">Ainda a decidir?</h2>
          </div>
          <div className="flex flex-col gap-1 text-white/80 md:text-right">
            <a href="tel:+351232000000" className="text-lg font-semibold text-white hover:text-sun">+351 232 000 000</a>
            <a href="mailto:ola@miraserra.pt" className="hover:text-sun">ola@miraserra.pt</a>
            <span>Rua da Serra 120, Viseu · Seg a Sáb</span>
          </div>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((c) => (
            <CarCard key={c.id} car={c} />
          ))}
        </div>
      </div>
    </section>
    </>
  )
}
