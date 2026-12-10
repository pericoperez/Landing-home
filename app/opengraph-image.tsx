import { ImageResponse } from "next/og"

import { OgMark } from "@/components/landing/og-mark"
import { site } from "@/lib/site"

export const alt =
  "NexoGym: inscribe, cobra y encuentra a tus clientes sin volver a empezar. Software de gestión para gimnasios pequeños."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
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
    { ...size }
  )
}
