# Iso-Doss — Portfolio (React + Vite)

Site portfolio bilingue (FR / EN) avec charte graphique et trois propositions de design.

| Adresse | Page |
| --- | --- |
| `#/` | Portfolio principal « Éditorial » |
| `#/proposition-1` | Proposition 1 · Terminal |
| `#/proposition-2` | Proposition 2 · Bold |
| `#/proposition-3` | Proposition 3 · Aurora |
| `#/propositions` | Comparer les quatre designs |
| `#/charte` | Charte graphique |

## Démarrer

```bash
npm install
npm run dev      # développement
npm run build    # production → dist/
```

## Modifier le contenu

Tous les textes sont dans **`src/data.js`**, en français et en anglais. Les quatre designs lisent ce fichier : un changement se répercute partout.

- Certifications : section `CERTS` (ajoutez intitulé exact, année et lien quand vous les avez).
- Poste Head of Technical : section `EXPERIENCE` (première entrée).

## Charte graphique

Les couleurs, polices, échelles et formes sont des variables CSS dans **`src/styles/tokens.css`**. La page `#/charte` les documente (logo, couleurs avec contrastes, typographie, composants, ton éditorial).

## Choisir un design

Pour garder une seule direction, supprimez les autres pages dans `src/App.jsx` (tableau `ROUTES`), leurs fichiers dans `src/pages/` et `src/styles/`, puis les imports dans `src/main.jsx`. Le dock de navigation (`.dock`) est un outil de comparaison : retirez-le dans `App.jsx` une fois le choix fait.

## Déploiement

`vite.config.js` utilise `base: './'` et le routage se fait par hash : le dossier `dist/` fonctionne tel quel sur Netlify, GitHub Pages ou n'importe quel hébergement statique.
