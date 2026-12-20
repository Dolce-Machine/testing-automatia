/* Chapitre Playwright : Playwright Test (@playwright/test) en TypeScript
 * ⚠️ Dans les template literals : \` pour un backtick, \${ pour un ${ littéral, \\ pour un backslash.
 */

const playwright = {
  id: 'playwright',
  title: 'Playwright',
  emoji: '🎭',
  accent: '#E2574C',
  kicker: 'Framework n°3',
  tagline: 'Le petit nouveau surdoué qui attend à ta place.',
  cardMeta: 'TypeScript · JavaScript · Python · Java · C#',
  intro:
    "Créé par Microsoft en 2020 (par une partie de l'équipe qui avait conçu Puppeteer chez Google), Playwright est arrivé avec une promesse : des tests rapides, fiables, sur tous les moteurs de navigateur.",

  comparison: {
    langages: 'TypeScript / JavaScript (Playwright Test), Python, Java, C#',
    navigateurs: 'Chromium (Chrome, Edge), Firefox, WebKit (moteur de Safari)',
    vitesse: '🟢 Rapide (parallélisme natif, contextes légers)',
    apprentissage: '🟡 Moyenne : il faut comprendre `async` / `await`',
    attentes: '✅ Oui : actions et assertions ré-essaient automatiquement',
    parallele: '✅ Natif et gratuit (workers, sharding)',
    onglets: '✅ Onglets, fenêtres, iframes, multi-domaines',
    api: '✅ Fixture `request` intégrée',
    outillage: 'Trace Viewer, UI mode, codegen (enregistreur), rapport HTML, extension VS Code',
    licence: 'Apache 2.0, gratuit',
    ideal: 'Nouveaux projets web, équipes à l\'aise en TypeScript/JS, besoin de WebKit, de multi-onglets ou de parallélisme gratuit',
  },

  sections: [
    /* ------------------------------------------------------------------ */
    {
      id: 'cest-quoi',
      title: "C'est quoi ?",
      blocks: [
        {
          type: 'p',
          text: "Playwright est un framework de test **complet** : il pilote le navigateur **et** fournit le runner, les assertions, les rapports et les outils de debug. C'est un **majordome patient** : avant chaque clic, il vérifie lui-même que le bouton est visible, stable et cliquable. Ses tests tournent en parallèle sur Chromium, Firefox et WebKit.",
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "Playwright existe en Python, Java et C#, mais le **runner complet** (fixtures, projets, rapport HTML, UI mode) s'appelle **Playwright Test** et il est en TypeScript/JavaScript. C'est lui qu'on utilise ici.",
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
          text: 'Prérequis : **Node.js** en version LTS récente (20 ou plus). Vérifie avec `node --version`. Ensuite, dans un dossier vide :',
        },
        {
          type: 'code',
          lang: 'bash',
          code: `
npm init playwright@latest
`,
        },
        {
          type: 'p',
          text: "L'assistant pose quelques questions. Choisis **TypeScript**, garde le dossier `tests`, et réponds **oui** à l'installation des navigateurs. Il crée `playwright.config.ts`, un test d'exemple et installe Chromium, Firefox et WebKit.",
        },
        {
          type: 'code',
          lang: 'bash',
          title: 'Les commandes du quotidien',
          code: `
npx playwright test                      # lance tous les tests (sans fenêtre, en parallèle)
npx playwright test --project=chromium   # un seul navigateur
npx playwright test --headed             # en voyant le navigateur
npx playwright test --ui                 # UI mode : l'interface interactive (top pour débuter !)
npx playwright show-report               # ouvre le rapport HTML du dernier lancement
npx playwright codegen https://www.saucedemo.com   # enregistre tes clics et génère le code
npx playwright install                   # (ré)installe les navigateurs
npx playwright install --with-deps       # idem + dépendances système (Linux / CI)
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
          lang: 'typescript',
          title: 'tests/login.spec.ts',
          code: `
import { test, expect } from '@playwright/test';   // le runner et les assertions

test('connexion réussie', async ({ page }) => {    // "page" est une fixture : un onglet neuf, fourni par Playwright
  await page.goto('https://www.saucedemo.com');     // va sur la page de connexion

  await page.getByPlaceholder('Username').fill('standard_user');  // trouve le champ par son placeholder et le remplit
  await page.getByPlaceholder('Password').fill('secret_sauce');   // idem pour le mot de passe
  await page.getByRole('button', { name: 'Login' }).click();      // trouve LE bouton "Login" (par son rôle) et clique

  await expect(page).toHaveURL(/inventory\\.html/);                          // ré-essaie jusqu'à ce que l'URL corresponde
  await expect(page.locator('[data-test="title"]')).toHaveText('Products'); // ré-essaie jusqu'à ce que le texte soit bon
});                                                 // fin du test : Playwright ferme l'onglet tout seul
`,
        },
        { type: 'code', lang: 'bash', code: 'npx playwright test tests/login.spec.ts' },
        {
          type: 'callout',
          variant: 'tip',
          text: "Pas une seule attente explicite, et pourtant le test est fiable : `click()` attend que le bouton soit cliquable, et `expect(...)` **ré-essaie** pendant 5 secondes par défaut. Pas de `quit()` non plus : la fixture `page` est nettoyée automatiquement.",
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
          text: "Playwright, c'est du TypeScript : les variables sont celles du langage (`const`, `let`). Mais le framework ajoute trois mécanismes à connaître : les **fixtures**, la **configuration** (`playwright.config.ts`, `test.use()`) et les **variables d'environnement**.",
        },

        /* 1. const / let / await */
        { type: 'h', text: '1. const, let et await' },
        {
          type: 'p',
          text: "Utilise `const` par défaut, `let` seulement si la valeur change. Toutes les méthodes qui parlent au navigateur renvoient une **Promise** : il faut `await` pour obtenir la valeur.",
        },
        {
          type: 'code',
          lang: 'typescript',
          code: `
test('lire des valeurs', async ({ page }) => {
  const utilisateur = 'standard_user';      // ne changera pas → const
  let tentatives = 0;                        // va changer → let

  await page.goto('https://www.saucedemo.com');
  const titre = await page.title();          // string : "Swag Labs"
  tentatives++;

  console.log(\`\${utilisateur} : "\${titre}" (\${tentatives} tentative)\`);
});
`,
        },
        {
          type: 'code',
          lang: 'typescript',
          title: '❌ Le await oublié',
          code: `
const texte = page.locator('[data-test="title"]').textContent();  // ❌ texte est une Promise<string | null>
expect(texte).toBe('Products');                                    // ❌ échoue : on compare une Promise à un texte
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: "L'erreur du débutant",
          text: "Oublier `await`. Le test continue **sans attendre** la fin de l'action : il échoue au hasard, ou se termine avant le clic. Active la règle ESLint `@typescript-eslint/no-floating-promises` : elle détecte les `await` oubliés.",
        },

        /* 2. Locators paresseux */
        { type: 'h', text: '2. Les locators : on peut (et on doit) les stocker' },
        {
          type: 'p',
          text: "Contrairement à un `WebElement` Selenium, un **locator** Playwright ne cherche rien quand on le crée : c'est une **recette** pour trouver l'élément. La recherche est refaite **à chaque utilisation**. On peut donc le mettre dans une variable sans risque d'élément périmé.",
        },
        {
          type: 'code',
          lang: 'typescript',
          code: `
test('stocker des locators', async ({ page }) => {
  const champUser = page.getByPlaceholder('Username');           // pas d'await : rien n'est cherché ici
  const boutonLogin = page.getByRole('button', { name: 'Login' });

  await page.goto('https://www.saucedemo.com');                   // la page n'existait même pas avant !
  await champUser.fill('standard_user');                          // la recherche se fait MAINTENANT
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await boutonLogin.click();
});
`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'La bonne pratique',
          text: "Stocke des **locators**, pas des **valeurs**. Pour vérifier un texte, préfère `await expect(locator).toHaveText('Products')` (qui ré-essaie) à `expect(await locator.textContent()).toBe('Products')` (lu une seule fois, trop tôt peut-être).",
        },

        /* 3. playwright.config */
        { type: 'h', text: '3. playwright.config.ts : les réglages partagés' },
        {
          type: 'p',
          text: "Le fichier de configuration centralise les valeurs communes à tous les tests. La clé `use` fixe les **options** passées à chaque test : URL de base, navigateur, taille d'écran, attribut de test…",
        },
        {
          type: 'code',
          lang: 'typescript',
          title: 'playwright.config.ts',
          code: `
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,                       // tous les tests en parallèle
  forbidOnly: !!process.env.CI,              // interdit un test.only oublié en CI
  retries: process.env.CI ? 2 : 0,           // 2 ré-essais en CI, 0 en local
  reporter: 'html',
  expect: { timeout: 5_000 },                // délai des assertions (5 s = la valeur par défaut)

  use: {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',  // page.goto('/') ira ici
    testIdAttribute: 'data-test',            // getByTestId() lira data-test (au lieu de data-testid)
    trace: 'on-first-retry',                 // enregistre une trace quand un test est rejoué
  },

  projects: [                                // un "projet" = une configuration de lancement
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
`,
        },
        {
          type: 'code',
          lang: 'typescript',
          title: 'Le test devient plus court',
          code: `
test('connexion avec baseURL et testIdAttribute', async ({ page }) => {
  await page.goto('/');                                    // = https://www.saucedemo.com/
  await page.getByTestId('username').fill('standard_user'); // = [data-test="username"]
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await expect(page.getByTestId('title')).toHaveText('Products');
});
`,
        },

        /* 4. Env */
        { type: 'h', text: "4. Les variables d'environnement" },
        {
          type: 'p',
          text: "Node expose les variables d'environnement dans `process.env`. Pour les charger depuis un fichier `.env`, installe `dotenv` (`npm install --save-dev dotenv`) et charge-le en haut de la config :",
        },
        {
          type: 'code',
          lang: 'typescript',
          title: 'playwright.config.ts (début du fichier)',
          code: `
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });   // remplit process.env depuis .env
`,
        },
        {
          type: 'code',
          lang: 'properties',
          title: '.env (dans .gitignore !)',
          code: `
BASE_URL=https://www.saucedemo.com
SAUCE_PASSWORD=secret_sauce
`,
        },
        {
          type: 'code',
          lang: 'typescript',
          code: `
const motDePasse = process.env.SAUCE_PASSWORD;   // type : string | undefined
if (!motDePasse) throw new Error('SAUCE_PASSWORD manquante (fichier .env ou variable système)');
await page.getByTestId('password').fill(motDePasse);
`,
        },
        {
          type: 'code',
          lang: 'bash',
          title: 'Surcharger au lancement',
          code: `
# macOS / Linux
BASE_URL=https://www.saucedemo.com npx playwright test

# Windows (PowerShell)
$env:BASE_URL="https://www.saucedemo.com"; npx playwright test
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: "L'erreur du débutant",
          text: "Écrire `process.env.SAUCE_PASSWORD!` (avec `!`) pour faire taire TypeScript. Si la variable manque, le test tape `undefined` et échoue avec un message obscur. Vérifie la valeur et lève une erreur claire.",
        },

        /* 5. Fixtures intégrées + test.use */
        { type: 'h', text: '5. Les fixtures intégrées et test.use()' },
        {
          type: 'p',
          text: "Une **fixture** est une variable **préparée par Playwright** et injectée dans ton test par déstructuration : `async ({ page, browserName }) => …`. Chaque test reçoit ses propres exemplaires, tout neufs.",
        },
        {
          type: 'table',
          head: ['Fixture', 'Ce que tu reçois'],
          rows: [
            ['`page`', 'Un onglet neuf, isolé des autres tests'],
            ['`context`', 'Le contexte de navigation (cookies, stockage) de cette page'],
            ['`browser`', "L'instance du navigateur (partagée par le worker)"],
            ['`browserName`', "`'chromium'`, `'firefox'` ou `'webkit'`"],
            ['`request`', 'Un client HTTP pour tester une API'],
          ],
        },
        {
          type: 'code',
          lang: 'typescript',
          code: `
test('ignorer un navigateur', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Fonctionnalité pas encore supportée sur Safari');
  await page.goto('/');
});
`,
        },
        {
          type: 'p',
          text: '`test.use()` **surcharge** les options de la config pour un fichier ou un groupe `describe` :',
        },
        {
          type: 'code',
          lang: 'typescript',
          code: `
test.use({ viewport: { width: 375, height: 667 } });      // tout ce fichier : écran de mobile

test.describe('en français', () => {
  test.use({ locale: 'fr-FR', timezoneId: 'Europe/Paris' });  // seulement ce groupe

  test('affiche la date', async ({ page }) => {
    await page.goto('/');
  });
});
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          text: "`test.use()` s'appelle **au niveau du fichier ou d'un `describe`**, jamais **dans** un test : à cet endroit, les fixtures sont déjà créées.",
        },

        /* 6. Fixtures perso */
        { type: 'h', text: '6. Créer ses propres fixtures' },
        {
          type: 'p',
          text: "`test.extend()` crée un `test` enrichi de tes fixtures. Ici : une **option** `utilisateur` (réglable par projet ou par `test.use`) et une fixture `pageConnectee` qui fournit une page déjà connectée.",
        },
        {
          type: 'code',
          lang: 'typescript',
          title: 'tests/fixtures.ts',
          code: `
import { test as base, expect, type Page } from '@playwright/test';

export type MesOptions = { utilisateur: string };
type MesFixtures = { pageConnectee: Page };

export const test = base.extend<MesOptions & MesFixtures>({
  // Une option : [valeur par défaut, { option: true }]
  utilisateur: ['standard_user', { option: true }],

  // Une fixture : prépare, donne la main au test avec use(), puis nettoie
  pageConnectee: async ({ page, utilisateur }, use) => {
    await page.goto('/');
    await page.getByTestId('username').fill(utilisateur);
    await page.getByTestId('password').fill(process.env.SAUCE_PASSWORD ?? 'secret_sauce');
    await page.getByTestId('login-button').click();
    await expect(page).toHaveURL(/inventory\\.html/);

    await use(page);   // ⏸️ le test s'exécute ici

    // ▶️ après use() : nettoyage éventuel (rien ici, la page est fermée par Playwright)
  },
});

export { expect };
`,
        },
        {
          type: 'code',
          lang: 'typescript',
          title: 'tests/panier.spec.ts',
          code: `
import { test, expect } from './fixtures';   // ⚠️ notre test enrichi, pas celui de @playwright/test

test('le panier est vide au départ', async ({ pageConnectee }) => {
  await expect(pageConnectee.locator('.shopping_cart_badge')).toHaveCount(0);
});

test.describe('avec un autre utilisateur', () => {
  test.use({ utilisateur: 'problem_user' });   // surcharge l'option pour ce groupe

  test('la page produits s\\'affiche', async ({ pageConnectee }) => {
    await expect(pageConnectee.getByTestId('title')).toHaveText('Products');
  });
});
`,
        },
        {
          type: 'p',
          text: "L'option se règle aussi par projet, dans la config : le même test tourne alors avec plusieurs utilisateurs.",
        },
        {
          type: 'code',
          lang: 'typescript',
          title: 'playwright.config.ts (extrait)',
          code: `
import { defineConfig } from '@playwright/test';
import type { MesOptions } from './tests/fixtures';

export default defineConfig<MesOptions>({
  use: { baseURL: 'https://www.saucedemo.com', testIdAttribute: 'data-test' },
  projects: [
    { name: 'standard', use: { utilisateur: 'standard_user' } },
    { name: 'lent', use: { utilisateur: 'performance_glitch_user' } },
  ],
});
`,
        },

        /* 7. Paramétrage */
        { type: 'h', text: '7. Paramétrer un test (data-driven)' },
        {
          type: 'p',
          text: "Pas de décorateur spécial : on **boucle** sur un tableau de données et on déclare un test par élément.",
        },
        {
          type: 'code',
          lang: 'typescript',
          title: 'tests/login-refuse.spec.ts',
          code: `
import { test, expect } from '@playwright/test';

const cas = [
  { utilisateur: 'locked_out_user', message: 'Epic sadface: Sorry, this user has been locked out.' },
  { utilisateur: 'inconnu', message: 'Epic sadface: Username and password do not match any user in this service' },
];

for (const { utilisateur, message } of cas) {
  test(\`connexion refusée pour \${utilisateur}\`, async ({ page }) => {   // nom UNIQUE par test
    await page.goto('/');
    await page.getByTestId('username').fill(utilisateur);
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('error')).toHaveText(message);
  });
}
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Deux tests, un même nom',
          text: "`test('connexion refusée', …)` dans la boucle donne plusieurs tests au **même titre** : Playwright refuse de lancer le fichier (erreur « duplicate test title »). Mets la donnée dans le titre.",
        },

        /* 8. État partagé */
        { type: 'h', text: '8. Le piège des variables partagées entre tests' },
        {
          type: 'code',
          lang: 'typescript',
          title: '❌ Un état partagé',
          code: `
let produitAjoute = '';   // ❌ variable de module, modifiée par un test, lue par un autre

test('ajoute un produit', async ({ page }) => {
  produitAjoute = 'Sauce Labs Backpack';
});

test('vérifie le panier', async ({ page }) => {
  console.log(produitAjoute);   // ❌ '' si ce test tourne seul ou dans un autre worker
});
`,
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "Les tests tournent dans des **workers** (des processus séparés), en parallèle et dans un ordre qui n'est pas garanti. Une variable de module n'est **pas** partagée entre workers. Chaque test prépare son état, ou on passe par une fixture.",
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
          text: "Playwright recommande de chercher les éléments **comme un utilisateur les voit** : par leur rôle, leur libellé, leur texte. Par ordre de préférence :",
        },
        {
          type: 'table',
          head: ['Méthode', 'Trouve un élément…', 'Exemple'],
          rows: [
            ['`getByRole()`', 'par rôle d\'accessibilité et nom', "`getByRole('button', { name: 'Login' })`"],
            ['`getByLabel()`', 'de formulaire par son `<label>`', "`getByLabel('Adresse e-mail')`"],
            ['`getByPlaceholder()`', 'par son placeholder', "`getByPlaceholder('Username')`"],
            ['`getByText()`', 'par son texte', "`getByText('Sauce Labs Backpack')`"],
            ['`getByAltText()`', '(image) par son texte alternatif', "`getByAltText('Sauce Labs Backpack')`"],
            ['`getByTitle()`', 'par son attribut `title`', "`getByTitle('Fermer')`"],
            ['`getByTestId()`', 'par attribut de test', "`getByTestId('username')`"],
            ['`locator()`', 'par CSS ou XPath (en dernier recours)', "`locator('.inventory_item')`"],
          ],
        },
        {
          type: 'code',
          lang: 'typescript',
          code: `
// Filtrer et enchaîner : "le bouton Add to cart DE la carte Sauce Labs Backpack"
await page
  .locator('.inventory_item')
  .filter({ hasText: 'Sauce Labs Backpack' })
  .getByRole('button', { name: 'Add to cart' })
  .click();
await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

// Compter et choisir dans une liste
await expect(page.locator('.inventory_item')).toHaveCount(6);
const troisieme = page.locator('.inventory_item').nth(2);   // index à partir de 0

// XPath : préfixe "xpath=" (ou une valeur qui commence par //)
page.locator('xpath=//button[text()="Start"]');
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Le mode strict',
          text: "Si un locator correspond à **plusieurs** éléments au moment d'une action, Playwright refuse d'agir : `strict mode violation: getByRole('button', { name: 'Add to cart' }) resolved to 6 elements`. C'est une protection, pas un bug : affine le locator (`filter`, chaînage). Évite de tout « réparer » avec `.first()`.",
        },
        {
          type: 'callout',
          variant: 'tip',
          text: "`npx playwright codegen https://www.saucedemo.com` ouvre un navigateur : chaque clic génère la ligne de code avec le **meilleur locator** possible. Le bouton « Pick locator » du UI mode fait pareil.",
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
          text: "La grande force de Playwright : **l'auto-attente**. Avant une action, il vérifie que l'élément est attaché au DOM, visible, stable (pas en pleine animation), qu'il reçoit les clics et qu'il est activé. Il réessaie jusqu'au timeout.",
        },
        {
          type: 'p',
          text: "Les assertions « web-first » (`await expect(locator).toBeVisible()`, `toHaveText()`, `toHaveURL()`…) **ré-essaient** aussi, 5 secondes par défaut.",
        },
        {
          type: 'code',
          lang: 'typescript',
          title: 'tests/chargement.spec.ts',
          code: `
import { test, expect } from '@playwright/test';

test('chargement dynamique', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
  await page.getByRole('button', { name: 'Start' }).click();

  const message = page.locator('#finish h4');
  await expect(message).toBeVisible({ timeout: 10_000 });   // le chargement dure ~5 s : on laisse 10 s
  await expect(message).toHaveText('Hello World!');
});
`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'toHaveText ne vérifie pas la visibilité',
          text: "Sur cette page, « Hello World! » est déjà dans le DOM, **caché**, dès le départ. `toHaveText()` seul passerait immédiatement, avant la fin du chargement. D'où le `toBeVisible()` d'abord.",
        },
        { type: 'h', text: 'Attendre autre chose qu\'un élément' },
        {
          type: 'code',
          lang: 'typescript',
          code: `
await page.waitForURL('**/inventory.html');                    // une navigation
await page.locator('#loader').waitFor({ state: 'hidden' });    // la disparition d'un élément

// Une réponse réseau : on prépare l'attente AVANT l'action qui déclenche la requête
const reponsePromise = page.waitForResponse(
  (r) => r.url().includes('/api/produits') && r.status() === 200,
);
await page.getByRole('button', { name: 'Charger' }).click();
const reponse = await reponsePromise;

// Une condition sur mesure, ré-essayée jusqu'au timeout
await expect(async () => {
  const r = await page.request.get('/api/statut');
  expect(r.status()).toBe(200);
}).toPass({ timeout: 15_000 });
`,
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "`page.waitForTimeout(3000)` existe, mais la doc officielle le réserve au **debug**. En test, attends toujours **un événement précis** : un élément, une URL, une réponse.",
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
          title: 'Le await oublié',
          text: 'La cause n°1 des tests Playwright bizarres. Sans `await`, l\'action part en arrière-plan et le test continue. Active `@typescript-eslint/no-floating-promises`.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Les assertions qui ne ré-essaient pas',
          text: "`expect(await locator.isVisible()).toBe(true)` lit la valeur **une seule fois**. Écris `await expect(locator).toBeVisible()`, qui ré-essaie.",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'waitForTimeout et networkidle',
          text: "Les pauses fixes et `waitForLoadState('networkidle')` sont déconseillés par la documentation : lents et peu fiables. Attends un élément ou une réponse précise.",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: '.first() pour faire taire le mode strict',
          text: "Si ton locator trouve 6 éléments, `.first()` cache le problème : demain, l'ordre change et tu cliques sur le mauvais. Rends le locator unique.",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Un test.only oublié',
          text: "`test.only` fait ignorer tous les autres tests. Avec `forbidOnly: !!process.env.CI` dans la config, la CI échoue si tu l'oublies.",
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Des tests qui partagent un état',
          text: 'Parallélisme oblige, chaque test doit être autonome. Une fixture pour préparer, jamais une variable globale.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Importer le mauvais test',
          text: "Avec des fixtures personnalisées, importe `test` depuis **ton** fichier `fixtures.ts`. Sinon : `Test has unknown parameter \"pageConnectee\"`.",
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
            "**Auto-attente** et assertions qui ré-essaient : beaucoup moins de tests flaky.",
            'Chromium, Firefox **et WebKit** avec une seule API.',
            'Parallélisme natif et gratuit, rapide grâce aux contextes de navigation légers.',
            'Outils de debug exceptionnels : **Trace Viewer**, UI mode, codegen.',
            'Multi-onglets, multi-domaines, iframes, interception réseau, tests d\'API : tout est inclus.',
          ],
          cons: [
            'Il faut maîtriser `async` / `await` (et un peu TypeScript).',
            'Le runner complet (Playwright Test) est réservé à JS/TS ; en Python ou Java, on utilise pytest ou JUnit.',
            "WebKit n'est pas exactement Safari (c'est le même moteur, pas le même navigateur).",
            'Pas de support des vieux navigateurs (Internet Explorer, anciennes versions).',
            'Écosystème plus jeune que Selenium (mais qui grandit très vite).',
          ],
        },
      ],
    },
  ],
};

export default playwright;
