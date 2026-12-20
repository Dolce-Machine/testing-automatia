import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'ta-theme';

/**
 * Thème clair / sombre.
 * - Valeur initiale : posée par le script inline de index.html (choix mémorisé ou thème système).
 * - Le choix de l'utilisateur est mémorisé dans localStorage.
 * - Tant que l'utilisateur n'a rien choisi, on suit les changements du thème système.
 */
export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'light',
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      if (!localStorage.getItem(STORAGE_KEY)) setTheme(e.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* navigation privée : on ignore */
    }
    setTheme(next);
  }, [theme]);

  return [theme, toggleTheme];
}
