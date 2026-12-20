import { useApp } from '../../context/AppContext.js';
import { inline } from '../../utils/inline.jsx';
import styles from './Pyramid.module.css';

/** Pyramide des tests : levels du sommet vers la base. */
export default function Pyramid({ levels = [] }) {
  const { navigate } = useApp();
  return (
    <ol className={styles.pyramid} aria-label="Pyramide des tests, du sommet à la base">
      {levels.map((lvl, i) => (
        <li
          key={lvl.label}
          className={styles.level}
          style={{
            '--w': `${40 + (i * 60) / Math.max(1, levels.length - 1)}%`,
            '--c': lvl.color,
          }}
        >
          <span className={styles.bar}>
            <strong>{lvl.label}</strong>
            <span className={styles.qty}>{lvl.qty}</span>
          </span>
          <span className={styles.desc}>{inline(lvl.desc, navigate)}</span>
        </li>
      ))}
    </ol>
  );
}
