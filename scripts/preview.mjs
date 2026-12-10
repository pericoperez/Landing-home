/*
 * Vista previa local de `out/` (npm run start), sin dependencias.
 * Aplica las `routes` de vercel.json (negociación de Markdown en "/" y 404 en
 * Markdown), sirve 404.html con código 404 real, comprime y pone tipos MIME.
 * Los tests (tests/*.test.mjs) la usan para comprobar esas reglas.
 */
import { readFileSync } from "node:fs"
import { readFile, stat } from "node:fs/promises"
import { createServer } from "node:http"
import { extname, join, normalize, resolve as resolvePath } from "node:path"
import { pathToFileURL } from "node:url"
import { brotliCompressSync, gzipSync } from "node:zlib"

const types = {
  ".html": "text/html; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".png": "image/png",
}

/* Reglas `routes` de vercel.json: src, has (solo cabeceras), dest, status y headers. */
export function matchRoute(routes, pathname, requestHeaders) {
  for (const route of routes) {
    if (!new RegExp(route.src).test(pathname)) continue
    const hasAll = (route.has ?? []).every((cond) => {
      if (cond.type !== "header") return false
      const value = requestHeaders[cond.key.toLowerCase()]
      if (value === undefined) return false
      return cond.value === undefined || new RegExp(cond.value).test(value)
    })
    if (hasAll) return route
  }
  return null
}

export function createPreviewServer({ outDir = "out", configPath = "vercel.json" } = {}) {
  const root = resolvePath(outDir)
  const { routes = [] } = JSON.parse(readFileSync(configPath, "utf8"))

  async function fileFor(pathname) {
    if (pathname === "/") return join(root, "index.html")
    const file = normalize(join(root, decodeURIComponent(pathname)))
    if (!file.startsWith(root)) return null
    try {
      if ((await stat(file)).isFile()) return file
    } catch {}
    return null
  }

  return createServer(async (req, res) => {
    const { pathname } = new URL(req.url ?? "/", "http://localhost")
    const headers = {}
    let status = 200
    let file

    const route = matchRoute(routes, pathname, req.headers)
    if (route) {
      file = join(root, route.dest)
      status = route.status ?? 200
      Object.assign(headers, route.headers)
    } else {
      file = await fileFor(pathname)
      if (!file) {
        file = join(root, "404.html")
        status = 404
      }
      headers["Content-Type"] = types[extname(file)] ?? "application/octet-stream"
      if (pathname === "/") headers.Vary = "Accept"
      if (pathname.startsWith("/_next/static/")) {
        headers["Cache-Control"] = "public, max-age=31536000, immutable"
      }
    }

    let body = await readFile(file)
    const enc = req.headers["accept-encoding"] ?? ""
    if (/\bbr\b/.test(enc)) {
      body = brotliCompressSync(body)
      headers["Content-Encoding"] = "br"
    } else if (/\bgzip\b/.test(enc)) {
      body = gzipSync(body)
      headers["Content-Encoding"] = "gzip"
    }
    headers.Vary = [headers.Vary, "Accept-Encoding"].filter(Boolean).join(", ")

    res.writeHead(status, headers)
    res.end(req.method === "HEAD" ? undefined : body)
  })
}

// Arranca el servidor solo al ejecutarlo directamente (npm run start), no al importarlo.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 3000)
  createPreviewServer().listen(port, () => console.log(`Vista previa en http://localhost:${port}`))
}
