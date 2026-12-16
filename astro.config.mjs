// @ts-check
import { defineConfig } from 'astro/config';

// Configuración de GitHub Pages:
//   - Repositorio de proyecto (https://USUARIO.github.io/cv/): site + base: '/cv'
//   - Repositorio de usuario  (https://USUARIO.github.io/):    site + base: '/'
export default defineConfig({
  site: 'https://josu343.github.io',
  base: '/cv',
  output: 'static',
  build: {
    // El CSS es pequeño (~15 KB): lo incrustamos en el HTML para eliminar
    // una petición de red y evitar cualquier parpadeo al cargar.
    inlineStylesheets: 'always',
  },
});
