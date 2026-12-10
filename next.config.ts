import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // La home es una sola página con Tailwind: el CSS va en línea en el HTML
    // y deja de bloquear el primer render (mejor FCP y LCP).
    inlineCss: true,
  },
}

export default nextConfig
