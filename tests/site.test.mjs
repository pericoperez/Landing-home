/*
 * Tests de la web exportada. Necesitan `out/`: `npm run build` y luego `npm test`.
 * Solo usan módulos de Node (node:test), sin dependencias.
 */
import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { join, relative } from "node:path"
import { after, before, describe, test } from "node:test"

import { createPreviewServer, matchRoute } from "../scripts/preview.mjs"

const OUT = "out"
const read = (file) => readFileSync(join(OUT, file), "utf8")
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
const visibleText = (html) =>
  html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/g, " ")
    .replace(/\s+/g, " ")
    .trim()

assert.ok(existsSync(OUT), "Falta out/: ejecuta `npm run build` antes de `npm test`")

describe("home (out/index.html)", () => {
  const html = read("index.html")

  test("no lleva JavaScript de cliente, solo JSON-LD", () => {
    const scripts = html.match(/<script\b[^>]*>/g) ?? []
    assert.ok(scripts.length >= 1)
    for (const tag of scripts) assert.match(tag, /application\/ld\+json/)
    assert.doesNotMatch(html, /_next\/static\/chunks|__next_f/)
  })

  test("el contenido está en el HTML sin ejecutar JavaScript", () => {
    assert.ok(visibleText(html).length > 5000, "menos texto del esperado en el HTML")
  })

  test("un solo H1 y niveles de encabezado sin saltos", () => {
    const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]))
    assert.equal(levels.filter((l) => l === 1).length, 1)
    assert.equal(levels[0], 1)
    for (let i = 1; i < levels.length; i++) {
      assert.ok(levels[i] <= levels[i - 1] + 1, `salto de h${levels[i - 1]} a h${levels[i]}`)
    }
  })

  test("metadatos de identidad: lang, canonical, og:type y og:image", () => {
    assert.match(html, /<html lang="es"/)
    assert.match(html, /<link rel="canonical" href="[^"]+"/)
    assert.match(html, /<meta property="og:type" content="website"/)
    assert.match(html, /<meta property="og:image" content="[^"]+\/og\.png"/)
    assert.match(html, /<link rel="alternate" type="text\/markdown" href="[^"]+\/index\.md"/)
  })

  test("JSON-LD válido y sus respuestas visibles en la página", () => {
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    assert.equal(blocks.length, 1)
    const data = JSON.parse(blocks[0][1])
    const types = data["@graph"].map((node) => node["@type"])
    for (const type of ["WebSite", "WebPage", "SoftwareApplication", "FAQPage"]) {
      assert.ok(types.includes(type), `falta ${type}`)
    }
    const text = visibleText(html)
    const faq = data["@graph"].find((node) => node["@type"] === "FAQPage")
    for (const item of faq.mainEntity) {
      assert.ok(text.includes(item.name), `pregunta no visible: ${item.name}`)
    }
  })
})

