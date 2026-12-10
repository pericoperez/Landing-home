/* Datos generales del sitio. La URL pública se resuelve sola en Vercel
   (VERCEL_PROJECT_PRODUCTION_URL); NEXT_PUBLIC_SITE_URL permite fijarla a mano
   si se usa un dominio propio. */

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "")

export const site = {
  name: "NexoGym",
  title: "NexoGym · Software de gestión para gimnasios pequeños",
  description:
    "Inscribe clientes sin repetir pasos, registra todos los cobros (también el efectivo) y encuentra cualquier dato en dos clics. Gestión para gimnasios independientes.",
  tagline: "La recepción de tu gimnasio, sin volver a empezar.",
  locale: "es_ES",
  /* Correo al que llegan las solicitudes del botón «Quiero probarlo».
     Aparece en la web pública y en llms.txt. */
  contactEmail: "jaumepros2006@gmail.com",
  author: "Jaume Pros Rivas",
  course: "Proyecto Intermodular · 2.º DAW",
  year: 2026,
  brandColor: "#1f5ed9",
} as const

export const contactHref = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
  "Quiero probar NexoGym"
)}&body=${encodeURIComponent(
  "Hola, llevo un gimnasio y me gustaría probar NexoGym.\n\nNombre del gimnasio:\nPersonas en recepción:\n"
)}`

/* Imagen para Open Graph y X. La genera app/og.png/route.tsx; la ruta lleva
   extensión .png para que el servidor estático la entregue como image/png. */
export const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "NexoGym: inscribe, cobra y encuentra a tus clientes sin volver a empezar. Software de gestión para gimnasios pequeños.",
}
