import { ImageResponse } from "next/og"

import { OgMark } from "@/components/landing/og-mark"

export const dynamic = "force-static"

/* favicon.ico para los navegadores que lo piden aunque exista icon.svg.
   Es un ICO con una sola imagen PNG de 32 × 32 dentro (formato válido
   desde Windows Vista y en todos los navegadores actuales). */
export async function GET() {
  const png = new Uint8Array(
    await new ImageResponse(<OgMark size={32} />, { width: 32, height: 32 }).arrayBuffer()
  )

  const header = new DataView(new ArrayBuffer(22))
  header.setUint16(2, 1, true) // tipo: icono
  header.setUint16(4, 1, true) // número de imágenes
  header.setUint8(6, 32) // ancho
  header.setUint8(7, 32) // alto
  header.setUint16(10, 1, true) // planos de color
  header.setUint16(12, 32, true) // bits por píxel
  header.setUint32(14, png.byteLength, true) // tamaño de la imagen
  header.setUint32(18, 22, true) // posición de la imagen

  const ico = new Uint8Array(22 + png.byteLength)
  ico.set(new Uint8Array(header.buffer), 0)
  ico.set(png, 22)

  return new Response(ico, { headers: { "Content-Type": "image/x-icon" } })
}
