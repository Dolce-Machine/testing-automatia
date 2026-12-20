import { frameworks } from '../../content/index.js';
import { useApp } from '../../context/AppContext.js';
import { inline } from '../../utils/inline.jsx';
import styles from './DecisionGuide.module.css';

/** Profils types : « si tu es… alors… ». */
export default function Profiles({ items = [] }) {
  const { navigate } = useApp();
  return (
    <ul className={styles.profiles}>
      {items.map((item) => {
        const fw = frameworks.find((f) => f.id === item.framework);
        return (
          <li
            key={item.title}
            className={styles.profile}
            style={fw ? { '--accent': fw.accent } : undefined}
          >
            <p className={styles.profileTitle}>
              <span aria-hidden="true">{item.emoji}</span> {item.title}
            </p>
            <p className={styles.profileText}>{inline(item.text, navigate)}</p>
            {fw && (
              <p className={styles.badge}>
                {fw.emoji} {fw.title}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
