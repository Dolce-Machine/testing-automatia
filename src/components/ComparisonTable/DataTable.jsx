import { useApp } from '../../context/AppContext.js';
import { inline } from '../../utils/inline.jsx';
import styles from './Table.module.css';

/**
 * Tableau générique.
 * head : tableau de chaînes ou d'objets { label, accent }
 * rows : tableau de lignes ; la 1re cellule de chaque ligne sert d'en-tête de ligne.
 */
export default function DataTable({ head = [], rows = [], caption, wide = false }) {
  const { navigate } = useApp();
  return (
    <div className={styles.wrapper} tabIndex={0} role="region" aria-label={caption ?? 'Tableau'}>
      <table className={`${styles.table} ${wide ? styles.wide : ''}`}>
        {caption && <caption className={styles.caption}>{caption}</caption>}
        <thead>
          <tr>
            {head.map((h, i) => {
              const cell = typeof h === 'string' ? { label: h } : h;
              return (
                <th
                  key={i}
                  scope="col"
                  style={cell.accent ? { '--accent': cell.accent } : undefined}
                  className={cell.accent ? styles.accentHead : undefined}
                >
                  {inline(cell.label, navigate)}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row">
                    {inline(cell, navigate)}
                  </th>
                ) : (
                  <td key={c}>{inline(cell, navigate)}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
