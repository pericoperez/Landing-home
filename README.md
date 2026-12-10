# NexoGym · Landing

Home pública de **NexoGym**, software de gestión para gimnasios pequeños e independientes: inscripciones guiadas que no se pierden, todos los cobros (también el efectivo) en un solo sitio y búsqueda con filtros rápidos.

Proyecto Intermodular · 2.º DAW · Jaume Pros Rivas.

## Tecnología

Next.js 16 (App Router), React 19, Tailwind CSS v4 y shadcn/ui.

La web se genera como **sitio estático** (`output: "export"` en `next.config.ts`) en la carpeta `out/`. La página no tiene componentes de cliente: el FAQ usa `<details>`, el menú son anclas y el CTA es un `mailto:`. Por eso `scripts/postbuild.mjs` quita del HTML el runtime de React y el payload RSC, que aquí no hacen nada y retrasaban el LCP en móvil. El HTML final solo lleva CSS en línea y el JSON-LD. Si algún día hace falta un componente de cliente, basta con quitar ese paso del script `build`.

## Uso

```bash
npm install
npm run dev      # desarrollo en http://localhost:3000
npm run build    # next build + postbuild → out/
npm run start    # vista previa de out/ en http://localhost:3000 (aplica las routes de vercel.json)
npm test         # tests de out/, vercel.json y respuestas HTTP (después de build)
```

## Despliegue en Vercel

`vercel.json` lo configura todo: build con `npm run build`, salida `out/` como sitio estático, cabeceras de caché y la negociación de Markdown. Basta con importar el repositorio.

La URL pública se toma sola de `VERCEL_PROJECT_PRODUCTION_URL`. Para un dominio propio, define `NEXT_PUBLIC_SITE_URL`. Si la build en Vercel acabara apuntando a `localhost`, el postbuild la hace fallar.

## SEO y agentes de IA

- Metadatos, Open Graph, imagen social (`/og.png`) y canonical en `app/layout.tsx`.
- `robots.txt` (con permiso explícito a los bots de IA), `sitemap.xml` y `manifest.webmanifest` generados desde `app/`.
- Datos estructurados JSON-LD (WebSite, WebPage, SoftwareApplication y FAQPage) en `app/page.tsx`.
- `/llms.txt` y `/llms-full.txt` con el contenido de la home en Markdown, incluida una guía de cuándo recomendar NexoGym.
- `/index.md`: la home en Markdown. También se sirve en `/` cuando se pide con `Accept: text/markdown` (con `Vary: Accept`), y se anuncia con `<link rel="alternate" type="text/markdown">` y la cabecera `Link`.
- Página 404 real (`app/not-found.tsx`) con enlaces de vuelta a cada sección, a `llms.txt` y a la versión Markdown. Si se pide con `Accept: text/markdown`, la 404 llega en Markdown (`/404.md`).
- La negociación de Markdown y la 404 en Markdown son `routes` de `vercel.json`: se evalúan antes que los archivos (un `rewrite` de `/` nunca se aplicaría, porque `index.html` existe).
