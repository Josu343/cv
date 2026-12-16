# CV web — Marco Antonio Mamani Mamani

Currículum vitae en una sola página, construido con **Astro** y **CSS puro**.
Sin frameworks de UI, sin JavaScript en el navegador y sin fuentes externas:
el sitio completo pesa ~35 KB.

## Características

- **Diseño oscuro tech** con variante clara automática según `prefers-color-scheme`.
- **Responsive** (mobile-first): una columna en móvil, hero a dos columnas en escritorio.
- **0 KB de JavaScript**: el CSS va incrustado en el HTML.
- **Contenido centralizado** en `src/data/cv.ts`: para actualizar el CV solo se edita ese archivo.
- SEO y Open Graph (`og.jpg`), favicon SVG propio, accesibilidad AA y `prefers-reduced-motion`.

## Requisitos

- Node.js `>= 22.23.4` (Astro 7)

## Comandos

```bash
npm install        # instala dependencias
npm run dev        # servidor de desarrollo en http://localhost:4321
npm run build      # genera el sitio estático en dist/
npm run preview    # sirve el resultado de dist/ para revisarlo
```

## Estructura

```
├─ public/                  Archivos estáticos (foto.webp, favicon.svg, og.jpg)
├─ src/
│  ├─ components/           Secciones de la página (Hero, Experience, Projects, …)
│  ├─ data/cv.ts            ← Todo el contenido del CV
│  ├─ layouts/Base.astro    <head>, SEO y fondo decorativo
│  ├─ lib/asset.ts          Rutas de /public respetando `base`
│  ├─ pages/index.astro     Página única que ensambla los componentes
│  └─ styles/global.css     Tokens de color, tema claro/oscuro y utilidades
├─ astro.config.mjs         Configuración de Astro (site/base de GitHub Pages)
└─ .github/workflows/deploy.yml  Despliegue automático a GitHub Pages
```

## Publicación en GitHub Pages

El sitio está publicado en **https://josu343.github.io/cv/** desde el repositorio
[https://github.com/Josu343/cv](https://github.com/Josu343/cv).

- `astro.config.mjs` ya tiene `site: 'https://josu343.github.io'` y `base: '/cv'`.
- GitHub Pages está configurado con **GitHub Actions** como origen (*Settings → Pages →
  Build and deployment → Source: GitHub Actions*), porque con Astro la carpeta raíz de
  `main` no contiene `index.html`: el HTML se genera en `dist/`.
- El workflow `.github/workflows/deploy.yml` construye el sitio y lo publica en cada push a
  `main` (o manualmente desde *Actions → Deploy to GitHub Pages → Run workflow*).

Para actualizar la web: edita `src/data/cv.ts`, haz commit y push a `main`; el workflow
reconstruye y publica automáticamente.

> `CV_JUNIO_2026.pdf` está en `.gitignore` y no se sube al repositorio. `foto.jpg` es la
> imagen original: la que se publica es `public/foto.webp`.

## Editar el contenido

Todo el texto (perfil, experiencia, proyectos, aptitudes, cursos, contacto y metadatos)
está en `src/data/cv.ts`. Los tipos TypeScript indican qué campos son opcionales.

- La variante clara se controla sola con la preferencia del sistema operativo; los colores
  están en `src/styles/global.css` (bloque `@media (prefers-color-scheme: light)`).
- La sección de proyectos no tiene enlaces; si quieres añadirlos, agrega un campo `link`
  al interface `Project` y renderízalo en `src/components/Projects.astro`.
