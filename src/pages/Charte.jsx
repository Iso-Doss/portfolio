import { useState } from 'react'
import { useLang, Reveal } from '../lib.jsx'

// Page « Charte graphique » : documente la marque Iso-Doss. Les valeurs reflètent src/styles/tokens.css.
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return ((x + 0.05) / (y + 0.05)).toFixed(1)
}

const COLORS = [
  { name: 'Émeraude', en: 'Emerald', hex: '#0f6b4f', role: { fr: 'Primaire : boutons, liens, accents', en: 'Primary: buttons, links, accents' } },
  { name: 'Ambre', en: 'Amber', hex: '#c8782a', role: { fr: 'Secondaire : étiquettes, détails chauds', en: 'Secondary: labels, warm details' } },
  { name: 'Encre', en: 'Ink', hex: '#1c1b19', role: { fr: 'Texte principal', en: 'Main text' } },
  { name: 'Papier', en: 'Paper', hex: '#faf8f4', role: { fr: 'Fond de page', en: 'Page background' } },
  { name: 'Brume', en: 'Mist', hex: '#e3f1ea', role: { fr: 'Fond des puces et zones douces', en: 'Chips and soft areas background' } },
  { name: 'Pierre', en: 'Stone', hex: '#6a665e', role: { fr: 'Texte secondaire', en: 'Secondary text' } },
]
const DARK = [
  { name: 'Émeraude clair', en: 'Light emerald', hex: '#4fc79a' }, { name: 'Ambre clair', en: 'Light amber', hex: '#e39a4f' },
  { name: 'Nuit', en: 'Night', hex: '#121311' }, { name: 'Surface', en: 'Surface', hex: '#1b1c19' },
]

const T = {
  fr: {
    title: 'Charte graphique', lead: "Les règles visuelles et éditoriales de la marque Iso-Doss : à suivre pour que chaque page, document ou post reste reconnaissable.",
    logo: 'Logo', logoText: "Le monogramme « ID » sert d'icône (favicon, avatar). Le logotype « Iso-Doss » s'écrit avec le trait d'union, toujours en Fraunces Bold. Laissez autour du logo un espace libre égal à la hauteur du « I ».",
    color: 'Couleurs', colorText: 'Un vert profond et un ambre chaleureux sur un papier crème. Les rapports de contraste respectent WCAG AA (4,5 minimum pour le texte courant).',
    dark: 'Mode sombre', typo: 'Typographie', typoText: 'Trois voix : Fraunces pour les titres (caractère, élégance), Inter pour le texte (lisibilité), JetBrains Mono pour les détails techniques (dates, étiquettes, code).',
    scale: 'Échelle et espacement', shape: 'Formes et ombres', comps: 'Composants', motion: 'Mouvement', motionText: "Les animations accompagnent la lecture, elles ne la ralentissent pas : apparition au défilement (0,7 s), survol qui soulève de 2 à 6 px, compteurs de 1,4 s. Tout est désactivé quand le visiteur demande « réduire les animations ».",
    voice: 'Ton éditorial', voiceList: ['Direct et concret : des faits, des chiffres, des verbes d\'action.', 'Chaleureux sans familiarité : « je » plutôt que « nous », jamais de jargon creux.', "Bilingue : tout texte existe en français et en anglais, avec le même sens et le même niveau de détail.", 'Le nom court « Iso-Doss » en titre, le nom complet « Israël Morel DOSSOU » en signature.'],
    do: 'À faire', dont: 'À éviter',
    doList: ['Un seul bouton primaire par écran.', 'Émeraude pour agir, ambre pour étiqueter.', 'Titres en Fraunces, jamais en gras Inter.', 'Contraste 4,5:1 minimum.'],
    dontList: ["Mélanger émeraude et ambre dans un même bouton.", "Déformer ou recolorer le logo.", "Plus de 2 familles de polices par page.", 'Animer sans raison de lecture.'],
    sample: 'Exemple', primary: 'Bouton primaire', secondary: 'Bouton secondaire', chip: 'Puce', card: 'Carte projet', cardText: 'Une description courte, deux phrases au plus.', ratioLabel: 'contraste sur papier',
    copy: 'Copier', copied: 'Copié',
  },
  en: {
    title: 'Brand guidelines', lead: 'The visual and editorial rules of the Iso-Doss brand: follow them so every page, document or post stays recognisable.',
    logo: 'Logo', logoText: 'The “ID” monogram is the icon (favicon, avatar). The “Iso-Doss” wordmark is always written with the hyphen, in Fraunces Bold. Keep clear space around the logo equal to the height of the “I”.',
    color: 'Colours', colorText: 'A deep green and a warm amber on a cream paper. Contrast ratios meet WCAG AA (4.5 minimum for body text).',
    dark: 'Dark mode', typo: 'Typography', typoText: 'Three voices: Fraunces for headings (character, elegance), Inter for text (readability), JetBrains Mono for technical details (dates, labels, code).',
    scale: 'Scale and spacing', shape: 'Shapes and shadows', comps: 'Components', motion: 'Motion', motionText: 'Animations support reading, they never slow it down: reveal on scroll (0.7 s), hover lift of 2 to 6 px, counters of 1.4 s. Everything is disabled when the visitor asks to reduce motion.',
    voice: 'Editorial voice', voiceList: ['Direct and concrete: facts, numbers, action verbs.', 'Warm but not casual: “I” rather than “we”, no empty jargon.', 'Bilingual: every text exists in French and English, with the same meaning and level of detail.', 'The short name “Iso-Doss” in headlines, the full name “Israël Morel DOSSOU” as signature.'],
    do: 'Do', dont: "Don't",
    doList: ['One primary button per screen.', 'Emerald to act, amber to label.', 'Headings in Fraunces, never bold Inter.', 'Contrast of 4.5:1 minimum.'],
    dontList: ['Mix emerald and amber in the same button.', 'Stretch or recolour the logo.', 'Use more than 2 font families per page.', 'Animate with no reading purpose.'],
    sample: 'Sample', primary: 'Primary button', secondary: 'Secondary button', chip: 'Chip', card: 'Project card', cardText: 'A short description, two sentences at most.', ratioLabel: 'contrast on paper',
    copy: 'Copy', copied: 'Copied',
  },
}

