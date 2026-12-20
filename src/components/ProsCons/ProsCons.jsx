import { useApp } from '../../context/AppContext.js';
import { inline } from '../../utils/inline.jsx';
import styles from './ProsCons.module.css';

export default function ProsCons({ pros = [], cons = [] }) {
  const { navigate } = useApp();
  return (
    <div className={styles.grid}>
      <div className={`${styles.col} ${styles.pros}`}>
        <h4 className={styles.title}>
          <span aria-hidden="true">👍</span> Points forts
        </h4>
        <ul>
          {pros.map((p, i) => (
            <li key={i}>{inline(p, navigate)}</li>
          ))}
        </ul>
      </div>
      <div className={`${styles.col} ${styles.cons}`}>
        <h4 className={styles.title}>
          <span aria-hidden="true">👎</span> Points faibles
        </h4>
        <ul>
          {cons.map((c, i) => (
            <li key={i}>{inline(c, navigate)}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
