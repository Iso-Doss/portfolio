import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { UI, PROFILE } from './data.js'

export const LangContext = createContext({ lang: 'fr', setLang: () => {} })
export const useLang = () => useContext(LangContext)

// Un champ peut être une chaîne (identique dans les 2 langues) ou { fr, en }.
export const tr = (v, lang) => (v && typeof v === 'object' ? v[lang] : v)

export function useT() {
  const { lang } = useLang()
  return { lang, ui: UI[lang], p: PROFILE[lang], t: (v) => tr(v, lang) }
}

// Apparition au défilement. Respecte prefers-reduced-motion (voir tokens.css).
export function Reveal({ as: Tag = 'div', delay = 0, threshold = 0.12, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -60px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return (
    <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`} style={{ '--d': `${delay}s` }} {...rest}>
      {children}
    </Tag>
  )
}

// Compteur animé (les années comme 2016 partent de value-40).
export function CountUp({ value, suffix = '' }) {
  const ref = useRef(null)
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const from = value > 100 ? value - 40 : 0
  const [n, setN] = useState(reduce ? value : from)
  useEffect(() => {
    if (reduce) return
    const el = ref.current
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (now) => {
        const p = Math.min((now - t0) / 1400, 1)
        setN(Math.round(from + (value - from) * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, from, reduce])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

export const SECTION_IDS = ['career', 'education', 'certs', 'projects', 'tools', 'contact']

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
