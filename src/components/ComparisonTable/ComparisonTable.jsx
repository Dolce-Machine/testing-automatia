import { frameworks } from '../../content/index.js';
import DataTable from './DataTable.jsx';

/**
 * Tableau comparatif construit automatiquement à partir du champ `comparison`
 * de chaque fichier framework : ajouter un framework l'ajoute aussi ici.
 */
export default function ComparisonTable({ criteria }) {
  const head = [
    'Critère',
    ...frameworks.map((f) => ({ label: `${f.emoji} ${f.title}`, accent: f.accent })),
  ];
  const rows = criteria.map((c) => [
    `**${c.label}**`,
    ...frameworks.map((f) => f.comparison?.[c.key] ?? '–'),
  ]);
  return <DataTable head={head} rows={rows} caption="Comparatif des frameworks" wide />;
}
