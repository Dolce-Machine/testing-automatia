const home = {
  id: 'accueil',
  title: 'Testing Automatia',
  navTitle: 'Accueil',
  emoji: '🤖',
  hero: true,
  kicker: "L'académie des robots testeurs",
  tagline:
    'Apprends à faire cliquer, taper et vérifier des robots à ta place, sans te noyer dans le jargon.',
  intro:
    'Selenium, Robot Framework, Playwright, Cypress : on les décortique un par un, avec les mêmes questions et le même exemple, pour que tu puisses enfin les comparer pour de vrai.',

  sections: [
    {
      id: 'bienvenue',
      title: 'Bienvenue à bord 👋',
      navTitle: 'Bienvenue',
      blocks: [
        {
          type: 'p',
          text: "Tu testes une appli à la main et tu refais **la même checklist** à chaque livraison ? Tu commences à connaître le formulaire de connexion par cœur ? Bonne nouvelle : un robot peut le faire pour toi.",
        },
        {
          type: 'p',
          text: "Ce site s'adresse aux testeurs et testeuses qui débutent, et aux devs qui découvrent le test automatisé. Pas besoin d'être expert en code : chaque exemple est commenté ligne par ligne.",
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "Ici, on vise **juste** avant de viser **joli**. Chaque commande et chaque bout de code est écrit pour fonctionner réellement, avec la syntaxe actuelle de chaque outil.",
        },
      ],
    },

    {
      id: 'test-automatise',
      title: "C'est quoi, un test automatisé ?",
      navTitle: 'Un test automatisé ?',
      blocks: [
        {
          type: 'p',
          text: "Un test automatisé, c'est **un programme qui utilise ton application à ta place**, puis qui vérifie que le résultat est celui attendu.",
        },
        {
          type: 'p',
          text: "Imagine une recette de cuisine ultra précise, suivie par un robot qui ne se lasse jamais. Il casse les œufs, mélange, enfourne… et goûte à la fin. Si c'est raté, il te prévient tout de suite. 🍰",
        },
        { type: 'h', text: 'Les 3 temps de tout test : Arrange, Act, Assert' },
        {
          type: 'list',
          ordered: true,
          items: [
            "**Arrange (préparer)** : on met en place le décor. On ouvre le navigateur, on va sur la bonne page, on prépare les données.",
            "**Act (agir)** : on fait l'action à tester. On remplit le formulaire et on clique sur « Login ».",
            "**Assert (vérifier)** : on compare le résultat réel au résultat attendu. Le titre de la page doit être « Products ».",
          ],
        },
        {
          type: 'code',
          lang: 'text',
          title: 'Le test de connexion, en français',
          code: `
ARRANGE  Ouvrir le navigateur sur https://www.saucedemo.com
ACT      Saisir « standard_user » dans le champ identifiant
ACT      Saisir « secret_sauce » dans le champ mot de passe
ACT      Cliquer sur le bouton « Login »
ASSERT   Le titre affiché est « Products »
ASSERT   L'adresse de la page se termine par /inventory.html
`,
        },
        {
          type: 'callout',
          variant: 'tip',
          text: "Un test sans **Assert**, ce n'est pas un test : c'est une balade. Il passera toujours au vert, même si l'appli est cassée.",
        },
      ],
    },

    {
      id: 'pourquoi',
      title: 'Pourquoi (et quand) automatiser ?',
      navTitle: 'Pourquoi automatiser ?',
      blocks: [
        { type: 'h', text: "Ce qu'on y gagne" },
        {
          type: 'list',
          items: [
            "**Du temps** : 200 vérifications en quelques minutes, la nuit, sans toi.",
            "**De la régularité** : le robot ne saute jamais une étape parce qu'il est vendredi 17 h.",
            '**Un filet de sécurité** : chaque modification du code est vérifiée automatiquement (en intégration continue).',
            "**De la confiance** : on ose modifier le code, puisqu'on sait qu'une régression sera détectée.",
          ],
        },
        { type: 'h', text: "Quand ce n'est PAS une bonne idée" },
        {
          type: 'list',
          items: [
            "La fonctionnalité change tous les jours : tu passeras ta vie à réparer le test.",
            "Le test ne sera joué qu'une ou deux fois : le faire à la main coûte moins cher.",
            "On teste un ressenti (« est-ce que c'est agréable ? ») : l'œil humain reste imbattable.",
          ],
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "L'automatisation ne remplace pas le testeur : elle lui enlève les tâches répétitives pour qu'il puisse faire du test **exploratoire**, là où il est le plus utile.",
        },
      ],
    },

    {
      id: 'pyramide',
      title: 'La pyramide des tests',
      blocks: [
        {
          type: 'p',
          text: "Tous les tests ne se valent pas. La pyramide des tests rappelle qu'on veut **beaucoup de petits tests rapides** à la base et **peu de gros tests lents** au sommet.",
        },
        {
          type: 'pyramid',
          levels: [
            {
              label: 'Tests de bout en bout (E2E / UI)',
              qty: 'peu',
              color: '#ec4899',
              desc: "Un vrai navigateur, un vrai parcours utilisateur. Lents mais très parlants. **C'est le terrain de jeu de nos 4 frameworks.**",
            },
            {
              label: "Tests d'API / d'intégration",
              qty: 'pas mal',
              color: '#8b5cf6',
              desc: "On vérifie que les briques communiquent bien entre elles, sans passer par l'écran.",
            },
            {
              label: 'Tests unitaires',
              qty: 'beaucoup',
              color: '#0ea5e9',
              desc: 'On teste une fonction toute seule. Ultra rapides, écrits par les devs.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          text: "Le piège du « cornet de glace » : tout tester via l'interface graphique. Résultat : une suite lente, fragile, et une équipe qui finit par ignorer les tests rouges.",
        },
      ],
    },

    {
      id: 'frameworks',
      title: 'Les 4 frameworks de ce guide',
      navTitle: 'Les 4 frameworks',
      blocks: [
        {
          type: 'p',
          text: "Chacun a son caractère. Clique sur une carte pour sauter directement à son chapitre.",
        },
        { type: 'cards' },
        {
          type: 'p',
          text: "Tu veux une réponse rapide ? Saute au [comparatif](#comparatif) ou au [guide « Quel framework choisir ? »](#choisir).",
        },
      ],
    },

    {
      id: 'mode-emploi',
      title: "Mode d'emploi du site",
      navTitle: "Mode d'emploi",
      blocks: [
        {
          type: 'p',
          text: 'Chaque chapitre framework suit **exactement le même plan**. Tu peux donc comparer « Les variables » de Cypress avec « Les variables » de Robot Framework en deux clics.',
        },
        {
          type: 'list',
          items: [
            "**Le même scénario partout** : se connecter sur [saucedemo.com](https://www.saucedemo.com), un faux site e-commerce fait pour s'entraîner (identifiant `standard_user`, mot de passe `secret_sauce`).",
            "**Les attentes** sont testées sur [the-internet.herokuapp.com](https://the-internet.herokuapp.com), une collection de pages pièges (chargements lents, éléments qui apparaissent…).",
            '**Les blocs de code** ont un bouton « Copier ». Les blocs Python / Java ont des onglets : ton choix est mémorisé pour toute la page.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'Les encadrés verts donnent une **astuce**, utile mais pas indispensable.',
        },
        {
          type: 'callout',
          variant: 'warning',
          text: "Les encadrés orange signalent un **piège** : l'erreur que tout le monde fait au moins une fois.",
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "Les encadrés violets résument **ce qu'il faut retenir**. Si tu ne lis qu'eux, tu as déjà l'essentiel.",
        },
      ],
    },
  ],
};

export default home;
