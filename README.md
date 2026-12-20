# 🤖 Testing Automatia

Site de documentation, en français, pour comprendre et comparer les principaux frameworks d'automatisation de tests : **Selenium**, **Robot Framework**, **Playwright** et **Cypress**.

👉 **Voir le site : [dolce-machine.github.io/testing-automatia](https://dolce-machine.github.io/testing-automatia/)**

Le site est entièrement statique (React 18 + Vite) et tient sur une seule page. Il propose un sommaire avec scroll spy, un menu burger sur mobile, le mode clair/sombre, un bouton « copier » sur chaque bloc de code et un guide de décision interactif.

## Démarrer

Prérequis : Node.js 18 ou plus récent.

```bash
npm install        # installe les dépendances
npm run dev        # lance le serveur local → http://localhost:5173
npm run build      # construit le site dans dist/
npm run preview    # sert dist/ en local pour vérifier le build
```

## Déployer

`vite.config.js` utilise `base: './'`, donc le contenu de `dist/` fonctionne tel quel :

- **Netlify** : commande de build `npm run build`, dossier de publication `dist`.
- **GitHub Pages** : publie le dossier `dist/`, par exemple avec l'action officielle `actions/deploy-pages`.

## Structure

```
src/
├── content/      ← tout le texte du site (un fichier par chapitre)
├── components/   ← les composants React (un dossier par composant + CSS Module)
├── hooks/        ← useScrollSpy (IntersectionObserver), useTheme
├── utils/        ← mini-syntaxe inline, coloration syntaxique, défilement
└── styles/       ← variables CSS des thèmes clair et sombre
```

## Ajouter un framework

1. Copie `src/content/cypress.js` en `src/content/monframework.js` et adapte-le. Garde les mêmes clés : `id`, `title`, `emoji`, `accent`, `tagline`, `comparison`, `sections`.
2. Dans `src/content/index.js`, importe le fichier et ajoute-le au tableau `frameworks`.

Le sommaire, les cartes de l'accueil et le tableau comparatif se mettent à jour automatiquement.

## Format du contenu

Chaque section est une liste de blocs. Les types disponibles sont : `p`, `h`, `list`, `code`, `tabs`, `callout` (`tip` / `warning` / `remember`), `table`, `proscons`, `comparison`, `cards`, `pyramid`, `decision` et `profiles`.

Dans les textes, la mini-syntaxe suivante est reconnue : `` `code` ``, `**gras**`, `[lien](https://…)` et `[lien interne](#ancre)`.

> ⚠️ Les exemples de code sont écrits dans des template literals JavaScript. Pour obtenir un `${…}` littéral (variables Robot Framework, template strings), il faut écrire `\${…}`. Pour obtenir un backslash, il faut écrire `\\`.
