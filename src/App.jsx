import { useCallback, useEffect, useMemo, useState } from 'react';
import { chapters, sectionId } from './content/index.js';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import MobileHeader from './components/MobileHeader/MobileHeader.jsx';
import Chapter from './components/Section/Chapter.jsx';
import BackToTop from './components/BackToTop/BackToTop.jsx';
import { useScrollSpy } from './hooks/useScrollSpy.js';
import { useTheme } from './hooks/useTheme.js';
import { AppContext } from './context/AppContext.js';
import { scrollToId } from './utils/scroll.js';
import styles from './App.module.css';

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [tabPref, setTabPref] = useState(null);

  // Sommaire construit à partir des fichiers de contenu
  const nav = useMemo(
    () =>
      chapters.map((c) => ({
        id: c.id,
        title: c.navTitle ?? c.title,
        emoji: c.emoji,
        accent: c.accent,
        children: c.sections.map((s) => ({ id: sectionId(c, s), title: s.navTitle ?? s.title })),
      })),
    [],
  );

  const ids = useMemo(() => nav.flatMap((c) => [c.id, ...c.children.map((s) => s.id)]), [nav]);
  const activeId = useScrollSpy(ids);

  const navigate = useCallback((id) => {
    setMenuOpen(false);
    // On laisse le menu mobile se fermer (et le scroll se débloquer) avant de défiler.
    requestAnimationFrame(() => scrollToId(id));
  }, []);

  // Ancre présente dans l'URL au chargement (#cypress-variables, etc.)
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (hash) scrollToId(hash, { smooth: false });
  }, []);

  // Menu mobile ouvert : Échap pour fermer + blocage du défilement de la page
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const ctx = useMemo(
    () => ({ theme, tabPref, setTabPref, navigate }),
    [theme, tabPref, navigate],
  );

  return (
    <AppContext.Provider value={ctx}>
      <a href="#contenu" className={styles.skip}>
        Aller au contenu
      </a>

      <MobileHeader
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <Sidebar
        nav={nav}
        activeId={activeId}
        open={menuOpen}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {menuOpen && (
        <div className={styles.overlay} onClick={() => setMenuOpen(false)} aria-hidden="true" />
      )}

      <main id="contenu" className={styles.main}>
        <div className={styles.content}>
          {chapters.map((chapter) => (
            <Chapter key={chapter.id} chapter={chapter} />
          ))}

          <footer className={styles.footer}>
            <p>
              <strong>Testing Automatia</strong> · fait avec 💜 pour les testeurs et testeuses qui
              débutent. Les exemples utilisent{' '}
              <a href="https://www.saucedemo.com" target="_blank" rel="noopener noreferrer">
                saucedemo.com
              </a>{' '}
              et{' '}
              <a href="https://the-internet.herokuapp.com" target="_blank" rel="noopener noreferrer">
                the-internet.herokuapp.com
              </a>
              , deux sites publics faits pour s'entraîner.
            </p>
          </footer>
        </div>
      </main>

      <BackToTop />
    </AppContext.Provider>
  );
}
