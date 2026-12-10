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
  - Se evaluará con tres auditorías: rendimiento, SEO y preparación para agentes de IA.
  - No se aceptan contenidos de relleno ni quitar elementos solo para subir la nota.

## Stack y comandos

- **Base:** Next.js 16.4.6 (App Router, Turbopack), React 19, Tailwind v4 y shadcn (preset `b27GcrRo`, estilo base-rhea).
  - Antes de programar, consultar `node_modules/next/dist/docs/` (lo pide AGENTS.md).
- **Comandos:**
  - Desarrollo: `npm run dev`
  - Producción: `npm run build` y luego `npm run start`
  - Comprobaciones: `npm run typecheck` y `npm run lint`
- **Archivos clave:**
  - `app/page.tsx`: secciones de la home y JSON-LD.
  - `lib/content.ts`: todos los textos. La página, el JSON-LD y los `llms*.txt` leen de aquí.
  - `lib/site.ts`: URL del sitio, título, descripción y correo de contacto.
  - `components/landing/`: logo, mocks de las pantallas (V1, E1, V3/V6 y V7), header y footer.
  - `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts`, `app/opengraph-image.tsx`, `app/apple-icon.tsx` y `app/icon.svg`.
  - `app/llms.txt/route.ts` y `app/llms-full.txt/route.ts`, construidos con `lib/llms.ts`.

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
  - Solo la fuente Inter.
  - `experimental.inlineCss` activado en `next.config.ts`.
- **Probado y descartado:** `content-visibility: auto` en las secciones. No mejoraba el LCP y dejaba secciones en blanco en las capturas.
- **SEO e IA:**
  - Metadatos completos, Open Graph y canonical.
  - `robots.txt` con permiso explícito a los bots de IA.
  - `sitemap.xml`.
  - JSON-LD con WebSite, WebPage, SoftwareApplication y FAQPage.
  - `llms.txt` y `llms-full.txt`.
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

## Pendiente

- [x] Sustituir el correo provisional en `lib/site.ts`.
- [x] Primer commit y subida a GitHub.
- [ ] Importar el repositorio en Vercel y desplegarlo.
- [ ] Pasar las tres auditorías sobre la URL pública de Vercel y anotar aquí los resultados.
