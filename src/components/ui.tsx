import { Link } from 'react-router-dom'
import { motion, useInView } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { ease } from '../lib/intro'

type BtnProps = { to?: string; href?: string; children: ReactNode; variant?: 'sun' | 'ghost' | 'dark'; className?: string; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean; ariaLabel?: string }

export function Button({ to, href, children, variant = 'sun', className = '', onClick, type = 'button', disabled, ariaLabel }: BtnProps) {
  const styles = {
    sun: 'bg-sun text-ink',
    ghost: 'border border-white/25 text-white hover:border-sun',
    dark: 'bg-ink text-white',
  }[variant]
  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-3">{children}</span>
      {variant === 'sun' && <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-y-100" />}
      {variant === 'ghost' && <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-sun transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-y-100" />}
    </>
  )
  const cls = `group relative inline-flex h-13 items-center justify-center overflow-hidden px-7 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${variant === 'ghost' ? 'hover:text-ink' : ''} disabled:pointer-events-none disabled:opacity-40 ${styles} ${className}`
  if (to) return <Link to={to} className={cls} onClick={onClick} aria-label={ariaLabel}>{inner}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noreferrer" aria-label={ariaLabel}>{inner}</a>
  return <button type={type} className={cls} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>{inner}</button>
}

export function Arrow({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="square" />
    </svg>
  )
}

export function Reveal({ children, delay = 0, className = '', y = 24, as = 'div' }: { children: ReactNode; delay?: number; className?: string; y?: number; as?: 'div' | 'li' | 'p' | 'span' }) {
  const M = motion[as] as typeof motion.div
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.6, delay: Math.min(delay, 0.2), ease }}>
      {children}
    </M>
  )
}

export function SplitWords({ text, className = '', delay = 0, accent }: { text: string; className?: string; delay?: number; accent?: string[] }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0, margin: '0px 0px -10% 0px' })
  const words = text.split(' ')
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((wd, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden whitespace-nowrap pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${accent?.includes(wd) ? 'text-sun' : ''}`}
            initial={{ y: '105%' }}
            animate={inView ? { y: 0 } : undefined}
            transition={{ duration: 0.6, delay: delay + i * 0.05, ease }}
          >
            {wd}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 text-sun ${className}`}>
      <span aria-hidden className="h-px w-8 bg-sun" />
      {children}
    </p>
  )
}

export function SectionTitle({ eyebrow, title, accent, className = '', id }: { eyebrow: string; title: string; accent?: string[]; className?: string; id?: string }) {
  return (
    <div className={className}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="display mt-6 text-[clamp(2.6rem,7vw,6.5rem)]">
        <SplitWords text={title} accent={accent} />
      </h2>
    </div>
  )
}
