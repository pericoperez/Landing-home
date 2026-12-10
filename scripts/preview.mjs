/*
 * Vista previa local de `out/` (npm run start), sin dependencias.
 * Imita lo esencial de vercel.json: compresión, 404 real, tipos MIME y la
 * negociación `Accept: text/markdown` en "/".
 */
import { createServer } from "node:http"
import { readFile, stat } from "node:fs/promises"
import { extname, join, normalize } from "node:path"
import { brotliCompressSync, gzipSync } from "node:zlib"

const OUT = "out"
const PORT = Number(process.env.PORT ?? 3000)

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

async function resolve(pathname) {
  if (pathname === "/") return join(OUT, "index.html")
  const file = normalize(join(OUT, pathname))
  if (!file.startsWith(normalize(OUT))) return null
  try {
    if ((await stat(file)).isFile()) return file
  } catch {}
  return null
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? "/", "http://localhost")
  const wantsMarkdown = /text\/markdown/.test(req.headers.accept ?? "")
  let file = pathname === "/" && wantsMarkdown ? join(OUT, "index.md") : await resolve(pathname)
  let status = 200
  if (!file) {
    file = join(OUT, "404.html")
    status = 404
  }

  let body = await readFile(file)
  const headers = { "Content-Type": types[extname(file)] ?? "application/octet-stream" }
  headers.Vary = pathname === "/" ? "Accept, Accept-Encoding" : "Accept-Encoding"
  if (pathname.startsWith("/_next/static/")) {
    headers["Cache-Control"] = "public, max-age=31536000, immutable"
  }

  const enc = req.headers["accept-encoding"] ?? ""
  if (/\bbr\b/.test(enc)) {
    body = brotliCompressSync(body)
    headers["Content-Encoding"] = "br"
  } else if (/\bgzip\b/.test(enc)) {
    body = gzipSync(body)
    headers["Content-Encoding"] = "gzip"
  }

  res.writeHead(status, headers)
  res.end(req.method === "HEAD" ? undefined : body)
}).listen(PORT, () => console.log(`Vista previa en http://localhost:${PORT}`))
