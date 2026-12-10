# Memoria del proyecto · Landing de NexoGym

Registro vivo de lo que se hace en este proyecto. Se actualiza al terminar cada tarea: qué se hizo, qué se decidió y qué queda pendiente.

## Contexto

- **NexoGym:** aplicación web de gestión para gimnasios pequeños e independientes. Es el Proyecto Intermodular de 2.º DAW de Jaume Pros Rivas; el profesor es Javier Ferrer.
- **Fases previas (PDF):**
  - Fase 02: Research + Benchmark.
  - Fase 03: UX y Arquitectura.
  - Fase 04: Mockup de baja fidelidad.
  - Siguiente fase: prototipo navegable en Figma.
- **Tres funciones principales:**
  1. Alta y baja de clientes, con un asistente de 5 pasos y borradores automáticos.
  2. Cobros con cualquier método: efectivo con cálculo del cambio, tarjeta, domiciliación y «cobrar más tarde».
  3. Búsqueda con filtros rápidos.
- **Roles:** administrador (Carmen, la propietaria) y empleado (Álex, alumno en prácticas).
- **Menú:** 4 secciones (Inicio, Clientes, Cobros y Ajustes); cualquier pantalla está a 2 clics como máximo.
- **Enunciado de la actividad actual:**
  - Home pública con estas secciones: Header, Hero, Presentación del producto, Características y funcionalidades, Beneficios, CTA y Footer.
  - Debe estar desplegada en Vercel.
  - Se evaluará con tres auditorías («The 100/100 Challenge»):
    - PageSpeed Insights, escritorio y móvil: 100 en Rendimiento, Accesibilidad, Buenas prácticas y SEO.
    - Is Agentic (is-agentic.com): 100/100.
    - Pingdom desde Europa: nota A.
  - Entrega: PDF de 7 páginas `landing-audit-apellido-nombre.pdf` (identificación, captura completa en escritorio y en móvil, PSI escritorio, PSI móvil, Is Agentic y Pingdom).
  - No se aceptan contenidos de relleno ni quitar elementos solo para subir la nota.

## Stack y comandos

- **Base:** Next.js 16.4.6 (App Router, Turbopack), React 19, Tailwind v4 y shadcn (preset `b27GcrRo`, estilo base-rhea).
  - Antes de programar, consultar `node_modules/next/dist/docs/` (lo pide AGENTS.md).
- **Comandos:**
  - Desarrollo: `npm run dev`
  - Producción: `npm run build` (next build + `scripts/postbuild.mjs`, salida en `out/`) y `npm run start` (vista previa de `out/` con `scripts/preview.mjs`)
  - Comprobaciones: `npm run typecheck`, `npm run lint` y `npm test` (tras `npm run build`; `tests/site.test.mjs` con node:test)
- **Archivos clave:**
  - `app/page.tsx`: secciones de la home y JSON-LD.
  - `lib/content.ts`: todos los textos. La página, el JSON-LD y los `llms*.txt` leen de aquí.
  - `lib/site.ts`: URL del sitio, título, descripción y correo de contacto.
  - `components/landing/`: logo, mocks de las pantallas (V1, E1, V3/V6 y V7), header y footer.
  - `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts` y `app/icon.svg`.
  - Imágenes como rutas con extensión: `app/og.png`, `app/apple-touch-icon.png` y `app/favicon.ico`.
  - `app/llms.txt`, `app/llms-full.txt` y `app/index.md` (rutas), construidos con `lib/llms.ts`.
  - `app/not-found.tsx`: página 404 con enlaces de vuelta.
  - `vercel.json`: despliegue estático, cabeceras y negociación de Markdown.

## Decisiones tomadas

- **Paleta:** sobria, con un único acento azul (`#1f5ed9`, el mismo del mockup) y sin modo oscuro.
  - Se oscurecieron `muted-foreground`, `success` y `warning-ink` para cumplir el contraste AA.
- **Contenido:**
  - No se nombra a la competencia.
  - No hay precio inventado.
  - Las entrevistas se parafrasean, sin citas literales.
- **Enfoque de los textos:** los problemas se cuentan como fallos generales del mercado del software de gestión, no como los de un gimnasio concreto.
  - No se mencionan las entrevistas, la investigación propia ni a la propietaria.
  - Los roles son genéricos: Administrador (propietario o gerente) y Empleado (personal de recepción). Sin personas ficticias como Carmen o Álex.
  - Las cifras solo citan fuentes de mercado (España Activa y Deloitte) o la propia arquitectura de NexoGym.
- **CTA:** honesto con el estado del proyecto. Es un `mailto:` al correo de `lib/site.ts` para pedir acceso al prototipo.
- **Rendimiento:**
  - Sin componentes cliente propios: se quitó next-themes.
  - Solo la fuente Inter, con `display: "optional"` (evita el segundo layout al cambiar de fuente).
  - `experimental.inlineCss` activado en `next.config.ts`.
  - Sitio estático (`output: "export"`) y `scripts/postbuild.mjs` quita el runtime de React y el payload RSC: la página no tiene interactividad de cliente y eran lo único que impedía el 100 en móvil. El postbuild falla si queda JS de cliente o si en Vercel el HTML apunta a localhost.
  - En Vercel se despliega con `"framework": null` y `outputDirectory: "out"`: desde Next 16.2 Vercel usa su adaptador dentro de `next build`, así que un postbuild sobre un despliegue Next normal llegaría tarde.
  - Quitado el import de `tw-animate-css` (no se usaba ninguna animación).
