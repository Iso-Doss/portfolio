import { useEffect, useRef, useState } from 'react'
import { useT, Reveal, CountUp, SECTION_IDS } from '../lib.jsx'
import { LINKS, PROFILE, EXPERIENCE, EDUCATION, CERTS, PROJECTS, TOOLS } from '../data.js'

function Timeline({ items, withTags, t }) {
  return (
    <ol className="ed-timeline">
      {items.map((it, i) => (
        <Reveal as="li" className="ed-step" threshold={0.45} key={i}>
          <span className="ed-when">{t(it.when)}</span>
          <h3>{t(it.title)}</h3>
          <div className="ed-where">{t(it.org)}</div>
          {it.text && <p>{t(it.text)}</p>}
          {withTags && it.tags && (
            <div className="ed-chips">{it.tags.map((x, j) => <span key={x} className="ed-chip" style={{ '--i': j }}>{x}</span>)}</div>
          )}
        </Reveal>
      ))}
    </ol>
  )
}

// Portfolio principal : « Éditorial » — papier chaud, serif, vert émeraude.
export default function Editorial() {
  const { lang, ui, p, t } = useT()
  const [active, setActive] = useState('')
  const bar = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`
      const y = h.scrollTop + 140
      let cur = ''
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) cur = id
      })
      setActive((prev) => (prev === cur ? prev : cur))
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="ed">
      <div className="ed-progress" ref={bar} />
      <header className="ed-nav">
        <div className="ed-wrap">
          <a className="ed-brand" href="#/">Iso-Doss</a>
          <ul>
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? 'on' : ''} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }}>
                  {ui.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main>
        <div className="ed-wrap ed-hero">
          <span className="ed-tag">{PROFILE.fullName} · {p.place}</span>
          <h1><em>{PROFILE.nick}</em><br />{p.role}</h1>
          <p className="ed-lead">{p.lead}</p>
          <div className="ed-cta">
            <a className="ed-btn primary" href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>{ui.cta}</a>
            <a className="ed-btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="ed-btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
          <div className="ed-stats">
            {PROFILE.stats.map((s) => (
              <div className="ed-stat" key={s.fr}>
                <b><CountUp value={s.value} suffix={s.suffix} /></b>
                <span>{s[lang]}</span>
              </div>
            ))}
          </div>
        </div>

        <section id="career"><div className="ed-wrap">
          <Reveal className="ed-eyebrow">01 · {ui.sections.career}</Reveal>
          <Timeline items={EXPERIENCE} withTags t={t} />
        </div></section>

        <section id="education"><div className="ed-wrap">
          <Reveal className="ed-eyebrow">02 · {ui.sections.education}</Reveal>
          <Timeline items={EDUCATION} t={t} />
        </div></section>

        <section id="certs"><div className="ed-wrap">
          <Reveal className="ed-eyebrow">03 · {ui.sections.certs}</Reveal>
          <div className="ed-grid">
            {CERTS.map((c, i) => (
              <Reveal as="article" className="ed-card" delay={i * 0.08} key={i}>
                <span className="ed-kind">{t(c.kind)}</span>
                <h3>{t(c.title)}</h3>
                <p>{t(c.text)}</p>
              </Reveal>
            ))}
          </div>
        </div></section>

        <section id="projects"><div className="ed-wrap">
          <Reveal className="ed-eyebrow">04 · {ui.sections.projects}</Reveal>
          <div className="ed-grid">
            {PROJECTS.map((pr, i) => (
              <Reveal as="article" className="ed-card" delay={(i % 3) * 0.08} key={i}>
                <span className="ed-kind">{t(pr.kind)}</span>
                <h3>{t(pr.name)}</h3>
                <p>{t(pr.text)}</p>
                <div className="ed-links">
                  {pr.links.map(([label, href]) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer">{t(label)}</a>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal style={{ marginTop: 24 }}>
            <a className="ed-btn" href={`${LINKS.github}?tab=repositories`} target="_blank" rel="noopener noreferrer">{ui.allRepos} →</a>
          </Reveal>
        </div></section>

        <section id="tools"><div className="ed-wrap">
          <Reveal className="ed-eyebrow">05 · {ui.sections.tools}</Reveal>
          <div className="ed-tools">
            {TOOLS.map((g, i) => (
              <Reveal className="ed-tool" delay={(i % 3) * 0.06} key={i}>
                <h3>{t(g.group)}</h3>
                <div className="ed-chips">{g.items.map((x) => <span key={x} className="ed-chip">{x}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div></section>

        <section id="contact"><div className="ed-wrap">
          <Reveal className="ed-eyebrow">06 · {ui.sections.contact}</Reveal>
          <Reveal as="h2" className="ed-h2">{ui.contactTitle}</Reveal>
          <Reveal as="p" className="ed-lead">{ui.contactLead}</Reveal>
          <Reveal className="ed-cta">
            <a className="ed-btn primary" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            <a className="ed-btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="ed-btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </Reveal>
        </div></section>
      </main>

      <footer className="ed-foot"><div className="ed-wrap"><span>© 2026 {ui.footer}</span><span>{p.place}</span></div></footer>
    </div>
  )
}
