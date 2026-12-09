import { useT, Reveal, CountUp } from '../lib.jsx'
import { LINKS, PROFILE, EXPERIENCE, EDUCATION, CERTS, PROJECTS, TOOLS } from '../data.js'

// Proposition 2 : « Bold » — néo-brutalisme : aplats vifs, gros traits, bandeau défilant.
const COLORS = ['var(--b-yellow)', 'var(--b-pink)', 'var(--b-blue)', 'var(--b-mint)']

export default function Bold() {
  const { lang, ui, p, t } = useT()
  const marquee = [...TOOLS.flatMap((g) => g.items)]
  const Title = ({ n, children }) => (
    <Reveal as="h2" className="bd-title"><span>{n}</span>{children}</Reveal>
  )
  return (
    <div className="bd">
      <header className="bd-hero">
        <div className="bd-wrap">
          <div className="bd-pill">{PROFILE.fullName} · {p.place}</div>
          <h1>{PROFILE.nick}<span>.</span></h1>
          <p className="bd-role">{p.role}</p>
          <p className="bd-lead">{p.lead}</p>
          <div className="bd-btns">
            <a className="bd-btn dark" href="#bd-projects" onClick={(e) => { e.preventDefault(); document.getElementById('bd-projects')?.scrollIntoView({ behavior: 'smooth' }) }}>{ui.cta} ↓</a>
            <a className="bd-btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a className="bd-btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
          <div className="bd-stats">
            {PROFILE.stats.map((s, i) => (
              <div key={s.fr} style={{ background: COLORS[i % 4] }}><b><CountUp value={s.value} suffix={s.suffix} /></b><span>{s[lang]}</span></div>
            ))}
          </div>
        </div>
      </header>

      <div className="bd-marquee" aria-hidden="true"><div>{[...marquee, ...marquee].map((x, i) => <span key={i}>{x} ✺</span>)}</div></div>

      <main className="bd-wrap">
        <section>
          <Title n="01">{ui.sections.career}</Title>
          <div className="bd-stack">
            {EXPERIENCE.map((e, i) => (
              <Reveal className="bd-row" delay={0.04} key={i} style={{ '--c': COLORS[i % 4] }}>
                <div className="bd-when">{t(e.when)}</div>
                <div>
                  <h3>{t(e.title)}</h3>
                  <div className="bd-org">{t(e.org)}</div>
                  <p>{t(e.text)}</p>
                  <div className="bd-tags">{e.tags.map((x) => <span key={x}>{x}</span>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section>
          <Title n="02">{ui.sections.education}</Title>
          <div className="bd-grid small">
            {EDUCATION.map((e, i) => (
              <Reveal className="bd-card" delay={(i % 3) * 0.06} key={i} style={{ '--c': COLORS[(i + 1) % 4] }}>
                <div className="bd-when">{t(e.when)}</div>
                <h3>{t(e.title)}</h3>
                <p>{t(e.org)}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section>
          <Title n="03">{ui.sections.certs}</Title>
          <div className="bd-grid small">
            {CERTS.map((c, i) => (
              <Reveal className="bd-card" delay={i * 0.08} key={i} style={{ '--c': COLORS[(i + 2) % 4] }}>
                <div className="bd-when">{t(c.kind)}</div>
                <h3>★ {t(c.title)}</h3>
                <p>{t(c.text)}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="bd-projects">
          <Title n="04">{ui.sections.projects}</Title>
          <div className="bd-grid">
            {PROJECTS.map((pr, i) => (
              <Reveal className="bd-card" delay={(i % 3) * 0.06} key={i} style={{ '--c': COLORS[i % 4] }}>
                <div className="bd-when">{t(pr.kind)}</div>
                <h3>{t(pr.name)}</h3>
                <p>{t(pr.text)}</p>
                <div className="bd-links">{pr.links.map(([l, h]) => <a key={h} href={h} target="_blank" rel="noopener noreferrer">{t(l)} ↗</a>)}</div>
              </Reveal>
            ))}
          </div>
          <Reveal style={{ marginTop: 28 }}><a className="bd-btn dark" href={`${LINKS.github}?tab=repositories`} target="_blank" rel="noopener noreferrer">{ui.allRepos} ↗</a></Reveal>
        </section>

        <section>
          <Title n="05">{ui.sections.tools}</Title>
          <div className="bd-grid small">
            {TOOLS.map((g, i) => (
              <Reveal className="bd-card" delay={(i % 3) * 0.06} key={i} style={{ '--c': COLORS[i % 4] }}>
                <h3>{t(g.group)}</h3>
                <div className="bd-tags">{g.items.map((x) => <span key={x}>{x}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <footer className="bd-contact">
        <div className="bd-wrap">
          <Reveal as="h2">{ui.contactTitle}</Reveal>
          <Reveal as="p">{ui.contactLead}</Reveal>
          <Reveal className="bd-btns">
            <a className="bd-btn dark" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            <a className="bd-btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="bd-btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </Reveal>
          <small>© 2026 {ui.footer}</small>
        </div>
      </footer>
    </div>
  )
}
