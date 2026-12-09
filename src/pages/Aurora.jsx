import { useEffect, useRef } from 'react'
import { useT, Reveal, CountUp } from '../lib.jsx'
import { LINKS, PROFILE, EXPERIENCE, EDUCATION, CERTS, PROJECTS, TOOLS } from '../data.js'

// Proposition 3 : « Aurora » — fond sombre dégradé, verre dépoli, grille « bento », halo qui suit la souris.
export default function Aurora() {
  const { lang, ui, p, t } = useT()
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    const move = (e) => {
      el.style.setProperty('--mx', `${e.clientX}px`)
      el.style.setProperty('--my', `${e.clientY}px`)
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [])

  const H = ({ children }) => <Reveal as="h2" className="au-h">{children}</Reveal>
  return (
    <div className="au" ref={root}>
      <div className="au-glow" aria-hidden="true" />
      <div className="au-blob b1" aria-hidden="true" /><div className="au-blob b2" aria-hidden="true" /><div className="au-blob b3" aria-hidden="true" />
      <div className="au-wrap">
        <header className="au-hero">
          <div className="au-chip">● {p.place}</div>
          <h1>{PROFILE.nick}</h1>
          <p className="au-role">{p.role}</p>
          <p className="au-lead">{p.lead}</p>
          <div className="au-btns">
            <a className="au-btn main" href="#au-projects" onClick={(e) => { e.preventDefault(); document.getElementById('au-projects')?.scrollIntoView({ behavior: 'smooth' }) }}>{ui.cta}</a>
            <a className="au-btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="au-btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </header>

        <div className="au-bento">
          {PROFILE.stats.map((s, i) => (
            <Reveal className="au-glass au-stat" delay={i * 0.07} key={s.fr}><b><CountUp value={s.value} suffix={s.suffix} /></b><span>{s[lang]}</span></Reveal>
          ))}
        </div>

        <section>
          <H>{ui.sections.career}</H>
          <div className="au-cols">
            {EXPERIENCE.map((e, i) => (
              <Reveal className={`au-glass ${i === 0 ? 'wide' : ''}`} delay={(i % 2) * 0.07} key={i}>
                <span className="au-when">{t(e.when)}</span>
                <h3>{t(e.title)}</h3>
                <div className="au-org">{t(e.org)}</div>
                <p>{t(e.text)}</p>
                <div className="au-tags">{e.tags.map((x) => <span key={x}>{x}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </section>

        <section>
          <H>{ui.sections.education}</H>
          <div className="au-cols">
            {EDUCATION.map((e, i) => (
              <Reveal className="au-glass" delay={(i % 2) * 0.07} key={i}>
                <span className="au-when">{t(e.when)}</span>
                <h3>{t(e.title)}</h3>
                <div className="au-org">{t(e.org)}</div>
              </Reveal>
            ))}
          </div>
        </section>

        <section>
          <H>{ui.sections.certs}</H>
          <div className="au-cols three">
            {CERTS.map((c, i) => (
              <Reveal className="au-glass" delay={i * 0.08} key={i}>
                <span className="au-when">{t(c.kind)}</span>
                <h3>{t(c.title)}</h3>
                <p>{t(c.text)}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="au-projects">
          <H>{ui.sections.projects}</H>
          <div className="au-cols three">
            {PROJECTS.map((pr, i) => (
              <Reveal className="au-glass hover" delay={(i % 3) * 0.07} key={i}>
                <span className="au-when">{t(pr.kind)}</span>
                <h3>{t(pr.name)}</h3>
                <p>{t(pr.text)}</p>
                <div className="au-links">{pr.links.map(([l, h]) => <a key={h} href={h} target="_blank" rel="noopener noreferrer">{t(l)} →</a>)}</div>
              </Reveal>
            ))}
          </div>
          <Reveal style={{ marginTop: 22 }}><a className="au-btn" href={`${LINKS.github}?tab=repositories`} target="_blank" rel="noopener noreferrer">{ui.allRepos} →</a></Reveal>
        </section>

        <section>
          <H>{ui.sections.tools}</H>
          <div className="au-cols three">
            {TOOLS.map((g, i) => (
              <Reveal className="au-glass" delay={(i % 3) * 0.07} key={i}>
                <h3 className="sm">{t(g.group)}</h3>
                <div className="au-tags">{g.items.map((x) => <span key={x}>{x}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="au-contact">
          <Reveal as="h2" className="au-big">{ui.contactTitle}</Reveal>
          <Reveal as="p" className="au-lead">{ui.contactLead}</Reveal>
          <Reveal className="au-btns">
            <a className="au-btn main" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            <a className="au-btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="au-btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </Reveal>
          <small>© 2026 {ui.footer}</small>
        </section>
      </div>
    </div>
  )
}
