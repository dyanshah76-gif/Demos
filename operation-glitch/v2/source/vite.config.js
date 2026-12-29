import { defineConfig } from 'vite';
// Chemins relatifs : le jeu marche dans n'importe quel dossier de GitHub Pages.
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 900 } });