function Swatch({ c, lang, copy }) {
  const [done, setDone] = useState(false)
  const onClick = () => {
    try { navigator.clipboard.writeText(c.hex) } catch (e) {}
    setDone(true); setTimeout(() => setDone(false), 1200)
  }
  const light = lum(c.hex) > 0.4
  return (
    <button className="ch-swatch" onClick={onClick} title={`${copy.copy} ${c.hex}`}>
      <span className="ch-chip" style={{ background: c.hex, color: light ? '#1c1b19' : '#fff' }}>{done ? copy.copied : c.hex}</span>
      <b>{lang === 'fr' ? c.name : c.en}</b>
      {c.role && <em>{c.role[lang]}</em>}
      {c.role && <small>{ratio(c.hex, '#faf8f4')}:1 {copy.ratioLabel}</small>}
    </button>
  )
}

const Logo = ({ dark, mono }) => (
  <svg viewBox="0 0 260 80" role="img" aria-label="Iso-Doss">
    <rect x="4" y="8" width="64" height="64" rx="16" fill={mono ? '#fff' : '#0f6b4f'} />
    <text x="36" y="52" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontWeight="700" fontSize="32" fill={mono ? '#0f6b4f' : '#fff'}>ID</text>
    <text x="84" y="53" fontFamily="Fraunces, Georgia, serif" fontWeight="700" fontSize="36" fill={dark || mono ? '#fff' : '#1c1b19'}>Iso<tspan fill={mono ? '#fff' : '#c8782a'}>-</tspan>Doss</text>
  </svg>
)

