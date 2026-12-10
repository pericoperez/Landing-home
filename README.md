# NexoGym · Landing

Home pública de **NexoGym**, software de gestión para gimnasios pequeños e independientes: inscripciones guiadas que no se pierden, todos los cobros (también el efectivo) en un solo sitio y búsqueda con filtros rápidos.

Proyecto Intermodular · 2.º DAW · Jaume Pros Rivas.

## Tecnología

Next.js 16 (App Router), React 19, Tailwind CSS v4 y shadcn/ui. Página estática, sin JavaScript propio en el cliente.

## Uso

```bash
npm install
npm run dev      # desarrollo en http://localhost:3000
npm run build    # build de producción
npm run start    # servir la build
```

## SEO y agentes de IA

- Metadatos, Open Graph y canonical en `app/layout.tsx`.
- `robots.txt`, `sitemap.xml` y `manifest.webmanifest` generados desde `app/`.
- Datos estructurados JSON-LD (WebSite, WebPage, SoftwareApplication y FAQPage) en `app/page.tsx`.
- `/llms.txt` y `/llms-full.txt` con el contenido de la home en Markdown.

En Vercel, la URL pública se toma sola de `VERCEL_PROJECT_PRODUCTION_URL`. Para un dominio propio, define `NEXT_PUBLIC_SITE_URL`.
