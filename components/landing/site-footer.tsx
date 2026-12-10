import { Logo } from "@/components/landing/logo"
import { site } from "@/lib/site"

const columns = [
  {
    title: "Producto",
    links: [
      { href: "/#producto", label: "Qué es NexoGym" },
      { href: "/#funciones", label: "Funciones" },
      { href: "/#beneficios", label: "Beneficios" },
      { href: "/#para-quien", label: "Para quién" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { href: "/#preguntas", label: "Preguntas frecuentes" },
      { href: "/#contacto", label: "Quiero probarlo" },
      { href: "/llms.txt", label: "Resumen para agentes de IA" },
      { href: "/index.md", label: "Esta página en Markdown" },
      { href: "/sitemap.xml", label: "Mapa del sitio" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.6fr_1fr_1fr]">
        <div className="max-w-sm space-y-4">
          <Logo />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Software de gestión para gimnasios pequeños e independientes: inscripciones,
            cobros y búsquedas en una herramienta que se aprende sin formación.
          </p>
          <p className="text-sm text-muted-foreground">
            {site.course} · Diseño y desarrollo de {site.author}.
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-sm font-semibold">{column.title}</h2>
            <ul className="mt-3 space-y-1">
              {column.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-8 items-center rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t">
        <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted-foreground sm:px-6">
          © {site.year} {site.name} · {site.author}. Proyecto académico en fase de diseño.
        </p>
      </div>
    </footer>
  )
}
