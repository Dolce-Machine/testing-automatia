import { createContext, useContext } from 'react';

/**
 * Contexte global léger :
 * - theme      : 'light' | 'dark' (pour le thème des blocs de code)
 * - tabPref    : onglet préféré (ex. 'Python'), partagé par tous les blocs à onglets
 * - setTabPref : change l'onglet préféré
 * - navigate   : fait défiler la page jusqu'à une ancre
 */
export const AppContext = createContext({
  theme: 'light',
  tabPref: null,
  setTabPref: () => {},
  navigate: () => {},
});

export const useApp = () => useContext(AppContext);
