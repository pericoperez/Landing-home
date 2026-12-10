import { ImageResponse } from "next/og"

import { OgMark } from "@/components/landing/og-mark"

export const dynamic = "force-static"

/* Icono para la pantalla de inicio de iOS (180 × 180). */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1f5ed9",
        }}
      >
        <OgMark size={180} />
      </div>
    ),
    { width: 180, height: 180 }
  )
}
