/* Comparatif : le tableau est construit automatiquement à partir du champ `comparison`
 * de chaque fichier framework. Ajouter un critère = ajouter une ligne ici + la clé dans chaque framework. */

const comparison = {
  id: 'comparatif',
  title: 'Comparatif',
  emoji: '📊',
  accent: '#f59e0b',
  kicker: 'Le match',
  tagline: 'Les 4 frameworks côte à côte, critère par critère.',

  sections: [
    {
      id: 'tableau',
      title: 'Le tableau récapitulatif',
      navTitle: 'Tableau récapitulatif',
      blocks: [
        {
          type: 'p',
          text: 'Sur mobile, fais défiler le tableau horizontalement. Légende : 🟢 point fort · 🟡 dans la moyenne · 🟠 demande un effort · ✅ inclus · ⚠️ limité · ❌ absent.',
        },
        {
          type: 'comparison',
          criteria: [
            { key: 'langages', label: 'Langages' },
            { key: 'navigateurs', label: 'Navigateurs' },
            { key: 'vitesse', label: "Vitesse d'exécution" },
            { key: 'apprentissage', label: "Courbe d'apprentissage" },
            { key: 'attentes', label: 'Attentes automatiques' },
            { key: 'parallele', label: 'Exécution en parallèle' },
            { key: 'onglets', label: 'Onglets / domaines' },
            { key: 'api', label: "Tests d'API" },
            { key: 'outillage', label: 'Debug et outillage' },
            { key: 'licence', label: 'Licence / prix' },
            { key: 'ideal', label: "Cas d'usage idéal" },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Vitesse : une tendance, pas un benchmark',
          text: "La vitesse réelle dépend surtout de **tes tests** : nombre de pages, attentes, données préparées par API ou par l'interface. Une suite Selenium bien écrite battra une suite Playwright remplie de `waitForTimeout`.",
        },
      ],
    },
    {
      id: 'en-bref',
      title: 'En une phrase chacun',
      navTitle: 'En une phrase',
      blocks: [
        {
          type: 'list',
          items: [
            "🕹️ **Selenium** : le standard universel, tous langages et tous navigateurs, mais il faut tout assembler et synchroniser soi-même.",
            '🤖 **Robot Framework** : des tests lisibles par toute l\'équipe, qui vont bien au-delà du web.',
            '🎭 **Playwright** : moderne, rapide, fiable, avec les meilleurs outils de debug. Le choix par défaut d\'un nouveau projet en TypeScript.',
            "🌲 **Cypress** : l'expérience développeur la plus agréable pour tester une application front en JavaScript.",
          ],
        },
        {
          type: 'callout',
          variant: 'remember',
          text: "Les quatre ont un point commun : un mauvais sélecteur ou un `sleep` rend n'importe lequel instable. **La qualité des tests compte plus que l'outil.**",
        },
      ],
    },
  ],
};

export default comparison;
