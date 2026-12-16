/**
 * Devuelve la ruta pública de un archivo de /public respetando `base`
 * (necesario para GitHub Pages cuando el sitio vive en /nombre-del-repo/).
 */
const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const asset = (path: string): string => `${base}${path.replace(/^\/+/, '')}`;
