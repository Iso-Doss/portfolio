import { useEffect, useRef, useState } from 'react'
import { UI } from './data.js'
import { SECTION_IDS } from './lib.jsx'

// Menu mobile : bouton « burger » en haut à droite, panneau plein écran accessible
// (Échap pour fermer, focus piégé, défilement de la page verrouillé).
export default function MobileMenu({ routes, path, lang, onLang, onTheme }) {
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null)
  const btnRef = useRef(null)
  const panelRef = useRef(null)
  const ui = UI[lang]
  const L = lang === 'fr'
    ? { menu: 'Menu', close: 'Fermer le menu', sections: 'Sur cette page', pages: 'Designs', theme: 'Thème clair / sombre' }
    : { menu: 'Menu', close: 'Close menu', sections: 'On this page', pages: 'Designs', theme: 'Light / dark theme' }

  // Fermer à chaque changement de page
  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab') {
        const f = panelRef.current.querySelectorAll('a,button')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      btnRef.current?.focus({ preventScroll: true })
    }
  }, [open])

  const goSection = (e, id) => {
    e.preventDefault()
    document.body.style.overflow = '' // libère le défilement avant de faire défiler
    setOpen(false)
    requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })))
  }

  return (
    <div className="mm">
      <button ref={btnRef} className="mm-burger" aria-label={L.menu} aria-expanded={open} aria-controls="mm-panel" onClick={() => setOpen(true)}>
        <span /><span /><span />
      </button>
      <div className={`mm-backdrop ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />
      <aside id="mm-panel" ref={panelRef} className={`mm-panel ${open ? 'open' : ''}`} role="dialog" aria-modal="true" aria-label={L.menu} aria-hidden={!open} inert={!open ? '' : undefined}>
        <div className="mm-top">
          <b>Iso-Doss</b>
          <button ref={closeRef} className="mm-close" aria-label={L.close} onClick={() => setOpen(false)}>✕</button>
        </div>

        {path === '/' && (
          <nav aria-label={L.sections}>
            <h2>{L.sections}</h2>
            <ul>
              {SECTION_IDS.map((id, i) => (
                <li key={id} style={{ '--i': i }}>
                  <a href={`#${id}`} onClick={(e) => goSection(e, id)}><span>{String(i + 1).padStart(2, '0')}</span>{ui.nav[id]}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <nav aria-label={L.pages}>
          <h2>{L.pages}</h2>
          <ul className="mm-pages">
            {routes.map((r, i) => (
              <li key={r.path} style={{ '--i': i + (path === '/' ? 6 : 0) }}>
                <a href={`#${r.path}`} aria-current={r.path === path ? 'page' : undefined}>{r.label[lang]}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mm-tools">
          <button onClick={onLang}>{lang === 'fr' ? 'English' : 'Français'}</button>
          <button onClick={onTheme} aria-label={L.theme}>◐ {L.theme}</button>
        </div>
      </aside>
    </div>
  )
}
