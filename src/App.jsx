import { useEffect, useState } from 'react'
import { LangContext } from './lib.jsx'
import Editorial from './pages/Editorial.jsx'
import Terminal from './pages/Terminal.jsx'
import Bold from './pages/Bold.jsx'
import Aurora from './pages/Aurora.jsx'
import Charte from './pages/Charte.jsx'
import Propositions from './pages/Propositions.jsx'
import MobileMenu from './MobileMenu.jsx'

// Routage par hash (#/charte…) : aucune dépendance, fonctionne sur tout hébergement statique.
export const ROUTES = [
  { path: '/', label: { fr: 'Portfolio', en: 'Portfolio' }, el: <Editorial /> },
  { path: '/proposition-1', label: { fr: 'Proposition 1 · Terminal', en: 'Proposal 1 · Terminal' }, short: 'P1', el: <Terminal /> },
  { path: '/proposition-2', label: { fr: 'Proposition 2 · Bold', en: 'Proposal 2 · Bold' }, short: 'P2', el: <Bold /> },
  { path: '/proposition-3', label: { fr: 'Proposition 3 · Aurora', en: 'Proposal 3 · Aurora' }, short: 'P3', el: <Aurora /> },
  { path: '/propositions', label: { fr: 'Comparer', en: 'Compare' }, el: <Propositions /> },
  { path: '/charte', label: { fr: 'Charte graphique', en: 'Brand guidelines' }, el: <Charte /> },
]

const current = () => {
  const p = (location.hash.replace(/^#/, '') || '/').split('?')[0]
  return ROUTES.find((r) => r.path === p) ? p : '/'
}

function readLang() {
  try {
    const s = localStorage.getItem('lang')
    if (s) return s
  } catch (e) {}
  return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

export default function App() {
  const [path, setPath] = useState(current)
  const [lang, setLang] = useState(readLang)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || ''
    } catch (e) {
      return ''
    }
  })

  useEffect(() => {
    const onHash = () => {
      setPath(current())
      window.scrollTo({ top: 0 })
    }
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `Iso-Doss — ${lang === 'fr' ? 'Développeur Full-Stack' : 'Full-Stack Developer'}`
    try {
      localStorage.setItem('lang', lang)
    } catch (e) {}
  }, [lang])

  useEffect(() => {
    if (theme) document.documentElement.setAttribute('data-theme', theme)
    else document.documentElement.removeAttribute('data-theme')
    try {
      theme ? localStorage.setItem('theme', theme) : localStorage.removeItem('theme')
    } catch (e) {}
  }, [theme])

  const toggleTheme = () => {
    const dark = theme === 'dark' || (!theme && matchMedia('(prefers-color-scheme: dark)').matches)
    setTheme(dark ? 'light' : 'dark')
  }

  const route = ROUTES.find((r) => r.path === path)
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {route.el}
      <MobileMenu routes={ROUTES} path={path} lang={lang} onLang={() => setLang(lang === 'fr' ? 'en' : 'fr')} onTheme={toggleTheme} />
      <nav className="dock" aria-label="Navigation du site">
        {ROUTES.map((r) => (
          <a key={r.path} href={`#${r.path}`} className={r.path === path ? 'on' : ''} title={r.label[lang]} aria-current={r.path === path ? 'page' : undefined}>
            {r.short || r.label[lang]}
          </a>
        ))}
        <span className="sep" />
        <button onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} title={lang === 'fr' ? 'Switch to English' : 'Passer en français'}>
          {lang === 'fr' ? 'EN' : 'FR'}
        </button>
        <button onClick={toggleTheme} title="Thème / Theme" aria-label="Thème / Theme">◐</button>
      </nav>
    </LangContext.Provider>
  )
}
