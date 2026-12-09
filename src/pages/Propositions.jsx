import { useLang, Reveal } from '../lib.jsx'

const ITEMS = [
  {
    href: '#/', cls: 'pr-t0', name: { fr: 'Éditorial', en: 'Editorial' }, tag: 'Portfolio',
    text: { fr: 'Le design de référence : papier chaud, titres en serif, vert émeraude. Sobre, lisible, crédible auprès des recruteurs et des entreprises.', en: 'The reference design: warm paper, serif headings, emerald green. Sober, readable, credible for recruiters and companies.' },
    points: { fr: ['Idéal pour : recrutement, clients corporate', 'Frise chronologique animée', 'Clair et sombre'], en: ['Best for: hiring, corporate clients', 'Animated timeline', 'Light and dark'] },
  },
  {
    href: '#/proposition-1', cls: 'pr-t1', name: { fr: 'Terminal', en: 'Terminal' }, tag: 'Proposition 1',
    text: { fr: "Une console de développeur : commandes, historique de commits, texte tapé. Un clin d'œil assumé pour parler aux équipes techniques.", en: 'A developer console: commands, commit history, typed text. A deliberate nod to speak to technical teams.' },
    points: { fr: ['Idéal pour : CTO, équipes tech, open source', 'Parcours présenté comme git log', 'Sombre uniquement'], en: ['Best for: CTOs, tech teams, open source', 'Career shown as git log', 'Dark only'] },
  },
  {
    href: '#/proposition-2', cls: 'pr-t2', name: { fr: 'Bold', en: 'Bold' }, tag: 'Proposition 2',
    text: { fr: 'Néo-brutalisme : aplats vifs, gros traits, bandeau défilant des technologies. Mémorable et plein d\'énergie.', en: 'Neo-brutalism: bright flat colours, thick strokes, scrolling technology ticker. Memorable and full of energy.' },
    points: { fr: ['Idéal pour : agences, startups, créatifs', 'Cartes à ombre dure', 'Forte identité visuelle'], en: ['Best for: agencies, startups, creatives', 'Hard-shadow cards', 'Strong visual identity'] },
  },
  {
    href: '#/proposition-3', cls: 'pr-t3', name: { fr: 'Aurora', en: 'Aurora' }, tag: 'Proposition 3',
    text: { fr: 'Fond sombre dégradé, cartes en verre dépoli, halo qui suit la souris. Moderne, premium, façon produit SaaS.', en: 'Dark gradient background, frosted-glass cards, a halo that follows the cursor. Modern, premium, SaaS-product style.' },
    points: { fr: ['Idéal pour : fintech, produit, investisseurs', 'Grille « bento »', 'Effets de lumière'], en: ['Best for: fintech, product, investors', 'Bento grid', 'Light effects'] },
  },
]

export default function Propositions() {
  const { lang } = useLang()
  return (
    <div className="pr">
      <div className="pr-wrap">
        <header className="pr-head">
          <h1>{lang === 'fr' ? 'Quatre directions, un même contenu' : 'Four directions, one content'}</h1>
          <p>{lang === 'fr' ? 'Les quatre designs lisent les mêmes données (src/data.js) : changez un texte une fois, tous les sites se mettent à jour. Ouvrez-les, comparez, puis gardez celui qui vous ressemble.' : 'All four designs read the same data (src/data.js): change a text once and every site updates. Open them, compare, then keep the one that feels like you.'}</p>
        </header>
        <div className="pr-grid">
          {ITEMS.map((it, i) => (
            <Reveal as="a" href={it.href} className="pr-card" delay={i * 0.07} key={it.href}>
              <div className={`pr-thumb ${it.cls}`}><b>Iso-Doss</b><i>{it.tag}</i></div>
              <div className="pr-body">
                <h3>{it.name[lang]}</h3>
                <p>{it.text[lang]}</p>
                <ul>{it.points[lang].map((x) => <li key={x}>{x}</li>)}</ul>
                <span className="pr-go">{lang === 'fr' ? 'Ouvrir →' : 'Open →'}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
