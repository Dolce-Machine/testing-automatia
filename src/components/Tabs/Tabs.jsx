import { useId, useRef } from 'react';
import { useApp } from '../../context/AppContext.js';
import styles from './Tabs.module.css';

/**
 * Onglets (ex. Python / Java). Le choix est partagé par tous les blocs à onglets :
 * choisir « Java » une fois affiche Java partout où c'est possible.
 */
export default function Tabs({ tabs, render }) {
  const { tabPref, setTabPref } = useApp();
  const baseId = useId();
  const refs = useRef([]);
  const found = tabs.findIndex((t) => t.label === tabPref);
  const current = found === -1 ? 0 : found;

  const onKeyDown = (e) => {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (current + delta + tabs.length) % tabs.length;
    setTabPref(tabs[next].label);
    refs.current[next]?.focus();
  };

  return (
    <div className={styles.tabs}>
      <div role="tablist" className={styles.list} aria-label="Choix du langage">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            role="tab"
            id={`${baseId}-tab-${i}`}
            aria-selected={i === current}
            aria-controls={`${baseId}-panel-${i}`}
            tabIndex={i === current ? 0 : -1}
            className={styles.tab}
            onClick={() => setTabPref(tab.label)}
            onKeyDown={onKeyDown}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel-${current}`}
        aria-labelledby={`${baseId}-tab-${current}`}
        className={styles.panel}
      >
        {render(tabs[current].blocks)}
      </div>
    </div>
  );
}
