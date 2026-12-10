import type { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"
import { navLinks } from "@/lib/content"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Página no encontrada · NexoGym",
  description: "Esta dirección no existe. Vuelve a la página principal de NexoGym.",
  robots: { index: false, follow: true },
}

/* Se sirve como 404.html con código 404 real. Explica qué ha pasado y ofrece
   caminos de vuelta, tanto a personas como a agentes de IA. */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28">
        <p className="text-sm font-semibold text-brand">Error 404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Esta página no existe
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          La dirección puede estar mal escrita o el enlace puede ser antiguo. Toda la
          información de NexoGym está en una sola página.
        </p>

        <Link href="/" className={cn(buttonVariants(), "mt-8 h-12 rounded-xl px-6 text-base")}>
          Ir a la página principal
        </Link>

        <h2 className="mt-14 text-base font-semibold">También puedes ir directamente a</h2>
        <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-10 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/llms.txt"
              className="inline-flex min-h-10 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Resumen para agentes de IA (llms.txt)
            </a>
          </li>
          <li>
            <a
              href="/index.md"
              className="inline-flex min-h-10 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              La página principal en Markdown
            </a>
          </li>
        </ul>
      </main>
      <SiteFooter />
    </>
  )
}
