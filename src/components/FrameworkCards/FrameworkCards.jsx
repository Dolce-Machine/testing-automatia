import { frameworks } from '../../content/index.js';
import { useApp } from '../../context/AppContext.js';
import styles from './FrameworkCards.module.css';

/** Cartes cliquables vers chaque chapitre framework (générées depuis le registre). */
export default function FrameworkCards() {
  const { navigate } = useApp();
  return (
    <ul className={styles.grid}>
      {frameworks.map((f) => (
        <li key={f.id} style={{ '--accent': f.accent }}>
          <a
            href={`#${f.id}`}
            className={styles.card}
            onClick={(e) => {
              e.preventDefault();
              navigate(f.id);
            }}
          >
            <span className={styles.emoji} aria-hidden="true">
              {f.emoji}
            </span>
            <span className={styles.name}>{f.title}</span>
            <span className={styles.tagline}>{f.tagline}</span>
            <span className={styles.meta}>{f.cardMeta}</span>
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