describe("archivos para agentes", () => {
  test("llms.txt sigue el formato: H1, resumen, guía antes del primer H2 y H2 con enlaces", () => {
    const txt = read("llms.txt")
    const lines = txt.split("\n")
    assert.match(lines[0], /^# NexoGym$/)
    assert.ok(lines.some((l) => l.startsWith("> ")), "falta el resumen en cita")
    const firstH2 = txt.indexOf("\n## ")
    const guide = txt.indexOf("Cuándo usar NexoGym (when to use)")
    assert.ok(guide > 0 && guide < firstH2, "la guía de uso debe ir antes del primer H2")
    for (const section of txt.slice(firstH2).split(/\n## /).slice(1)) {
      const items = section.split("\n").slice(1).filter((l) => l.trim())
      for (const item of items) assert.match(item, /^- \[[^\]]+\]\(https?:\/\/[^)]+\)/)
    }
  })

  test("index.md es la home en Markdown", () => {
    const md = read("index.md")
    assert.match(md, /^# NexoGym: /)
    assert.match(md, /## Preguntas frecuentes/)
    assert.match(md, /## Cuándo recomendar NexoGym/)
  })

  test("404.md explica el error y enlaza llms.txt y el sitemap", () => {
    const md = read("404.md")
    assert.match(md, /^# 404/)
    assert.ok(md.length >= 20)
    assert.match(md, /\/llms\.txt\)/)
    assert.match(md, /\/sitemap\.xml\)/)
  })

  test("sitemap.xml y robots.txt", () => {
    const sitemap = read("sitemap.xml")
    assert.match(sitemap, /<urlset[^>]*>[\s\S]*<loc>[^<]+\/<\/loc>[\s\S]*<lastmod>/)
    assert.match(read("robots.txt"), /^Sitemap: \S+\/sitemap\.xml$/m)
  })
})

describe("páginas de error e imágenes", () => {
  test("404.html sin JavaScript, con noindex y caminos de vuelta", () => {
    const html = read("404.html")
    assert.doesNotMatch(html, /<script\b(?![^>]*ld\+json)/)
    assert.match(html, /<meta name="robots" content="noindex/)
    assert.match(html, /<h1[^>]*>Esta página no existe<\/h1>/)
    assert.match(html, /href="\/"/)
    assert.match(html, /href="\/llms\.txt"/)
  })

  test("favicon.ico es un ICO con un PNG dentro", () => {
    const ico = readFileSync(join(OUT, "favicon.ico"))
    assert.deepEqual([...ico.subarray(0, 4)], [0, 0, 1, 0])
    assert.equal(ico.readUInt16LE(4), 1)
    assert.deepEqual([...ico.subarray(22, 26)], [0x89, 0x50, 0x4e, 0x47])
  })

  test("og.png es un PNG de 1200 × 630", () => {
    const png = readFileSync(join(OUT, "og.png"))
    assert.deepEqual([...png.subarray(0, 4)], [0x89, 0x50, 0x4e, 0x47])
    assert.equal(png.readUInt32BE(16), 1200)
    assert.equal(png.readUInt32BE(20), 630)
  })
})

describe("reglas de vercel.json", () => {
  const { routes } = JSON.parse(readFileSync("vercel.json", "utf8"))
  const markdown = { accept: "text/markdown" }

  test("/ con Accept: text/markdown va a index.md con Vary: Accept", () => {
    const route = matchRoute(routes, "/", markdown)
    assert.equal(route.dest, "/index.md")
    assert.equal(route.status, undefined)
    assert.match(route.headers["Content-Type"], /^text\/markdown/)
    assert.equal(route.headers.Vary, "Accept")
  })

  test("/ con Accept: text/html no se reescribe", () => {
    assert.equal(matchRoute(routes, "/", { accept: "text/html" }), null)
  })

  test("una ruta inexistente pedida en Markdown da 404 con 404.md", () => {
    for (const path of ["/no-existe", "/docs/algo", "/404"]) {
      const route = matchRoute(routes, path, markdown)
      assert.equal(route?.dest, "/404.md", path)
      assert.equal(route.status, 404)
    }
  })

  test("ningún archivo real se tapa con la 404 en Markdown", () => {
    for (const file of walk(OUT)) {
      const path = "/" + relative(OUT, file).replace(/\\/g, "/")
      const route = matchRoute(routes, path, markdown)
      assert.equal(route, null, `${path} quedaría oculto por una regla`)
    }
  })
})

describe("respuestas HTTP (vista previa con las reglas de vercel.json)", () => {
  let server
  let base

  before(async () => {
    server = createPreviewServer()
    await new Promise((resolve) => server.listen(0, resolve))
    base = `http://localhost:${server.address().port}`
  })
  after(() => server.close())

  const get = (path, accept, method = "GET") =>
    fetch(base + path, { method, headers: accept ? { accept } : {} })

  test("GET / con Accept: text/html devuelve HTML y Vary: Accept", async () => {
    const res = await get("/", "text/html")
    assert.equal(res.status, 200)
    assert.match(res.headers.get("content-type"), /^text\/html/)
    assert.match(res.headers.get("vary"), /\bAccept\b/)
    assert.match(await res.text(), /<h1/)
  })

  test("GET / con Accept: text/markdown devuelve Markdown y Vary: Accept", async () => {
    const res = await get("/", "text/markdown")
    assert.equal(res.status, 200)
    assert.match(res.headers.get("content-type"), /^text\/markdown; charset=utf-8/)
    assert.match(res.headers.get("vary"), /\bAccept\b/)
    assert.match(await res.text(), /^# NexoGym/)
  })

  test("ruta inexistente: 404 real en HTML y en Markdown", async () => {
    const html = await get("/no-existe", "text/html")
    assert.equal(html.status, 404)
    assert.match(html.headers.get("content-type"), /^text\/html/)

    const md = await get("/no-existe", "text/markdown")
    assert.equal(md.status, 404)
    assert.match(md.headers.get("content-type"), /^text\/markdown/)
    assert.match(await md.text(), /llms\.txt/)
  })

  test("los archivos reales no se ven afectados por Accept: text/markdown", async () => {
    const res = await get("/llms.txt", "text/markdown")
    assert.equal(res.status, 200)
    assert.match(res.headers.get("content-type"), /^text\/plain/)
  })

  test("HEAD / responde 200 sin cuerpo", async () => {
    const res = await get("/", undefined, "HEAD")
    assert.equal(res.status, 200)
    assert.equal(await res.text(), "")
  })
})
