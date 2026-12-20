import Logo from '../Logo/Logo.jsx';
import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx';
import { useApp } from '../../context/AppContext.js';
import styles from './MobileHeader.module.css';

/** Barre du haut visible uniquement sur mobile : burger + logo + thème. */
export default function MobileHeader({ menuOpen, onToggleMenu, theme, onToggleTheme }) {
  const { navigate } = useApp();
  return (
    <header className={styles.header}>
      <button
        type="button"
        className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
        onClick={onToggleMenu}
        aria-expanded={menuOpen}
        aria-controls="sommaire"
        aria-label={menuOpen ? 'Fermer le sommaire' : 'Ouvrir le sommaire'}
      >
        <span />
        <span />
        <span />
      </button>
      <Logo onClick={navigate} />
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </header>
  );
}
