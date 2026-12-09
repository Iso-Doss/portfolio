import { useEffect, useState } from 'react'
import { useT, Reveal, CountUp } from '../lib.jsx'
import { LINKS, PROFILE, EXPERIENCE, EDUCATION, CERTS, PROJECTS, TOOLS } from '../data.js'

// Proposition 1 : « Terminal » — sombre, monospace, ambiance console de développeur.
function Typed({ text, speed = 38 }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    setN(0)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(text.length)
    const id = setInterval(() => setN((v) => (v < text.length ? v + 1 : (clearInterval(id), v))), speed)
    return () => clearInterval(id)
  }, [text, speed])
  return <>{text.slice(0, n)}<span className="tm-caret" /></>
}

const Cmd = ({ children }) => (
  <div className="tm-cmd"><span className="tm-ps">iso-doss@cotonou</span><span className="tm-colon">:</span><span className="tm-path">~</span><span className="tm-dollar">$</span> {children}</div>
)

export default function Terminal() {
  const { lang, ui, p, t } = useT()
  return (
    <div className="tm">
      <div className="tm-wrap">
        <div className="tm-window">
          <div className="tm-bar"><i /><i /><i /><span>iso-doss — zsh — 80×24</span></div>
          <div className="tm-body">
            <Cmd>whoami</Cmd>
            <h1 className="tm-h1">{PROFILE.nick}</h1>
            <div className="tm-role"><Typed key={lang} text={`> ${p.role} · ${p.place}`} /></div>
            <p className="tm-lead">{p.lead}</p>
            <div className="tm-btns">
              <a href="#projects-t" onClick={(e) => { e.preventDefault(); document.getElementById('projects-t')?.scrollIntoView({ behavior: 'smooth' }) }}>[ {ui.cta} ]</a>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer">[ GitHub ]</a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">[ LinkedIn ]</a>
            </div>
            <div className="tm-stats">
              {PROFILE.stats.map((s) => (
                <div key={s.fr}><b><CountUp value={s.value} suffix={s.suffix} /></b><span>{s[lang]}</span></div>
              ))}
            </div>
          </div>
        </div>

        <section>
          <Reveal><Cmd>git log --career</Cmd></Reveal>
          {EXPERIENCE.map((e, i) => (
            <Reveal className="tm-commit tm-step" threshold={0.45} key={i}>
              <div className="tm-hash">commit #{String(EXPERIENCE.length - i).padStart(2, '0')}<span> · {t(e.when)}</span></div>
              <h3>{t(e.title)} <small>@ {t(e.org)}</small></h3>
              <p>{t(e.text)}</p>
              <div className="tm-tags">{e.tags.map((x, j) => <span key={x} style={{ '--i': j }}>#{x.replace(/\s+/g, '-').toLowerCase()}</span>)}</div>
            </Reveal>
          ))}
        </section>

        <section>
          <Reveal><Cmd>cat {lang === 'fr' ? 'formation' : 'education'}.md</Cmd></Reveal>
          <ul className="tm-list">
            {EDUCATION.map((e, i) => (
              <Reveal as="li" className="tm-step" threshold={0.6} key={i}><span className="tm-dim">{t(e.when)}</span><b>{t(e.title)}</b><em>{t(e.org)}</em></Reveal>
            ))}
          </ul>
        </section>

        <Reveal as="section">
          <Cmd>ls ~/certifications</Cmd>
          <div className="tm-grid">
            {CERTS.map((c, i) => (
              <div className="tm-card" key={i}><span className="tm-dim">{t(c.kind)}</span><h3>✔ {t(c.title)}</h3><p>{t(c.text)}</p></div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="projects-t">
          <Cmd>ls -la ~/{lang === 'fr' ? 'realisations' : 'projects'}</Cmd>
          <div className="tm-grid">
            {PROJECTS.map((pr, i) => (
              <Reveal className="tm-card" delay={(i % 3) * 0.06} key={i}>
                <span className="tm-dim">{t(pr.kind)}</span>
                <h3>{t(pr.name)}</h3>
                <p>{t(pr.text)}</p>
                <div className="tm-links">{pr.links.map(([l, h]) => <a key={h} href={h} target="_blank" rel="noopener noreferrer">→ {t(l)}</a>)}</div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal as="section">
          <Cmd>which --all</Cmd>
          {TOOLS.map((g, i) => (
            <div className="tm-tool" key={i}><span className="tm-dim">{t(g.group)}</span><div>{g.items.map((x) => <code key={x}>{x}</code>)}</div></div>
          ))}
        </Reveal>

        <Reveal as="section">
          <Cmd>mail -s "{ui.contactTitle}"</Cmd>
          <p className="tm-lead">{ui.contactLead}</p>
          <div className="tm-btns">
            <a href={`mailto:${LINKS.email}`}>[ {LINKS.email} ]</a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">[ LinkedIn ]</a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">[ GitHub ]</a>
          </div>
        </Reveal>
        <footer className="tm-foot">© 2026 {ui.footer} <Typed text=" _" speed={400} /></footer>
      </div>
    </div>
  )
}