- **Probado y descartado:** `content-visibility: auto` en las secciones. No mejoraba el LCP y dejaba secciones en blanco en las capturas.
- **SEO e IA:**
  - Metadatos completos, Open Graph y canonical.
  - `robots.txt` con permiso explícito a los bots de IA.
  - `sitemap.xml`.
  - JSON-LD con WebSite, WebPage, SoftwareApplication y FAQPage.
  - `llms.txt` y `llms-full.txt`.
  - `/index.md` con la home en Markdown; `/` responde Markdown si se pide `Accept: text/markdown` (`Vary: Accept`, `<link rel="alternate">` y cabecera `Link`).
  - 404 real con ayuda para volver; `favicon.ico` real para no generar errores en consola.
  - Los enlaces del header y el footer son `/#seccion` para que funcionen también desde la 404.
- **Agentes (Is Agentic):** no se implementan API, OpenAPI, OAuth, MCP ni portal de desarrolladores: NexoGym no tiene API y el enunciado dice que no hace falta crear servicios que no corresponden al proyecto. `llms.txt` lo explica en «Cómo actuar».
  - Negociación de Markdown y 404 en Markdown con `routes` de `vercel.json` (las `rewrites` van después del sistema de archivos y no se aplicarían a `/`).
  - Las URL de despliegue (`*-jaume6.vercel.app`) están protegidas por Vercel Authentication: los escáneres ven el login de Vercel. Hay que auditar el dominio de producción o desactivar la protección.
- **Pingdom:** pocas peticiones (HTML, fuente, icono y manifest), compresión y `Cache-Control` en `vercel.json` (inmutable para `/_next/static`).
- **URL pública:** se toma sola de `VERCEL_PROJECT_PRODUCTION_URL`. Se puede forzar con `NEXT_PUBLIC_SITE_URL`.

## Registro de trabajo

### 2026-12-10

- Instalado el proyecto con `npx shadcn@latest init --preset b27GcrRo --template next`.
- Primera versión de la landing, basada en los PDFs de las fases 02, 03 y 04.
- Rehecha la home desde cero según el enunciado de la actividad: las 7 secciones obligatorias más «Para quién» y «Preguntas frecuentes».
- Añadidos los archivos de SEO y para agentes de IA.
- Revisión visual con capturas en escritorio (1440 px) y móvil (390 px).
  - Corregidos el menú móvil, la pastilla del hero y los márgenes de la tabla comparativa.
- Lighthouse local sobre la build de producción (Rendimiento / Accesibilidad / Buenas prácticas / SEO):
  - Escritorio: 100 / 100 / 100 / 100.
  - Móvil: 96–98 / 100 / 100 / 100. El LCP simulado (~2,5 s) es el que impide el 100; lo limita el runtime de React y Next.
- Creado este `memory.md` y enlazado desde `CLAUDE.md` para mantenerlo al día.
- Puesto el correo de contacto real en `lib/site.ts` (botón «Quiero probarlo» y `llms.txt`).
- Configurada la identidad de git local, reescrito el README y hecho el primer commit.
- Subido a GitHub: `https://github.com/pericoperez/Landing-home` (rama `main`).
- Quitado «(también el efectivo)» del párrafo del hero, a petición del usuario. Se mantiene en el título de la función de cobros, la meta descripción y `llms.txt`.
- Reescritos todos los textos con un enfoque de mercado general: sin propietaria, entrevistas ni personas concretas. Los mocks usan «Administración» y «Recepción» como usuarios de ejemplo.

- Adaptada la web al «100/100 Challenge»:
  - Sitio estático sin runtime de cliente, 404, `/index.md` con negociación de contenido, `favicon.ico`, imágenes `.png` y `vercel.json`.
  - Lighthouse local sobre `out/`: escritorio 100/100/100/100; móvil 100/100/100/100 en 4 de 4 pasadas (LCP 1,4 s, TBT 30–80 ms). HTML de la home: 24 KB comprimido (antes 61 KB) y 0 KB de JS.
- Primer escaneo de Is Agentic: 35/100, pero sobre la pantalla de login de Vercel (la URL de despliegue estaba protegida), no sobre la landing.
  - Añadidos: 404 en Markdown (`/404.md`, servida con 404 a quien pide `Accept: text/markdown`), guía «cuándo usar» en `llms.txt`, `llms-full.txt` e `index.md`, y enlace a `/index.md` en `llms.txt`.
  - Negociación de `/` pasada de `rewrites` a `routes`.
  - Vista previa local que aplica las `routes` de `vercel.json` y 21 tests con `node:test` (todos pasan).

## Pendiente

- [x] Sustituir el correo provisional en `lib/site.ts`.
- [x] Primer commit y subida a GitHub.
- [x] Hacer commit y push de los cambios del «100/100 Challenge» (commit 34dfd0c).
- [ ] Importar el repositorio en Vercel y desplegarlo (`vercel.json` ya fija build y salida).
- [ ] Comprobar en la URL pública: `curl -H "Accept: text/markdown"` en `/`, código 404 en una ruta inventada y tipos MIME de `/og.png` e `/index.md`.
- [ ] Averiguar el dominio de producción en Vercel (Project → Settings → Domains) o desactivar Deployment Protection, y repetir Is Agentic sobre esa URL.
- [ ] Pasar las tres auditorías sobre la URL pública de Vercel y anotar aquí los resultados.
- [ ] Montar el PDF de entrega de 7 páginas.
