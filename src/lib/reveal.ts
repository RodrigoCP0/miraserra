import { useEffect } from 'react'

export function useReveal(key: string) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]')).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92,
    )
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.remove('rv')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => {
      el.classList.add('rv')
      io.observe(el)
    })
    const failsafe = window.setTimeout(() => els.forEach((el) => el.classList.remove('rv')), 8000)
    return () => {
      io.disconnect()
      window.clearTimeout(failsafe)
      els.forEach((el) => el.classList.remove('rv'))
    }
  }, [key])
}
