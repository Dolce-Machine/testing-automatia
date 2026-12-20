import styles from './Logo.module.css';

/** Logo textuel « Testing Automatia ». */
export default function Logo({ onClick }) {
  return (
    <a
      href="#accueil"
      className={styles.logo}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick('accueil');
        }
      }}
      aria-label="Testing Automatia, retour à l'accueil"
    >
      <span className={styles.badge} aria-hidden="true">
        ✓
      </span>
      <span className={styles.text}>
        <span className={styles.top}>Testing</span>
        <span className={styles.bottom}>Automatia</span>
      </span>
    </a>
  );
}
