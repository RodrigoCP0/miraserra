import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Img } from '../components/Img'
import { CarLine } from '../components/Brand'
import { Arrow } from '../components/ui'
import { cars, getCar } from '../lib/cars'
import { money } from '../lib/format'

const steps = ['Carro', 'Data e hora', 'Contactos'] as const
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
type Key = keyof Form | 'car' | 'date' | 'slot'
type Errors = Partial<Record<Key, string>>
const labels: Record<Key, string> = { car: 'Carro', date: 'Dia', slot: 'Hora', name: 'Nome', phone: 'Telemóvel', email: 'Email', notes: 'Notas', consent: 'Autorização de contacto' }

function ErrorText({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null
  return (
    <p id={id} className="mt-1 flex items-start gap-1 text-body font-semibold text-sun">
      <svg viewBox="0 0 16 16" className="mt-0.5 size-2 shrink-0" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M8 1 15 14H1L8 1Zm-.9 5v4h1.8V6H7.1Zm0 5v1.8h1.8V11H7.1Z" />
      </svg>
      <span>
        <span className="sr-only">Erro: </span>
        {msg}
      </span>
    </p>
  )
}

export default function TestDrive() {
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [carId, setCarId] = useState<string | null>(null)
  const [days, setDays] = useState<Date[]>([])
  const [date, setDate] = useState<string | null>(null)
  const [slot, setSlot] = useState<string | null>(null)
  const [form, setForm] = useState<Form>({ name: '', phone: '', email: '', notes: '', consent: false })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const summary = useRef<HTMLDivElement>(null)
  const done = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    setDays(nextDays())
    const pre = getCar(params.get('carro') ?? undefined)
    if (pre) {
      setCarId(pre.id)
      setStep(1)
    }
  }, [params])

  const car = getCar(carId ?? undefined)
  const dateObj = days.find((d) => d.toISOString() === date)

  const validate = (s: number): Errors => {
    const e: Errors = {}
    if (s === 0 && !carId) e.car = 'Escolhe o carro que queres conduzir.'
    if (s === 1) {
      if (!date) e.date = 'Escolhe um dia.'
      if (!slot) e.slot = 'Escolhe uma hora.'
    }
    if (s === 2) {
      if (form.name.trim().length < 2) e.name = 'Escreve o teu nome.'
      if (!/^(\+351\s?)?[29]\d{2}\s?\d{3}\s?\d{3}$/.test(form.phone.trim())) e.phone = 'Indica um número português com 9 algarismos, por exemplo 912 345 678.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = 'Indica um email válido, por exemplo nome@exemplo.pt.'
      if (!form.consent) e.consent = 'Precisamos da tua autorização para te contactarmos.'
    }
    return e
  }

  const goTo = (n: number) => {
    setStep(n)
    setErrors({})
    requestAnimationFrame(() => heading.current?.focus())
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate(step)
    setErrors(e)
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summary.current?.focus())
      return
    }
    if (step < 2) goTo(step + 1)
    else {
      setSent(true)
      requestAnimationFrame(() => done.current?.focus())
    }
  }

  const fieldProps = (k: keyof Form) => ({
    id: `f-${k}`,
    name: k,
    value: form[k] as string,
    onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: ev.target.value })),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': [`h-${k}`, errors[k] ? `e-${k}` : ''].filter(Boolean).join(' ') || undefined,
    className: 'field mt-1',
  })

  const errorList = Object.entries(errors).filter(([, v]) => v) as [Key, string][]

  return (
    <section className="bg-ink pb-8 pt-[104px] lg:pb-12 lg:pt-[136px]" aria-labelledby="td-title">
      <div className="wrap grid grid-cols-12 gap-x-3 gap-y-6">
        <div className="col-span-12 lg:col-span-8">
          <p className="eyebrow">Test drive</p>
          <h1 id="td-title" className="mt-2 font-display text-display text-paper">
            Marca o teu <span className="text-sun">test drive.</span>
          </h1>
          <p className="mt-3 max-w-prose text-body text-fog">Três passos, um minuto. Confirmamos por telefone no mesmo dia útil. Este formulário é uma demonstração e não envia dados.</p>

          {!sent ? (
            <>
              <ol className="mt-6 grid grid-cols-3 gap-2" aria-label="Passos">
                {steps.map((s, i) => (
                  <li key={s} aria-current={i === step ? 'step' : undefined}>
                    <span className={`block h-0.5 ${i <= step ? 'bg-sun' : 'bg-mute'}`} aria-hidden="true" />
                    {i < step ? (
                      <button type="button" onClick={() => goTo(i)} className="mt-1 text-left text-body font-semibold text-paper underline decoration-sun decoration-2 underline-offset-4">
                        {i + 1}. {s}<span className="sr-only"> (concluído, editar)</span>
                      </button>
                    ) : (
                      <span className={`mt-1 block text-body font-semibold ${i === step ? 'text-paper' : 'text-mute'}`}>
                        {i + 1}. {s}
                        {i === step && <span className="sr-only"> (passo atual)</span>}
                      </span>
                    )}
                  </li>
                ))}
              </ol>

              <form noValidate onSubmit={submit} className="mt-6">
                {errorList.length > 0 && (
                  <div ref={summary} tabIndex={-1} role="alert" className="mb-4 border-2 border-sun p-3">
                    <p className="text-body font-semibold text-paper">
                      {errorList.length === 1 ? 'Há 1 campo por corrigir:' : `Há ${errorList.length} campos por corrigir:`}
                    </p>
                    <ul className="mt-1 list-disc pl-3 text-body text-paper">
                      {errorList.map(([k, v]) => (
                        <li key={k}>
                          <a href={`#f-${k}`} className="link">{labels[k]}</a>: {v}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {step === 0 && (
                  <fieldset className="min-w-0" aria-describedby={errors.car ? 'e-car' : undefined}>
                    <legend>
                      <h2 ref={heading} tabIndex={-1} className="font-display text-h3 text-paper">1. Escolhe o carro</h2>
                    </legend>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {cars.map((c, i) => (
                        <label key={c.id} className={`flex cursor-pointer items-center gap-2 border-2 p-1 pr-2 transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-sun ${carId === c.id ? 'border-sun bg-ink-2' : 'border-mute hover:border-paper'}`}>
                          <input
                            id={i === 0 ? 'f-car' : undefined}
                            type="radio"
                            name="carro"
                            value={c.id}
                            checked={carId === c.id}
                            onChange={() => setCarId(c.id)}
                            className="sr-only"
                          />
                          <span className="block w-12 shrink-0 overflow-hidden">
                            <Img name={c.images[0].name} alt="" sizes="96px" className="aspect-[4/3] w-full object-cover" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-body font-semibold text-paper">{c.brand} {c.model}</span>
                            <span className="block text-caption text-fog">{c.color} · {money(c.price)}</span>
                          </span>
                          <span aria-hidden="true" className={`flex size-3 shrink-0 items-center justify-center rounded-full border-2 ${carId === c.id ? 'border-sun bg-sun' : 'border-mute'}`}>
                            {carId === c.id && <span className="size-1 rounded-full bg-ink" />}
                          </span>
                        </label>
                      ))}
                    </div>
                    <ErrorText id="e-car" msg={errors.car} />
                  </fieldset>
                )}

                {step === 1 && (
                  <div>
                    <h2 ref={heading} tabIndex={-1} className="font-display text-h3 text-paper">2. Escolhe o dia e a hora</h2>
                    <fieldset className="mt-3 min-w-0" aria-describedby={errors.date ? 'e-date' : undefined}>
                      <legend className="text-body font-semibold text-paper">Dia</legend>
                      <div className="mt-1 grid grid-cols-3 gap-1 sm:grid-cols-4 lg:grid-cols-6">
                        {days.map((d, i) => (
                          <label key={d.toISOString()} className="chip flex-col justify-center py-1 text-center">
                            <input id={i === 0 ? 'f-date' : undefined} type="radio" name="dia" value={d.toISOString()} checked={date === d.toISOString()} onChange={() => setDate(d.toISOString())} className="sr-only" />
                            <span className="text-caption font-semibold">{dayFmt.format(d).replace('.', '')}</span>
                            <span className="font-display text-h3 tabular">{d.getDate()}</span>
                            <span className="text-caption">{monthFmt.format(d).replace('.', '')}</span>
                            <span className="sr-only">{longFmt.format(d)}</span>
                          </label>
                        ))}
                      </div>
                      <ErrorText id="e-date" msg={errors.date} />
                    </fieldset>
                    <fieldset className="mt-4 min-w-0" aria-describedby={errors.slot ? 'e-slot' : undefined}>
                      <legend className="text-body font-semibold text-paper">Hora</legend>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {slots.map((s, i) => (
                          <label key={s} className="chip tabular">
                            <input id={i === 0 ? 'f-slot' : undefined} type="radio" name="hora" value={s} checked={slot === s} onChange={() => setSlot(s)} className="sr-only" />
                            {s}
                          </label>
                        ))}
                      </div>
                      <ErrorText id="e-slot" msg={errors.slot} />
                    </fieldset>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 ref={heading} tabIndex={-1} className="font-display text-h3 text-paper">3. Os teus contactos</h2>
                    <div className="mt-3 grid grid-cols-12 gap-x-3 gap-y-3">
                      <div className="col-span-12">
                        <label htmlFor="f-name" className="text-body font-semibold text-paper">Nome</label>
                        <p id="h-name" className="text-caption text-fog">Como queres que te tratemos.</p>
                        <input type="text" autoComplete="name" required {...fieldProps('name')} />
                        <ErrorText id="e-name" msg={errors.name} />
                      </div>
                      <div className="col-span-12 md:col-span-6">
                        <label htmlFor="f-phone" className="text-body font-semibold text-paper">Telemóvel</label>
                        <p id="h-phone" className="text-caption text-fog">Usamos só para confirmar o test drive.</p>
                        <input type="tel" inputMode="tel" autoComplete="tel" required {...fieldProps('phone')} />
                        <ErrorText id="e-phone" msg={errors.phone} />
                      </div>
                      <div className="col-span-12 md:col-span-6">
                        <label htmlFor="f-email" className="text-body font-semibold text-paper">Email</label>
                        <p id="h-email" className="text-caption text-fog">Enviamos o resumo da marcação.</p>
                        <input type="email" inputMode="email" autoComplete="email" required {...fieldProps('email')} />
                        <ErrorText id="e-email" msg={errors.email} />
                      </div>
                      <div className="col-span-12">
                        <label htmlFor="f-notes" className="text-body font-semibold text-paper">Notas (opcional)</label>
                        <p id="h-notes" className="text-caption text-fog">Por exemplo, se tens um carro para retoma.</p>
                        <textarea rows={3} {...fieldProps('notes')} />
                      </div>
                      <div className="col-span-12">
                        <div className="flex items-start gap-2">
                          <input
                            id="f-consent"
                            type="checkbox"
                            className="check mt-0.5"
                            checked={form.consent}
                            onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
                            aria-invalid={errors.consent ? true : undefined}
                            aria-describedby={errors.consent ? 'e-consent' : undefined}
                          />
                          <label htmlFor="f-consent" className="cursor-pointer text-body text-paper">
                            Autorizo a MiraSerra a contactar-me sobre este test drive. Não enviamos publicidade.
                          </label>
                        </div>
                        <ErrorText id="e-consent" msg={errors.consent} />
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                  {step > 0 ? (
                    <button type="button" onClick={() => goTo(step - 1)} className="btn btn-secondary">
                      <Arrow className="size-2 rotate-180" /> Voltar
                    </button>
                  ) : (
                    <Link to="/#stock" className="link text-body">Ver o stock primeiro</Link>
                  )}
                  <button type="submit" className="btn btn-primary">
                    {step < 2 ? 'Continuar' : 'Marcar test drive'} <Arrow />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="mt-6 bg-ink-2 p-3 lg:p-6" role="status">
              <h2 ref={done} tabIndex={-1} className="font-display text-h2 text-paper">
                Está marcado, <span className="text-sun">{form.name.trim().split(' ')[0]}.</span>
              </h2>
              <p className="mt-3 max-w-prose text-body text-fog">Ligamos-te para o {form.phone} no mesmo dia útil para confirmar.</p>
              <dl className="mt-4 grid grid-cols-1 gap-2 border-y border-line py-3 sm:grid-cols-3">
                <div><dt className="text-caption text-fog">Carro</dt><dd className="text-body font-semibold text-paper">{car?.brand} {car?.model}</dd></div>
                <div><dt className="text-caption text-fog">Dia</dt><dd className="text-body font-semibold text-paper first-letter:uppercase">{dateObj ? longFmt.format(dateObj) : ''}</dd></div>
                <div><dt className="text-caption text-fog">Hora</dt><dd className="text-body font-semibold tabular text-paper">{slot}</dd></div>
              </dl>
              <CarLine draw className="mt-4 w-full max-w-[480px]" />
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to="/#stock" className="btn btn-primary">Ver mais carros</Link>
                <Link to="/" className="btn btn-secondary">Voltar ao início</Link>
              </div>
            </div>
          )}
        </div>

        <aside className="col-span-12 lg:col-span-4" aria-label="Resumo da marcação">
          <div className="bg-ink-2 lg:sticky lg:top-12">
            {car ? (
              <>
                <Img name={car.images[0].name} alt={car.images[0].alt} sizes="(min-width: 1024px) 410px, 100vw" className="aspect-[4/3] w-full object-cover" />
                <div className="p-3">
                  <p className="text-caption text-fog">{car.brand} · {car.color}</p>
                  <p className="font-display text-h3 text-paper">{car.model}</p>
                  <p className="mt-1 font-display text-h3 tabular text-sun">{money(car.price)}</p>
                  {dateObj && slot && <p className="mt-2 border-t border-line pt-2 text-body text-paper first-letter:uppercase">{longFmt.format(dateObj)}, às {slot}</p>}
                </div>
              </>
            ) : (
              <div className="p-3">
                <p className="font-display text-h3 text-paper">Ainda sem carro escolhido</p>
                <p className="mt-1 text-body text-fog">Escolhe um carro no primeiro passo para veres aqui o resumo.</p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  )
}
