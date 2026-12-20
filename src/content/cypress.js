/* Chapitre Cypress : Cypress 13+ en JavaScript
 * ⚠️ Dans les template literals : \` pour un backtick, \${ pour un ${ littéral.
 */

const cypress = {
  id: 'cypress',
  title: 'Cypress',
  emoji: '🌲',
  accent: '#6C47FF',
  kicker: 'Framework n°4',
  tagline: 'Le testeur qui vit DANS le navigateur.',
  cardMeta: 'JavaScript · TypeScript',
  intro:
    "Lancé en 2017, Cypress a séduit les développeurs front avec son interface interactive : on voit le test s'exécuter, et on peut remonter le temps commande par commande.",

  comparison: {
    langages: 'JavaScript, TypeScript',
    navigateurs: 'Chrome, Edge, Electron, Chromium, Firefox (WebKit expérimental)',
    vitesse: '🟢 Rapide en local ; parallélisme via Cypress Cloud (payant) ou outils tiers',
    apprentissage: '🟢 Facile pour démarrer, 🟠 le modèle asynchrone demande un déclic',
    attentes: '✅ Oui : les requêtes et assertions ré-essaient automatiquement',
    parallele: 'Cypress Cloud (payant) ou outils communautaires',
    onglets: '⚠️ Un seul onglet ; multi-domaines via `cy.origin()`',
    api: '✅ `cy.request()` et interception réseau `cy.intercept()`',
    outillage: 'Runner interactif avec time travel, captures et vidéos, Cypress Cloud',
    licence: 'MIT (outil), Cypress Cloud payant au-delà de l\'offre gratuite',
    ideal: 'Applications web modernes (SPA), équipes front en JS/TS, tests écrits par les devs, tests de composants',
  },

  sections: [
    /* ------------------------------------------------------------------ */
    {
      id: 'cest-quoi',
      title: "C'est quoi ?",
      blocks: [
        {
          type: 'p',
          text: "Cypress est un framework de test **tout-en-un** pour le web, en JavaScript. Contrairement à Selenium, il s'exécute **à l'intérieur** du navigateur, à côté de ton application. C'est un **inspecteur installé dans la maison** plutôt qu'un visiteur qui sonne à la porte : il voit tout et il agit vite.",
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "Le revers de la médaille : vivre dans un seul onglet impose des limites (pas de multi-onglets, multi-domaines via `cy.origin()`). Et un **modèle asynchrone** particulier, qui change complètement la façon d'utiliser les variables (voir plus bas).",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'installation',
      title: 'Installation',
      blocks: [
        {
          type: 'p',
          text: 'Prérequis : **Node.js** LTS (20 ou plus récent). Dans le dossier de ton projet :',
        },
        {
          type: 'code',
          lang: 'bash',
          code: `
# 1. Crée un package.json si tu n'en as pas encore
npm init -y

# 2. Installe Cypress comme dépendance de développement
npm install cypress --save-dev

# 3. Ouvre l'interface (la première fois, elle génère la structure du projet)
npx cypress open
`,
        },
        {
          type: 'p',
          text: "Dans l'interface, choisis **E2E Testing**, valide les fichiers de configuration proposés, puis un navigateur. Cypress crée :",
        },
        {
          type: 'code',
          lang: 'text',
          code: `
cypress.config.js        ← la configuration
cypress/
├── e2e/                 ← tes tests (*.cy.js)
├── fixtures/            ← les données de test (JSON)
└── support/
    ├── commands.js      ← tes commandes personnalisées
    └── e2e.js           ← chargé avant chaque fichier de test
`,
        },
        {
          type: 'code',
          lang: 'bash',
          title: 'Les commandes du quotidien',
          code: `
npx cypress open                      # mode interactif (idéal pour écrire et débugger)
npx cypress run                       # mode sans fenêtre (CI), navigateur Electron par défaut
npx cypress run --browser chrome      # sur un navigateur précis
npx cypress run --spec "cypress/e2e/login.cy.js"   # un seul fichier
`,
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'premier-test',
      title: 'Premier test',
      blocks: [
        {
          type: 'code',
          lang: 'javascript',
          title: 'cypress/e2e/login.cy.js',
          code: `
describe('Connexion', () => {                                 // un groupe de tests
  it('se connecte avec un utilisateur valide', () => {        // un test
    cy.visit('https://www.saucedemo.com');                    // ouvre la page

    cy.get('[data-test="username"]').type('standard_user');   // trouve le champ, tape l'identifiant
    cy.get('[data-test="password"]').type('secret_sauce');    // tape le mot de passe
    cy.get('[data-test="login-button"]').click();             // clique sur "Login"

    cy.url().should('include', '/inventory.html');            // ré-essaie jusqu'à ce que l'URL corresponde
    cy.get('[data-test="title"]').should('have.text', 'Products');   // ré-essaie jusqu'au bon texte
  });
});
`,
        },
        { type: 'code', lang: 'bash', code: 'npx cypress run --spec "cypress/e2e/login.cy.js"' },
        {
          type: 'callout',
          variant: 'tip',
          text: "Lance-le plutôt avec `npx cypress open` : clique sur une commande dans le panneau de gauche et Cypress te montre **l'état de la page à cet instant précis** (le fameux time travel).",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'variables',
      title: 'Les variables',
      blocks: [
        {
          type: 'p',
          text: "Bienvenue dans le chapitre qui fait le plus mal aux débutants en Cypress. 😅 Tout part d'une idée : **les commandes `cy.*` ne s'exécutent pas quand on les appelle**. Une fois que tu as compris ça, tout le reste devient logique.",
        },

        /* 1. Pourquoi pas const x = cy.get */
        { type: 'h', text: '1. Pourquoi « const x = cy.get(...) » ne marche pas' },
        {
          type: 'p',
          text: "Quand le code de ton test s'exécute, chaque `cy.get()`, `cy.click()`… est simplement **ajouté à une file d'attente**. C'est une **liste de courses** : tu écris « acheter du pain », mais le pain n'est pas encore dans ta main. Cypress exécute la liste **après**, une commande après l'autre.",
        },
        {
          type: 'code',
          lang: 'javascript',
          title: '❌ Ce que tout le monde essaie',
          code: `
it('lit le titre', () => {
  cy.visit('/');
  // (connexion…)

  const titre = cy.get('[data-test="title"]');   // ❌ titre n'est PAS l'élément : c'est un "Chainable" Cypress
  const texte = titre.text();                     // 💥 TypeError: titre.text is not a function
});
`,
        },
        {
          type: 'code',
          lang: 'javascript',
          title: '❌ Variante plus sournoise',
          code: `
it('lit le titre', () => {
  let texte;
  cy.get('[data-test="title"]').then(($titre) => {
    texte = $titre.text();                        // ✅ exécuté plus tard, quand l'élément est trouvé
  });
  cy.log(texte);                                  // ❌ undefined : évalué TOUT DE SUITE, à la mise en file
  console.log(texte);                             // ❌ undefined aussi
});
`,
        },
        {
          type: 'p',
          text: "L'ordre réel : Cypress lit **tout** le test (et remplit sa file), en appelant au passage `cy.log(undefined)` et `console.log(undefined)`. **Ensuite** seulement, il exécute la file : `cy.get`, puis le `.then` qui remplit `texte`. Trop tard.",
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "On ne **récupère** jamais la valeur d'une commande Cypress avec `=`. On la **reçoit**, dans un `.then()`, dans une assertion `.should()`, ou via un alias.",
        },

        /* 2. .then */
        { type: 'h', text: '2. .then() : recevoir la valeur au bon moment' },
        {
          type: 'p',
          text: "`.then(callback)` reçoit le résultat de la commande précédente (pour `cy.get`, un objet **jQuery**). Tout ce qui utilise cette valeur doit être **à l'intérieur** du callback.",
        },
        {
          type: 'code',
          lang: 'javascript',
          code: `
it('ajoute le premier produit au panier', () => {
  // (connexion faite avant…)
  cy.get('.inventory_item_name').first().invoke('text').then((nomProduit) => {
    // nomProduit est une vraie chaîne, utilisable ICI
    cy.get('.inventory_item button').first().click();         // "Add to cart" du 1er produit
    cy.get('.shopping_cart_link').click();
    cy.get('.cart_item').should('contain', nomProduit);       // ✅
  });
});
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: '.then() ne ré-essaie pas',
          text: "Une assertion dans `.then()` est vérifiée **une seule fois**. Pour vérifier un état qui peut mettre un peu de temps à arriver, utilise `.should()`, qui ré-essaie jusqu'au timeout.",
        },

        /* 3. Alias */
        { type: 'h', text: '3. Les alias : .as() et @alias' },
        {
          type: 'p',
          text: "Un **alias** donne un nom à un résultat pour le réutiliser plus loin, sans imbriquer des `.then()` à l'infini. On le crée avec `.as('nom')` et on le relit avec `cy.get('@nom')`.",
        },
        {
          type: 'code',
          lang: 'javascript',
          title: 'Alias d\'élément',
          code: `
beforeEach(() => {
  cy.visit('/');
  cy.get('[data-test="username"]').as('champUser');   // nomme le "comment le trouver"
});

it('utilise un alias', () => {
  cy.get('@champUser').type('standard_user');         // Cypress refait la recherche : jamais périmé
});
`,
        },
        {
          type: 'code',
          lang: 'javascript',
          title: 'Alias de valeur (type: "static")',
          code: `
it('garde le nom du produit', () => {
  // (connexion faite avant…)
  cy.get('.inventory_item_name').first().invoke('text').as('nomProduit', { type: 'static' });

  cy.get('.inventory_item button').first().click();
  cy.get('.shopping_cart_link').click();

  cy.get('@nomProduit').then((nom) => {
    cy.get('.cart_item').should('contain', nom);
  });
});
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Query ou static ?',
          text: "Depuis Cypress 12, un alias **rejoue la requête** quand on le relit (type `query`, par défaut). Ici, sans `{ type: 'static' }`, Cypress relirait `.inventory_item_name` **sur la page du panier** ! Pour figer une valeur, utilise `{ type: 'static' }` (Cypress 12.3+).",
        },
        {
          type: 'code',
          lang: 'javascript',
          title: 'Lire un alias avec this (attention aux fonctions fléchées)',
          code: `
describe('Alias et this', () => {
  beforeEach(() => {
    cy.fixture('utilisateurs').as('utilisateurs');   // charge cypress/fixtures/utilisateurs.json
  });

  it('marche avec function ()', function () {        // ✅ function classique : "this" est le contexte du test
    cy.visit('/');
    cy.get('[data-test="username"]').type(this.utilisateurs.standard.username);
  });

  it('casse avec une fonction fléchée', () => {
    cy.get('[data-test="username"]').type(this.utilisateurs.standard.username);
    // 💥 TypeError: Cannot read properties of undefined — "this" n'est pas le contexte du test
  });
});
`,
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "Les alias sont **remis à zéro entre chaque test**. Crée-les dans un `beforeEach()` (pas un `before()`) pour qu'ils existent dans tous les tests.",
        },

        /* 4. intercept */
        { type: 'h', text: '4. Les alias de requêtes réseau' },
        {
          type: 'p',
          text: 'Les alias servent aussi à **attendre une requête** précise. Exemple sur une application qui charge des produits depuis une API :',
        },
        {
          type: 'code',
          lang: 'javascript',
          code: `
cy.intercept('GET', '/api/produits*').as('chargementProduits');   // espionne la requête
cy.visit('/catalogue');
cy.wait('@chargementProduits')                                      // attend qu'elle se termine
  .its('response.statusCode')
  .should('eq', 200);
`,
        },

        /* 5. Cypress.env */
        { type: 'h', text: "5. Cypress.env() : les variables d'environnement" },
        {
          type: 'p',
          text: "`Cypress.env('nom')` lit une variable d'environnement **Cypress**. Elles peuvent venir de quatre endroits (du moins prioritaire au plus prioritaire) :",
        },
        {
          type: 'code',
          lang: 'javascript',
          title: '1. cypress.config.js → clé env',
          code: `
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  env: {
    utilisateur: 'standard_user',
  },
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
  },
});
`,
        },
        {
          type: 'code',
          lang: 'json',
          title: '2. cypress.env.json (à la racine, dans .gitignore)',
          code: `
{
  "motDePasse": "secret_sauce"
}
`,
        },
        {
          type: 'code',
          lang: 'bash',
          title: '3. Variables système préfixées CYPRESS_  ·  4. Option --env',
          code: `
# 3. Préfixe CYPRESS_ (retiré automatiquement : CYPRESS_motDePasse → motDePasse)
#    macOS / Linux :
CYPRESS_motDePasse=secret_sauce npx cypress run
#    Windows (PowerShell) :
$env:CYPRESS_motDePasse="secret_sauce"; npx cypress run

# 4. Option --env (la plus prioritaire), plusieurs valeurs séparées par des virgules
npx cypress run --env utilisateur=problem_user,motDePasse=secret_sauce
`,
        },
        {
          type: 'code',
          lang: 'javascript',
          title: 'Dans le test',
          code: `
it('se connecte avec les variables d\\'environnement', () => {
  cy.visit('/');
  cy.get('[data-test="username"]').type(Cypress.env('utilisateur'));
  cy.get('[data-test="password"]').type(Cypress.env('motDePasse'), { log: false });   // masqué dans le log
  cy.get('[data-test="login-button"]').click();
});
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: "L'erreur du débutant",
          text: "Écrire `process.env.MOT_DE_PASSE` dans un test. Le test tourne **dans le navigateur**, où `process.env` n'existe pas : passe par `Cypress.env()`.",
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Secrets et versions récentes',
          text: "Les valeurs de `Cypress.env()` sont envoyées au navigateur : n'y mets pas de secret de production sans précaution. Les versions récentes de Cypress font évoluer cette API pour mieux séparer secrets et valeurs publiques : consulte le guide de migration de ta version.",
        },

        /* 6. cypress.config */
        { type: 'h', text: '6. cypress.config.js : la configuration' },
        {
          type: 'code',
          lang: 'javascript',
          title: 'cypress.config.js',
          code: `
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',   // cy.visit('/') ira ici
    defaultCommandTimeout: 6000,            // délai des requêtes et assertions (4000 ms par défaut)
    viewportWidth: 1280,
    viewportHeight: 800,
    setupNodeEvents(on, config) {
      // code exécuté côté Node (plugins, tâches cy.task…)
      return config;
    },
  },
  env: {
    utilisateur: 'standard_user',
  },
});
`,
        },
        {
          type: 'p',
          text: 'On peut aussi lire ou surcharger la config dans un test : `Cypress.config(\'baseUrl\')`, ou `it(\'…\', { defaultCommandTimeout: 10000 }, () => { … })` pour un seul test.',
        },

        /* 7. Fixtures */
        { type: 'h', text: '7. Les fixtures : les données de test' },
        {
          type: 'code',
          lang: 'json',
          title: 'cypress/fixtures/utilisateurs.json',
          code: `
{
  "standard": { "username": "standard_user", "password": "secret_sauce" },
  "bloque": { "username": "locked_out_user", "password": "secret_sauce" }
}
`,
        },
        {
          type: 'tabs',
          tabs: [
            {
              label: 'cy.fixture()',
              blocks: [
                {
                  type: 'code',
                  lang: 'javascript',
                  code: `
it('refuse un utilisateur bloqué', () => {
  cy.fixture('utilisateurs').then((utilisateurs) => {   // asynchrone : la valeur arrive dans .then()
    cy.visit('/');
    cy.get('[data-test="username"]').type(utilisateurs.bloque.username);
    cy.get('[data-test="password"]').type(utilisateurs.bloque.password);
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('contain', 'locked out');
  });
});
`,
                },
              ],
            },
            {
              label: 'import',
              blocks: [
                {
                  type: 'code',
                  lang: 'javascript',
                  code: `
import utilisateurs from '../fixtures/utilisateurs.json';   // synchrone : une vraie variable JS

it('refuse un utilisateur bloqué', () => {
  cy.visit('/');
  cy.get('[data-test="username"]').type(utilisateurs.bloque.username);
  cy.get('[data-test="password"]').type(utilisateurs.bloque.password);
  cy.get('[data-test="login-button"]').click();
  cy.get('[data-test="error"]').should('contain', 'locked out');
});
`,
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: "L'`import` d'un JSON est souvent le plus simple : la valeur est disponible **immédiatement**, comme n'importe quelle variable JavaScript. C'est parfait pour boucler dessus et générer des tests.",
        },

        /* 8. data-driven + commande perso */
        { type: 'h', text: '8. Paramétrer un test et créer une commande' },
        {
          type: 'code',
          lang: 'javascript',
          title: 'cypress/e2e/login-refuse.cy.js',
          code: `
const cas = [
  { utilisateur: 'locked_out_user', message: 'Epic sadface: Sorry, this user has been locked out.' },
  { utilisateur: 'inconnu', message: 'Epic sadface: Username and password do not match any user in this service' },
];

describe('Connexions refusées', () => {
  cas.forEach(({ utilisateur, message }) => {
    it(\`refuse \${utilisateur}\`, () => {
      cy.seConnecter(utilisateur, 'secret_sauce');   // commande personnalisée (ci-dessous)
      cy.get('[data-test="error"]').should('have.text', message);
    });
  });
});
`,
        },
        {
          type: 'code',
          lang: 'javascript',
          title: 'cypress/support/commands.js',
          code: `
Cypress.Commands.add('seConnecter', (utilisateur, motDePasse) => {
  cy.visit('/');
  cy.get('[data-test="username"]').type(utilisateur);
  cy.get('[data-test="password"]').type(motDePasse, { log: false });
  cy.get('[data-test="login-button"]').click();
});
`,
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "Les variables **JavaScript** classiques (`const cas = [...]`) fonctionnent très bien tant qu'elles ne dépendent pas d'une commande `cy.*`. Le piège, c'est uniquement de vouloir **récupérer** le résultat d'une commande Cypress avec `=`.",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'localisateurs',
      title: 'Localiser des éléments',
      blocks: [
        {
          type: 'p',
          text: "Cypress utilise les **sélecteurs CSS** (moteur jQuery) avec `cy.get()`, et le **texte** avec `cy.contains()`.",
        },
        {
          type: 'code',
          lang: 'javascript',
          code: `
cy.get('[data-test="username"]');                 // attribut de test : le choix n°1
cy.get('#user-name');                             // id
cy.get('.inventory_item');                        // classe (renvoie les 6 produits)
cy.contains('Sauce Labs Backpack');               // le plus petit élément contenant ce texte
cy.contains('button', 'Start');                   // un <button> contenant "Start"

// Affiner
cy.get('.inventory_item').first();                // le premier
cy.get('.inventory_item').eq(2);                  // le 3e (index à partir de 0)
cy.get('.inventory_item').should('have.length', 6);

// Chercher DANS un élément
cy.contains('.inventory_item', 'Sauce Labs Backpack')   // la carte qui contient ce texte…
  .find('button')                                        // …puis son bouton
  .click();

cy.get('.inventory_item').eq(0).within(() => {    // toutes les commandes du bloc sont limitées à cet élément
  cy.get('.inventory_item_name').should('be.visible');
  cy.get('button').should('have.text', 'Add to cart');
});
`,
        },
        {
          type: 'table',
          head: ['Sélecteur', 'Verdict'],
          rows: [
            ['`[data-cy="..."]`, `[data-test="..."]`', '✅ Idéal : dédié aux tests, indépendant du style'],
            ['`#id`', '✅ Bien, si l\'id est stable'],
            ["`cy.contains('Valider')`", "👍 Bien si le texte fait partie de ce que tu testes"],
            ['`.btn.btn-large`', '⚠️ Fragile : change avec le design'],
            ['`button`, `div > div:nth-child(3)`', '❌ Trop générique, casse au moindre changement'],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: "Cypress ne gère pas XPath nativement (l'ancien plugin officiel est abandonné). Pour chercher par rôle ou libellé, comme dans Playwright, ajoute **Cypress Testing Library** (`cy.findByRole('button', { name: 'Login' })`).",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'attentes',
      title: 'Attentes / synchronisation',
      blocks: [
        {
          type: 'p',
          text: "Cypress ré-essaie automatiquement : une **requête** (`cy.get`, `.find`, `cy.contains`…) suivie d'une **assertion** (`.should()`) est rejouée jusqu'à ce que l'assertion passe, ou jusqu'au timeout (4 s par défaut). Les actions (`.click()`, `.type()`) attendent aussi que l'élément soit utilisable.",
        },
        {
          type: 'code',
          lang: 'javascript',
          title: 'cypress/e2e/chargement.cy.js',
          code: `
it('attend un chargement dynamique', () => {
  cy.visit('https://the-internet.herokuapp.com/dynamic_loading/1');
  cy.contains('button', 'Start').click();

  cy.get('#finish h4', { timeout: 10000 })   // le chargement dure ~5 s : on laisse 10 s
    .should('be.visible')                     // 1. attend que ce soit visible…
    .and('have.text', 'Hello World!');        // 2. …puis vérifie le texte
});
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'have.text ne vérifie pas la visibilité',
          text: "Sur cette page, le texte est déjà dans le DOM (caché) dès le départ. Sans `be.visible`, l'assertion passerait **avant** la fin du chargement.",
        },
        { type: 'h', text: 'Les outils de synchronisation' },
        {
          type: 'list',
          items: [
            "`{ timeout: 10000 }` sur une commande : allonge le délai pour **cette** commande seulement.",
            '`defaultCommandTimeout` dans la config : change le délai de **toutes** les commandes.',
            "`cy.intercept(...).as('req')` + `cy.wait('@req')` : attend une **requête réseau** précise.",
            "`.should(callback)` : une assertion sur mesure, ré-essayée tant qu'elle lève une erreur.",
          ],
        },
        {
          type: 'code',
          lang: 'javascript',
          code: `
cy.get('.inventory_item_price').should(($prix) => {     // ré-essayé jusqu'à ce que tout passe
  const valeurs = [...$prix].map((el) => parseFloat(el.innerText.replace('$', '')));
  expect(valeurs).to.have.length(6);
  expect(Math.min(...valeurs)).to.be.greaterThan(0);
});
`,
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "`cy.wait(3000)` (avec un nombre) est une pause aveugle, explicitement déconseillée par la doc. `cy.wait('@alias')` (avec un alias) attend un événement réel : celui-là, utilise-le sans modération.",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'pieges',
      title: 'Les pièges classiques',
      blocks: [
        {
          type: 'callout',
          variant: 'warning',
          title: 'const x = cy.get(...)',
          text: 'Une commande Cypress ne renvoie pas sa valeur. Utilise `.then()`, `.should()` ou un alias.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'async / await avec cy',
          text: "Les commandes Cypress ne sont **pas** des Promises : `await cy.get(...)` ne fonctionne pas de façon fiable et la documentation le déconseille formellement.",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'cy.wait(5000)',
          text: 'Lent et fragile. Attends une assertion (`.should`) ou une requête (`cy.wait(\'@alias\')`).',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'this dans une fonction fléchée',
          text: '`this.monAlias` est `undefined` dans `() => {}`. Utilise `function () {}`, ou plus simplement `cy.get(\'@monAlias\')`.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Les tests conditionnels',
          text: "« Si la popup est là, je la ferme » : Cypress déconseille ce genre de test, car l'élément peut apparaître juste **après** ta vérification. Rends l'état de départ déterministe (cookies, données de test, interception).",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Des tests qui dépendent du précédent',
          text: "Depuis Cypress 12, l'**isolation des tests** est activée : la page, les cookies et le localStorage sont nettoyés entre chaque test. Chaque test doit se reconnecter (`cy.session()` permet de mettre la connexion en cache).",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Plusieurs onglets',
          text: "Un lien `target=\"_blank\"` ouvre un onglet que Cypress ne peut pas suivre. Teste plutôt l'attribut `href`, ou retire `target` avant de cliquer.",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'bilan',
      title: 'Points forts / points faibles',
      navTitle: 'Points forts / faibles',
      blocks: [
        {
          type: 'proscons',
          pros: [
            "Expérience de développement excellente : **runner interactif**, time travel, rechargement automatique.",
            'Ré-essais automatiques : peu d\'attentes à écrire.',
            'Installation en une commande, tout est inclus (runner, assertions Chai, captures, vidéos).',
            "Interception réseau (`cy.intercept`) très simple pour simuler une API.",
            'Tests de **composants** (React, Vue, Angular…) en plus des tests E2E.',
          ],
          cons: [
            'JavaScript / TypeScript uniquement.',
            'Modèle asynchrone déroutant : on ne peut pas faire `const x = cy.get(...)`.',
            'Un seul onglet ; le multi-domaines demande `cy.origin()`.',
            'WebKit (Safari) seulement en expérimental.',
            'Parallélisme et tableau de bord avancés via **Cypress Cloud**, payant au-delà de l\'offre gratuite.',
          ],
        },
      ],
    },
  ],
};

export default cypress;
