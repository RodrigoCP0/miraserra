import type { ReactNode } from 'react'

export function Arrow({ className = 'size-2' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" focusable="false">
      <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="square" />
    </svg>
  )
}

export function SectionHead({ id, eyebrow, title, intro, aside }: { id: string; eyebrow: string; title: ReactNode; intro?: ReactNode; aside?: ReactNode }) {
  return (
    <div className="grid grid-cols-12 gap-x-3 gap-y-3" data-reveal>
      <div className="col-span-12 lg:col-span-8">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="mt-2 font-display text-h2 text-paper">
          {title}
        </h2>
        {intro && <p className="mt-3 max-w-prose text-body text-fog">{intro}</p>}
      </div>
      {aside && <div className="col-span-12 flex items-end lg:col-span-4 lg:justify-end">{aside}</div>}
    </div>
  )
}
