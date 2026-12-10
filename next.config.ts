import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // La web es una sola página sin interactividad de cliente: se genera como
  // sitio estático en `out/` y `scripts/postbuild.mjs` quita el runtime de
  // React, que aquí no aporta nada (los <details>, anclas y mailto son HTML).
  output: "export",
  poweredByHeader: false,
  experimental: {
    // El CSS va en línea en el HTML y no bloquea el primer render.
    inlineCss: true,
  },
}

export default nextConfig
