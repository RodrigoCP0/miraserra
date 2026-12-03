import Lenis from 'lenis'

type GsapMod = typeof import('gsap')
type STMod = typeof import('gsap/ScrollTrigger')
type Loaded = { gsap: GsapMod['gsap']; ScrollTrigger: STMod['ScrollTrigger'] }

let lenis: Lenis | null = null
let loaded: Loaded | null = null
let loading: Promise<Loaded> | null = null

export const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function loadGsap(): Promise<Loaded> {
  if (loaded) return Promise.resolve(loaded)
  if (!loading) {
    loading = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
      g.gsap.registerPlugin(s.ScrollTrigger)
      loaded = { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger }
      lenis?.on('scroll', s.ScrollTrigger.update)
      return loaded
    })
  }
  return loading
}

export const refreshScroll = () => loaded?.ScrollTrigger.refresh()

export function initLenis() {
  if (lenis || prefersReduced()) return () => {}
  lenis = new Lenis({ lerp: 0.095, wheelMultiplier: 1, touchMultiplier: 1.4, autoRaf: true })
  if (loaded) lenis.on('scroll', loaded.ScrollTrigger.update)
  return () => {
    lenis?.destroy()
    lenis = null
  }
}

export const getLenis = () => lenis

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
}

export function scrollToEl(target: string | HTMLElement, offset = -80) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset })
}

export function lockScroll(lock: boolean) {
  if (lenis) {
    if (lock) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = lock ? 'hidden' : ''
}
