/*
 * Se ejecuta después de `next build` (output: "export").
 *
 * La home no tiene componentes de cliente: el FAQ usa <details>, el menú son
 * anclas y el CTA es un mailto. Next añade igualmente el runtime de React y
 * una copia del árbol (payload RSC) para hidratar y navegar en cliente, que
 * aquí no hacen nada y retrasan el LCP en móvil. Este script los quita del
 * HTML exportado y borra los archivos que dejan de usarse.
 *
 * Si algún día la página necesita un componente de cliente, basta con quitar
 * este paso del script "build".
 */
import { readdir, readFile, rm, writeFile } from "node:fs/promises"
import { join } from "node:path"

const OUT = "out"

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))
  )
  return files.flat()
}

const stripClientRuntime = (html) =>
  html
    // Todos los <script> salvo los datos estructurados (JSON-LD).
    .replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "")
    // Precargas de los chunks de JavaScript.
    .replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, "")
    // Referencia al CSS original en los <style> en línea; solo la usa el runtime.
    .replace(/(<style\b[^>]*?) data-href="[^"]*"/g, "$1")
    // Contenedor vacío que React usa para los límites de Suspense.
    .replace(/<div hidden=""><!--\$--><!--\/\$--><\/div>/g, "")

const files = await walk(OUT)

for (const file of files.filter((f) => f.endsWith(".html"))) {
  const html = await readFile(file, "utf8")
  await writeFile(file, stripClientRuntime(html))
}

// Payload RSC (*.txt de Next), chunks JS y manifiestos de cliente.
const isRscPayload = (f) => /(^|[\\/])__next\.[^\\/]*\.txt$/.test(f)
await Promise.all([
  ...files.filter(isRscPayload).map((f) => rm(f)),
  rm(join(OUT, "index.txt"), { force: true }),
  rm(join(OUT, "_not-found.txt"), { force: true }),
  rm(join(OUT, "_not-found.html"), { force: true }),
  rm(join(OUT, "_not-found"), { recursive: true, force: true }),
  rm(join(OUT, ".gitkeep"), { force: true }),
  rm(join(OUT, "_next", "static", "chunks"), { recursive: true, force: true }),
])
for (const entry of await readdir(join(OUT, "_next", "static"))) {
  if (entry !== "media") await rm(join(OUT, "_next", "static", entry), { recursive: true })
}

// Comprobación: no puede quedar ninguna referencia a lo que se ha borrado.
for (const file of (await walk(OUT)).filter((f) => f.endsWith(".html"))) {
  const html = await readFile(file, "utf8")
  if (/_next\/static\/chunks|__next_f|<script(?![^>]*ld\+json)/.test(html)) {
    throw new Error(`Queda JavaScript de cliente en ${file}`)
  }
  // En Vercel la URL pública sale de VERCEL_PROJECT_PRODUCTION_URL (lib/site.ts).
  // Si faltara, el canonical y el sitemap apuntarían a localhost: mejor fallar.
  if (process.env.VERCEL && html.includes("http://localhost")) {
    throw new Error(
      `${file} apunta a localhost: define NEXT_PUBLIC_SITE_URL en Vercel con la URL pública`
    )
  }
}

console.log("postbuild: HTML estático sin runtime de cliente en out/")
