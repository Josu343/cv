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

## Publicar en GitHub Pages

1. Crea un repositorio público en GitHub (por ejemplo `cv`).
2. Abre `astro.config.mjs` y descomenta `site` y `base` con tus datos:

   ```js
   site: 'https://TU-USUARIO.github.io',
   base: '/cv', // si el repo se llama TU-USUARIO.github.io, usa '/'
   ```

3. Sube el proyecto:

   ```bash
   git init
   git add .
   git commit -m "CV web con Astro"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/cv.git
   git push -u origin main
   ```

4. En GitHub entra a **Settings → Pages** y en *Build and deployment → Source* elige **GitHub Actions**.
5. El workflow `Deploy to GitHub Pages` se ejecuta en cada push a `main` y publica el sitio en
   `https://TU-USUARIO.github.io/cv/`.

> Si el repositorio se llama `TU-USUARIO.github.io`, el sitio queda en la raíz
> (`https://TU-USUARIO.github.io/`) y `base` debe ser `'/'`.

## Editar el contenido

Todo el texto (perfil, experiencia, proyectos, aptitudes, cursos, contacto y metadatos)
está en `src/data/cv.ts`. Los tipos TypeScript indican qué campos son opcionales.

- La variante clara se controla sola con la preferencia del sistema operativo; los colores
  están en `src/styles/global.css` (bloque `@media (prefers-color-scheme: light)`).
- La sección de proyectos no tiene enlaces; si quieres añadirlos, agrega un campo `link`
  al interface `Project` y renderízalo en `src/components/Projects.astro`.
