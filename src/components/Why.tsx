import { motion } from 'motion/react'
import { SectionTitle } from './ui'
import { ease } from '../lib/intro'

const points = [
  {
    title: 'Escolhidos a dedo',
    text: 'Cada carro passa por 120 pontos de inspeção antes de entrar no stand. Se não o comprávamos para nós, não o vendemos.',
    paths: ['M21 34a13 13 0 1 1 0-26 13 13 0 0 1 0 26Z', 'M30.5 30.5 42 42', 'M15 21l4 4 8-8'],
  },
  {
    title: 'Garantia a sério',
    text: 'Até 24 meses de garantia, por escrito. Sem letras pequenas e com oficina parceira em todo o país.',
    paths: ['M24 4 40 10v12c0 10-7 18-16 22C15 40 8 32 8 22V10Z', 'M17 24l5 5 9-10'],
  },
  {
    title: 'Histórico aberto',
    text: 'Quilómetros certificados, revisões e dono anterior. Tudo o que sabemos, tu sabes também.',
    paths: ['M12 4h17l9 9v31H12Z', 'M29 4v9h9', 'M18 24h14M18 31h14M18 38h8'],
  },
  {
    title: 'Financiamento à medida',
    text: 'Simulas aqui, decides com calma. Aceitamos o teu carro como retoma e tratamos da papelada.',
    paths: ['M7 34a17 17 0 1 1 34 0', 'M24 34 33 23', 'M11 34h3M34 34h3M24 17v3M14 22l2 2M34 22l-2 2'],
  },
]

export function Why() {
  return (
    <section id="porque" className="relative bg-ink py-16 md:py-24" aria-labelledby="why-title">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12">
          <SectionTitle eyebrow="Porquê a MiraSerra" title="Menos conversa. Mais estrada." accent={['estrada.']} id="why-title" className="md:col-span-8" />
          <p className="self-end text-lg text-white/80 md:col-span-4">Somos um stand pequeno de propósito. Poucos carros, todos bons, e alguém que te atende pelo nome.</p>
        </div>
        <ol className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
          {points.map((p, i) => (
            <motion.li
              key={p.title}
              className="group relative flex flex-col bg-ink p-8 pt-10 md:p-10"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.6, delay: i * 0.06, ease }}
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-sun transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
              <div className="flex items-start justify-between">
                <svg viewBox="0 0 48 48" className="size-14 text-sun" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {p.paths.map((d, j) => (
                    <motion.path
                      key={j}
                      d={d}
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0, margin: '0px 0px -10% 0px' }}
                      transition={{ pathLength: { duration: 0.9, delay: 0.1 + i * 0.08 + j * 0.15, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.01, delay: 0.1 + i * 0.08 + j * 0.15 } }}
                    />
                  ))}
                </svg>
                <span aria-hidden className="display tabular text-sm text-white/75">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="display mt-14 text-2xl tracking-[-0.03em] md:text-[1.7rem]">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-white/80">{p.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
