import { ImageResponse } from "next/og"

import { OgMark } from "@/components/landing/og-mark"
import { ogImage, site } from "@/lib/site"

export const dynamic = "force-static"

/* Imagen para Open Graph y X (datos en lib/site.ts). */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #ffffff 0%, #ffffff 55%, #ecf4ff 100%)",
          color: "#0a0a0a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <OgMark size={72} />
          <span style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>{site.name}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            <span>Inscribe, cobra y encuentra</span>
            <span>a tus clientes.</span>
            <span style={{ color: "#1f5ed9" }}>Sin volver a empezar.</span>
          </div>
          <span style={{ fontSize: 30, color: "#5d5d5d" }}>
            Software de gestión para gimnasios pequeños e independientes
          </span>
        </div>
      </div>
    ),
    { width: ogImage.width, height: ogImage.height }
  )
}
