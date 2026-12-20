/* Guide de décision : arbre de questions (nodes) menant à des recommandations (results).
 * `framework` doit correspondre à l'`id` d'un fichier framework. */

const choose = {
  id: 'choisir',
  title: 'Quel framework choisir ?',
  navTitle: 'Quel framework choisir ?',
  emoji: '🧭',
  accent: '#0ea5e9',
  kicker: 'Le guide',
  tagline: "Réponds à quelques questions, on te dit par où commencer.",

  sections: [
    {
      id: 'guide',
      title: 'Le guide de décision',
      blocks: [
        {
          type: 'p',
          text: "Il n'y a pas de « meilleur » framework dans l'absolu, seulement **le plus adapté à ton équipe et à ton projet**. Trois ou quatre questions suffisent pour y voir clair.",
        },
        {
          type: 'decision',
          tree: {
            start: 'qui',
            nodes: {
              qui: {
                question: 'Qui va écrire et maintenir les tests au quotidien ?',
                options: [
                  { label: '🧑‍🔬 Des testeurs peu à l\'aise avec le code', next: 'perimetre' },
                  { label: '👩‍💻 Des développeurs', next: 'langage' },
                  { label: '🤝 Une équipe mixte (QA + devs)', next: 'mixte' },
                ],
              },
              perimetre: {
                question: 'Tes tests touchent-ils autre chose que le navigateur ?',
                help: 'Par exemple : appels d\'API, base de données, fichiers, serveurs en SSH, application mobile.',
                options: [
                  { label: 'Oui, plusieurs technologies', result: 'robot' },
                  { label: 'Non, uniquement du web', result: 'robot-web' },
                ],
              },
              mixte: {
                question: 'Le métier (PO, analystes) doit-il pouvoir lire les tests ?',
                options: [
                  { label: 'Oui, c\'est important', result: 'robot' },
                  { label: 'Non, ça reste entre nous', next: 'langage' },
                ],
              },
              langage: {
                question: 'Quel langage parle ton équipe ?',
                options: [
                  { label: 'JavaScript / TypeScript', next: 'js' },
                  { label: 'Java, C#, Python ou Ruby', next: 'existant' },
                ],
              },
              js: {
                question: 'De quoi as-tu le plus besoin ?',
                options: [
                  { label: 'Safari/WebKit, multi-onglets ou parallélisme gratuit', result: 'playwright' },
                  { label: 'Une expérience interactive et des tests de composants front', result: 'cypress' },
                  { label: 'Je ne sais pas encore', result: 'playwright-defaut' },
                ],
              },
              existant: {
                question: 'Y a-t-il déjà un écosystème Selenium chez toi ?',
                help: 'Une Selenium Grid, des tests existants, du mobile avec Appium, des navigateurs anciens à couvrir…',
                options: [
                  { label: 'Oui', result: 'selenium' },
                  { label: 'Non, on part de zéro', result: 'playwright-langage' },
                ],
              },
            },
            results: {
              robot: {
                framework: 'robot-framework',
                title: 'Robot Framework',
                text: "Ses tests à mots-clés se lisent comme des phrases, et ses bibliothèques couvrent le web, les API, les bases de données et bien plus. Les devs peuvent écrire des mots-clés en Python pour l'équipe QA.",
              },
              'robot-web': {
                framework: 'robot-framework',
                title: 'Robot Framework (avec Browser Library)',
                text: "Pour démarrer sans être développeur, Robot Framework est le plus accessible. Pour du web pur, regarde la **Browser Library** : la syntaxe Robot et les attentes automatiques de Playwright.",
              },
              playwright: {
                framework: 'playwright',
                title: 'Playwright',
                text: 'Trois moteurs de navigateur, multi-onglets, parallélisme natif et gratuit, Trace Viewer : il coche toutes tes cases.',
              },
              'playwright-defaut': {
                framework: 'playwright',
                title: 'Playwright',
                text: "Dans le doute, c'est le choix le plus sûr pour un nouveau projet JS/TS : polyvalent, rapide, très bien documenté. Fais quand même un essai de Cypress : certaines équipes front l'adorent.",
              },
              cypress: {
                framework: 'cypress',
                title: 'Cypress',
                text: "Son runner interactif et son time travel sont imbattables pour écrire et débugger des tests d'application front. Garde en tête ses limites : un seul onglet et WebKit expérimental.",
              },
              selenium: {
                framework: 'selenium',
                title: 'Selenium',
                text: "Capitalise sur l'existant : Grid, compétences, tests déjà écrits. Selenium 4 avec Selenium Manager et des attentes explicites bien faites reste une valeur sûre.",
              },
              'playwright-langage': {
                framework: 'playwright',
                title: 'Playwright (ou Selenium)',
                text: "Playwright existe aussi en **Python, Java et C#** avec ses attentes automatiques : un excellent choix pour partir de zéro. Selenium reste pertinent si tu as besoin d'un navigateur que Playwright ne couvre pas.",
              },
            },
          },
        },
      ],
    },
    {
      id: 'profils',
      title: 'Les profils types',
      blocks: [
        {
          type: 'profiles',
          items: [
            {
              emoji: '🏦',
              title: 'La grande banque Java',
              text: "200 tests Selenium, une Grid maison, des navigateurs imposés par la DSI. On garde **Selenium** et on investit dans de bonnes attentes.",
              framework: 'selenium',
            },
            {
              emoji: '🧪',
              title: "L'équipe QA métier",
              text: "Des testeurs fonctionnels, des tests web, API et base de données, des rapports lus par le métier : **Robot Framework**.",
              framework: 'robot-framework',
            },
            {
              emoji: '🚀',
              title: 'La startup full-stack TS',
              text: "Une appli Next.js, une CI GitHub Actions, des utilisateurs sur iPhone : **Playwright**, pour WebKit et le parallélisme gratuit.",
              framework: 'playwright',
            },
            {
              emoji: '🎨',
              title: "L'équipe front React",
              text: 'Les devs écrivent eux-mêmes les tests, veulent tester leurs composants et débugger visuellement : **Cypress**.',
              framework: 'cypress',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "**Le meilleur framework, c'est celui que ton équipe maintiendra.** Une suite de 50 tests fiables dans l'outil « moins à la mode » vaut mieux que 500 tests flaky dans l'outil parfait. Fais un petit essai (une demi-journée, le même scénario) avec deux candidats avant de trancher.",
        },
      ],
    },
  ],
};

export default choose;
