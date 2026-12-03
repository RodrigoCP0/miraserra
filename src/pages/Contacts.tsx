import { ContactBlock } from '../components/Contact'
import { Img } from '../components/Img'
import { Arrow, Button, Eyebrow, Reveal, SplitWords } from '../components/ui'

const faq = [
  { q: 'Aceitam o meu carro como retoma?', a: 'Sim. Avaliamos o teu carro no próprio dia e descontamos o valor no preço do próximo.' },
  { q: 'Entregam fora de Viseu?', a: 'Entregamos em todo o país. A viagem até ti está incluída a partir de 30 000 €.' },
  { q: 'Os carros têm garantia?', a: 'Todos. Entre 12 e 24 meses, conforme o carro, com cobertura em oficinas de todo o país.' },
  { q: 'Posso reservar à distância?', a: 'Podes. Fazemos videochamada com o carro, enviamos o relatório de inspeção e reservamos com sinal.' },
]

export default function Contacts() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-10 pt-36 md:pt-48">
        <div aria-hidden className="absolute inset-0 opacity-40">
          <Img name="rs3-light" alt="" sizes="100vw" priority className="size-full object-cover" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />
        <div className="shell relative">
          <Eyebrow>Contactos</Eyebrow>
          <h1 className="display mt-6 text-[clamp(3.6rem,13vw,13rem)]">
            <SplitWords text="Fala connosco." accent={['connosco.']} />
          </h1>
          <Reveal delay={0.4} className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-lg text-white/75">Respondemos no mesmo dia. Por telefone, por email ou com um café no stand.</p>
            <div className="flex flex-wrap gap-3">
              <Button href="tel:+351232000000">Ligar agora <Arrow /></Button>
              <Button to="/test-drive" variant="ghost">Marca test drive</Button>
            </div>
          </Reveal>
        </div>
      </section>
      <ContactBlock heading={false} />
      <section className="border-t border-white/10 bg-ink py-20 md:py-28" aria-labelledby="faq-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Perguntas rápidas</Eyebrow>
            <h2 id="faq-title" className="display mt-6 text-5xl md:text-6xl">Antes de vires.</h2>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
            {faq.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold md:text-xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="relative flex size-8 shrink-0 items-center justify-center">
                    <span className="absolute h-[2px] w-4 bg-sun" />
                    <span className="absolute h-[2px] w-4 rotate-90 bg-sun transition-transform duration-500 group-open:rotate-0" />
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-white/65">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