export default function Charte() {
  const { lang } = useLang()
  const t = T[lang]
  const Sec = ({ title, children, id }) => (
    <Reveal as="section" className="ch-sec" id={id}><h2>{title}</h2>{children}</Reveal>
  )
  return (
    <div className="ch">
      <div className="ch-wrap">
        <header className="ch-head">
          <span className="ch-eyebrow">Iso-Doss · v1.0</span>
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
        </header>

        <Sec title={t.logo}>
          <p className="ch-p">{t.logoText}</p>
          <div className="ch-logos">
            <div className="l1"><Logo /></div>
            <div className="l2"><Logo dark /></div>
            <div className="l3"><Logo mono /></div>
            <div className="l4"><svg viewBox="0 0 80 80" role="img" aria-label="ID"><rect x="8" y="8" width="64" height="64" rx="16" fill="#0f6b4f" /><text x="40" y="52" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontWeight="700" fontSize="32" fill="#fff">ID</text></svg></div>
          </div>
        </Sec>

        <Sec title={t.color}>
          <p className="ch-p">{t.colorText}</p>
          <div className="ch-swatches">{COLORS.map((c) => <Swatch key={c.hex} c={c} lang={lang} copy={t} />)}</div>
          <h3>{t.dark}</h3>
          <div className="ch-swatches dark">{DARK.map((c) => <Swatch key={c.hex} c={c} lang={lang} copy={t} />)}</div>
        </Sec>

        <Sec title={t.typo}>
          <p className="ch-p">{t.typoText}</p>
          <div className="ch-type">
            <div><small>Fraunces · 700 · {lang === 'fr' ? 'Titres' : 'Headings'}</small><div className="f1">Aa — Développeur Full-Stack</div></div>
            <div><small>Inter · 400 / 500 / 600 · {lang === 'fr' ? 'Texte' : 'Body'}</small><div className="f2">Je conçois des applications web et mobiles robustes, de l'API REST à l'interface.</div></div>
            <div><small>JetBrains Mono · 400 / 500 · {lang === 'fr' ? 'Détails' : 'Details'}</small><div className="f3">2026 · Laravel · React · 04 — RÉALISATIONS</div></div>
          </div>
        </Sec>

        <Sec title={t.scale}>
          <div className="ch-scale">
            {[['2xl', 'clamp(2.4rem,6vw,4.2rem)'], ['xl', 'clamp(1.8rem,4vw,2.5rem)'], ['lg', '1.25rem'], ['md', '1rem'], ['sm', '0.9rem'], ['xs', '0.78rem']].map(([k, v]) => (
              <div key={k}><code>--fs-{k}</code><span style={{ fontSize: `var(--fs-${k})`, fontFamily: 'var(--font-display)' }}>Iso-Doss</span></div>
            ))}
          </div>
          <div className="ch-space">{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <div key={n}><i style={{ width: `var(--sp-${n})`, height: `var(--sp-${n})` }} /><code>--sp-{n}</code></div>)}</div>
        </Sec>

        <Sec title={t.shape}>
          <div className="ch-shapes">
            <div style={{ borderRadius: 'var(--radius)' }}><code>--radius 14px</code></div>
            <div style={{ borderRadius: 99 }}><code>--radius-pill</code></div>
            <div style={{ borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)' }}><code>--shadow</code></div>
          </div>
        </Sec>

        <Sec title={t.comps}>
          <div className="ch-comps">
            <div><small>{t.primary}</small><a href="#/charte" className="ed-btn primary" onClick={(e) => e.preventDefault()}>{t.sample}</a></div>
            <div><small>{t.secondary}</small><a href="#/charte" className="ed-btn" onClick={(e) => e.preventDefault()}>{t.sample}</a></div>
            <div><small>{t.chip}</small><span className="ed-chip">Laravel</span> <span className="ed-chip">React</span></div>
            <div className="card"><small>{t.card}</small><article className="ed-card"><span className="ed-kind">Laravel + React</span><h3>Mes Épreuves</h3><p>{t.cardText}</p></article></div>
          </div>
        </Sec>

        <Sec title={t.motion}><p className="ch-p">{t.motionText}</p></Sec>

        <Sec title={t.voice}>
          <ul className="ch-voice">{t.voiceList.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="ch-dd">
            <div className="do"><h3>✓ {t.do}</h3><ul>{t.doList.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="dont"><h3>✗ {t.dont}</h3><ul>{t.dontList.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </Sec>
      </div>
    </div>
  )
}
