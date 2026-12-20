import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' → chemins relatifs : le même build fonctionne sur GitHub Pages
// (https://user.github.io/mon-repo/) comme sur Netlify (racine du domaine).
export default defineConfig({
  plugins: [react()],
  base: './',
});
