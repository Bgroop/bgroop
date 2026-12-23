# bgroop — sitio web

Sitio institucional de bgroop (https://bgroop.com), hecho con Astro, React y Tailwind CSS 4. Es un sitio estático de una sola página con un formulario de contacto que funciona con Netlify Forms.

## Requisitos

- Node.js 24 o superior
- pnpm 12 (`corepack enable` lo activa con la versión fijada en `package.json`)

## Correr en local

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # genera dist/
pnpm preview    # sirve dist/ para revisarlo antes de publicar
```

## Estructura

- `src/pages/index.astro`: la página (head, SEO y el formulario estático de Netlify).
- `src/components/App.jsx`: el orden de las secciones.
- `src/components/ds/`: componentes base (botones, titulares, logos, marquee…).
- `src/components/site/`: las secciones del sitio.
- `src/styles/`: tokens de diseño y estilos.
- `public/assets/`: logos, fotos y videos. Las fotos nuevas conviene agregarlas en WebP.

## Publicación

El sitio se publica solo en Netlify (proyecto `bgroop`): **cada push a la rama `main` dispara un build y un deploy**.
Los pull requests generan un Deploy Preview con su propia URL para revisar antes de mezclar.

La configuración de build, los headers de seguridad, el cache y la redirección de `www` están en `netlify.toml`.

> ⚠️ **No publiques arrastrando la carpeta `dist/` (ni otra carpeta) a Netlify.**
> Al hacerlo no se aplica `netlify.toml`, así que se pierden los headers de seguridad, el cache y la redirección de `www`.
> Además, ese deploy queda desconectado del repositorio, y el siguiente push lo reemplaza.
> Para publicar un cambio, haz push a `main`.

## Variables de entorno

El sitio no necesita variables de entorno. Si en el futuro hiciera falta alguna, cárgala en Netlify
(Site configuration → Environment variables), nunca en el repositorio. Los archivos `.env` están ignorados por git.

## Formulario de contacto

- El formulario visible (`src/components/site/ContactCTA.jsx`) envía los datos a Netlify Forms con el nombre `contacto`.
- `index.astro` tiene una copia estática y oculta del formulario para que Netlify lo detecte al publicar.
  Si agregas o renombras un campo, cámbialo en **los dos** lugares.
- En local el envío muestra un error, porque no hay Netlify. Para probarlo, usa un Deploy Preview.
- Los envíos y las notificaciones por email se ven en Netlify → Forms.
