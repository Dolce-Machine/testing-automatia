import { useEffect, useRef, useState } from 'react';
import Logo from '../Logo/Logo.jsx';
import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx';
import styles from './Sidebar.module.css';

/**
 * Sommaire fixe à gauche (menu coulissant sur mobile).
 * - Le chapitre actif est déplié automatiquement ; les autres se déplient avec le chevron.
 * - Le lien actif (scroll spy) est mis en surbrillance et reste visible dans la sidebar.
 */
export default function Sidebar({ nav, activeId, open, onNavigate, theme, onToggleTheme }) {
  const navRef = useRef(null);
  const [expanded, setExpanded] = useState(() => new Set());

  const activeChapter = nav.find(
    (c) => c.id === activeId || c.children.some((s) => s.id === activeId),
  )?.id;

  // Garde le lien actif visible dans la sidebar (sans toucher au scroll de la page)
  useEffect(() => {
    const container = navRef.current;
    const link = container?.querySelector('[aria-current="location"]');
    if (!container || !link) return;
    const c = container.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    if (l.top < c.top + 8 || l.bottom > c.bottom - 8) {
      container.scrollTop += l.top - c.top - c.height / 3;
    }
  }, [activeId]);

  const toggle = (id) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const go = (e, id) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <aside
      id="sommaire"
      className={`${styles.sidebar} ${open ? styles.open : ''}`}
      aria-label="Sommaire"
    >
      <div className={styles.top}>
        <Logo onClick={onNavigate} />
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>

      <nav ref={navRef} className={styles.nav}>
        <ul className={styles.chapters}>
          {nav.map((chapter) => {
            const isCurrentChapter = chapter.id === activeChapter;
            const isOpen = isCurrentChapter || expanded.has(chapter.id);
            const listId = `sommaire-${chapter.id}`;
            return (
              <li
                key={chapter.id}
                className={`${styles.chapter} ${isCurrentChapter ? styles.currentChapter : ''}`}
                style={{ '--accent': chapter.accent }}
              >
                <div className={styles.chapterRow}>
                  <a
                    href={`#${chapter.id}`}
                    className={styles.chapterLink}
                    aria-current={activeId === chapter.id ? 'location' : undefined}
                    onClick={(e) => go(e, chapter.id)}
                  >
                    <span className={styles.emoji} aria-hidden="true">
                      {chapter.emoji}
                    </span>
                    {chapter.title}
                  </a>
                  {chapter.children.length > 0 && !isCurrentChapter && (
                    <button
                      type="button"
                      className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                      aria-expanded={isOpen}
                      aria-controls={listId}
                      aria-label={`${isOpen ? 'Replier' : 'Déplier'} ${chapter.title}`}
                      onClick={() => toggle(chapter.id)}
                    >
                      ›
                    </button>
                  )}
                </div>

                {isOpen && (
                  <ul id={listId} className={styles.sections}>
                    {chapter.children.map((s) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className={styles.sectionLink}
                          aria-current={activeId === s.id ? 'location' : undefined}
                          onClick={(e) => go(e, s.id)}
                        >
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
