import { useApp } from '../../context/AppContext.js';
import { inline } from '../../utils/inline.jsx';
import styles from './Callout.module.css';

const VARIANTS = {
  tip: { icon: '💡', label: 'Astuce' },
  warning: { icon: '⚠️', label: 'Piège' },
  remember: { icon: '🧠', label: 'À retenir' },
};

/** Encadrés « 💡 Astuce », « ⚠️ Piège », « 🧠 À retenir ». */
export default function Callout({ variant = 'tip', title, children }) {
  const { navigate } = useApp();
  const v = VARIANTS[variant] ?? VARIANTS.tip;
  return (
    <aside className={`${styles.callout} ${styles[variant] ?? ''}`} role="note">
      <p className={styles.head}>
        <span aria-hidden="true">{v.icon}</span> <strong>{v.label}</strong>
        {title && <span className={styles.title}> · {inline(title, navigate)}</span>}
      </p>
      <div className={styles.body}>{children}</div>
    </aside>
  );
}
