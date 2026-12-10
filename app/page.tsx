import {
  AppWindow,
  ArrowRight,
  Check,
  Clock,
  Eye,
  GraduationCap,
  IdCard,
  LayoutDashboard,
  LifeBuoy,
  Mail,
  Minus,
  Plus,
  ShieldCheck,
  Tags,
  Target,
  Undo2,
  UserPlus,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import {
  DashboardMock,
  EnrollMock,
  PaymentMock,
  SearchMock,
} from "@/components/landing/mocks"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"
import {
  benefits,
  comparison,
  extraFeatures,
  faqs,
  features,
  heroPoints,
  permissions,
  problems,
  roles,
  stats,
} from "@/lib/content"
import { contactHref, site, siteUrl } from "@/lib/site"
import { cn } from "@/lib/utils"

export default function Home() {
  return (
    <>
      <JsonLd />
      <a
        href="#contenido"
        className="sr-only z-[60] rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <Product />
        <Features />
        <Benefits />
        <Audience />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}

/* ---------- Piezas comunes ---------- */

const ctaPrimary = cn(buttonVariants(), "h-12 gap-2 rounded-xl px-6 text-base")
const ctaSecondary = cn(
  buttonVariants({ variant: "outline" }),
  "h-12 gap-2 rounded-xl px-6 text-base"
)

function SectionHeading({
  id,
  kicker,
  title,
  intro,
  className,
}: {
  id: string
  kicker: string
  title: string
  intro?: string
  className?: string
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="text-sm font-semibold tracking-wide text-brand uppercase">{kicker}</p>
      <h2
        id={id}
        className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
          {intro}
        </p>
      )}
    </div>
  )
}

function IconBadge({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand",
        className
      )}
    >
      <Icon className="size-5" />
    </span>
  )
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)] bg-[size:48px_48px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,var(--brand-soft),transparent)]"
      />

      <div className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-sm font-medium text-muted-foreground shadow-xs">
            <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
            Gestión para gimnasios independientes
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
          >
            Inscribe, cobra y encuentra a tus clientes.{" "}
            <span className="text-brand">Sin volver a empezar.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
            NexoGym es la herramienta de recepción para gimnasios pequeños: inscripciones
            que guardan cada paso, todos los cobros en un solo sitio y filtros que se
            entienden a la primera.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#contacto" className={ctaPrimary}>
              Quiero probarlo
              <ArrowRight aria-hidden="true" />
            </a>
            <a href="#funciones" className={ctaSecondary}>
              Ver las funciones
            </a>
          </div>
          <ul className="mt-8 flex flex-col items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap">
            {heroPoints.map((point) => (
              <li key={point} className="inline-flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-success" strokeWidth={2.5} />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <figure className="mx-auto mt-16 max-w-5xl">
          <DashboardMock />
          <figcaption className="mt-4 text-center text-sm text-muted-foreground">
            Pantalla de Inicio vista por el administrador: lo pendiente de hoy, en un clic.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ---------- Presentación del producto ---------- */

const productPillars: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: AppWindow,
    title: "Qué es",
    text: "Una aplicación web para el ordenador del mostrador, también usable en tablet. Reúne inscripciones, cobros y búsquedas en solo cuatro secciones.",
  },
  {
    icon: Users,
    title: "Para quién es",
    text: "Para gimnasios independientes que gestiona su propietario o un equipo muy pequeño, incluido personal temporal que tiene que aprender rápido.",
  },
  {
    icon: Target,
    title: "Qué resuelve",
    text: "Las inscripciones que hay que repetir, el efectivo apuntado fuera del programa y los datos que existen pero no hay forma de encontrar.",
  },
]

function Product() {
  return (
    <section
      id="producto"
      aria-labelledby="producto-title"
      className="border-t bg-muted/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="producto-title"
          kicker="El producto"
          title="Gestión pensada para el gimnasio de barrio, no para una cadena"
          intro="Los programas actuales están hechos para centros grandes: muchas funciones, menús repetidos y procesos que fallan cuando hay un cliente esperando. NexoGym se queda con lo esencial y lo hace bien."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {productPillars.map(({ icon, title, text }) => (
            <article key={title} className="rounded-2xl border bg-card p-6">
              <IconBadge icon={icon} />
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>

        <ul className="mt-4 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <li key={stat.value} className="bg-card p-6">
              <p className="text-4xl font-semibold tracking-tight tabular-nums">{stat.value}</p>
              <p className="mt-2 leading-snug">{stat.label}</p>
              <p className="mt-3 text-sm text-muted-foreground">{stat.source}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-balance">
              Lo que falla hoy en el software de gestión
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              El problema de los gimnasios pequeños no suele ser que falten funciones, sino
              que las que hay obligan a repetir trabajo, sacan datos del sistema o exigen
              una formación que un equipo reducido no puede permitirse.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {problems.map((problem, i) => (
              <li key={problem.title} className="rounded-2xl border bg-card p-6">
                <span
                  aria-hidden="true"
                  className="text-sm font-semibold text-muted-foreground tabular-nums"
                >
                  0{i + 1}
                </span>
                <h4 className="mt-2 font-semibold">{problem.title}</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  {problem.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------- Características y funcionalidades ---------- */

const featureVisuals = {
  inscripcion: EnrollMock,
  cobros: PaymentMock,
  busqueda: SearchMock,
} as const

const extraIcons: Record<(typeof extraFeatures)[number]["key"], LucideIcon> = {
  inicio: LayoutDashboard,
  ficha: IdCard,
  roles: ShieldCheck,
  anulaciones: Undo2,
  abonos: Tags,
  personal: UserPlus,
}

function Features() {
  return (
    <section id="funciones" aria-labelledby="funciones-title" className="border-t py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="funciones-title"
          kicker="Funciones"
          title="Tres funciones para el día a día de la recepción"
          intro="Cada una resuelve uno de los fallos más habituales del software de gestión. Todas comparten la misma cabecera y los botones siempre están en el mismo sitio."
        />

        <div className="mt-16 space-y-24">
          {features.map((feature, i) => {
            const Visual = featureVisuals[feature.id]
            return (
              <article
                key={feature.id}
                id={feature.id}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div className={cn(i % 2 === 1 && "lg:order-last")}>
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    <span
                      aria-hidden="true"
                      className="grid size-6 place-items-center rounded-full bg-brand text-xs text-brand-foreground"
                    >
                      {i + 1}
                    </span>
                    {feature.kicker}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {feature.text}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {feature.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <Check
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-success"
                          strokeWidth={2.5}
                        />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Visual />
              </article>
            )
          })}
        </div>

        <div className="mt-28">
          <h3 className="text-2xl font-semibold tracking-tight">Y todo lo que las acompaña</h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {extraFeatures.map((feature) => (
              <li key={feature.key} className="flex gap-4 rounded-2xl border p-5">
                <IconBadge icon={extraIcons[feature.key]} />
                <div>
                  <h4 className="font-semibold">{feature.title}</h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                    {feature.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- Beneficios ---------- */

const benefitIcons: Record<(typeof benefits)[number]["key"], LucideIcon> = {
  tiempo: Clock,
  caja: Wallet,
  equipo: LifeBuoy,
  aprender: GraduationCap,
  seguro: ShieldCheck,
  claro: Eye,
}

function Benefits() {
  return (
    <section
      id="beneficios"
      aria-labelledby="beneficios-title"
      className="border-t bg-muted/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="beneficios-title"
          kicker="Beneficios"
          title="Lo que gana tu gimnasio desde el primer día"
          intro="Menos tiempo con el programa y más con los clientes. Y una recepción que funciona aunque el responsable no esté."
        />

        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <li key={benefit.key}>
              <IconBadge icon={benefitIcons[benefit.key]} className="bg-background ring-1 ring-border" />
              <h3 className="mt-4 text-lg font-semibold">{benefit.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{benefit.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 overflow-hidden rounded-2xl border bg-card">
          <table className="w-full text-left">
            <caption className="border-b px-5 py-4 text-left text-lg font-semibold sm:px-6">
              Antes y con NexoGym
            </caption>
            <thead className="bg-muted/60 text-sm">
              <tr>
                <th scope="col" className="w-1/2 px-4 py-3 font-medium text-muted-foreground sm:px-6">
                  Antes
                </th>
                <th scope="col" className="w-1/2 px-4 py-3 font-medium text-brand sm:px-6">
                  Con NexoGym
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.before} className="border-t align-top">
                  <td className="px-4 py-4 sm:px-6">
                    <span className="flex gap-2 sm:gap-3 text-muted-foreground">
                      <X aria-hidden="true" className="mt-1 size-4 shrink-0" />
                      {row.before}
                    </span>
                  </td>
                  <td className="px-4 py-4 sm:px-6">
                    <span className="flex gap-2 sm:gap-3">
                      <Check
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-success"
                        strokeWidth={2.5}
                      />
                      {row.after}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* ---------- Para quién ---------- */

function Audience() {
  return (
    <section id="para-quien" aria-labelledby="para-quien-title" className="border-t py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="para-quien-title"
          kicker="Para quién"
          title="Para quien dirige el gimnasio y para quien atiende la recepción"
          intro="Dos roles con permisos claros: el equipo atiende a los clientes y la caja queda en manos de quien debe."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {roles.map((person) => (
            <article key={person.key} className="rounded-2xl border bg-card p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-12 place-items-center rounded-full text-lg font-semibold",
                    person.key === "admin"
                      ? "bg-brand text-brand-foreground"
                      : "bg-brand-soft text-brand"
                  )}
                >
                  {person.name[0]}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{person.name}</h3>
                  <p className="text-sm text-muted-foreground">{person.role}</p>
                </div>
              </div>
              <p className="mt-5 leading-relaxed">{person.text}</p>
              <p className="mt-4 rounded-xl bg-muted/70 px-4 py-3 text-[15px] leading-relaxed">
                <span className="font-semibold">Qué quiere conseguir: </span>
                {person.goal}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-4 overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full min-w-[34rem] text-left">
            <caption className="border-b px-5 py-4 text-left text-lg font-semibold sm:px-6">
              Qué puede hacer cada rol
            </caption>
            <thead className="bg-muted/60 text-sm">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium text-muted-foreground sm:px-6">
                  Acción
                </th>
                <th scope="col" className="px-5 py-3 font-medium text-muted-foreground">
                  Administrador
                </th>
                <th scope="col" className="px-5 py-3 font-medium text-muted-foreground">
                  Empleado
                </th>
              </tr>
            </thead>
            <tbody>
              {permissions.map((row) => (
                <tr key={row.action} className="border-t">
                  <th scope="row" className="px-5 py-3.5 font-normal sm:px-6">
                    {row.action}
                  </th>
                  <td className="px-5 py-3.5">
                    <Permission
                      allowed={row.admin}
                      note={"adminNote" in row ? row.adminNote : undefined}
                    />
                  </td>
                  <td className="px-5 py-3.5">
                    <Permission allowed={row.employee} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function Permission({ allowed, note }: { allowed: boolean; note?: string }) {
  if (note) {
    return <span className="text-sm text-muted-foreground">{note}</span>
  }
  return allowed ? (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
      <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
      Sí
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
      <Minus aria-hidden="true" className="size-4" />
      No
    </span>
  )
}

/* ---------- Preguntas frecuentes ---------- */

function Faq() {
  return (
    <section
      id="preguntas"
      aria-labelledby="preguntas-title"
      className="border-t bg-muted/40 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading
          id="preguntas-title"
          kicker="Preguntas frecuentes"
          title="Lo que suelen preguntar los gimnasios"
          intro="Respuestas cortas sobre qué hace NexoGym, para quién es y qué queda para más adelante."
        />
        <div className="divide-y overflow-hidden rounded-2xl border bg-card">
          {faqs.map((faq, i) => (
            <details key={faq.q} open={i === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium hover:bg-muted/50 sm:px-6 [&::-webkit-details-marker]:hidden">
                <h3>{faq.q}</h3>
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted-foreground sm:px-6">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Llamada a la acción ---------- */

function FinalCta() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-3xl bg-foreground px-6 py-16 text-background sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_80%_at_100%_0%,color-mix(in_oklch,var(--brand)_55%,transparent),transparent)]"
        />
        <div className="max-w-2xl">
          <h2
            id="contacto-title"
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            ¿Llevas un gimnasio pequeño? Pruébalo antes que nadie.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-background/80">
            NexoGym está en fase de diseño. Escríbenos y te enseñaremos el prototipo
            navegable en cuanto esté listo, para que lo pruebes con tu forma de trabajar.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={contactHref}
              className={cn(
                buttonVariants(),
                "h-12 gap-2 rounded-xl bg-background px-6 text-base text-foreground hover:bg-background/90"
              )}
            >
              <Mail aria-hidden="true" />
              Quiero probarlo
            </a>
            <a
              href="#preguntas"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 rounded-xl border-background/30 bg-transparent px-6 text-base text-background hover:bg-background/10 hover:text-background"
              )}
            >
              Leer las preguntas frecuentes
            </a>
          </div>
          <p className="mt-6 text-sm text-background/70">
            Sin compromiso: solo te escribiremos para enseñarte NexoGym.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ---------- Datos estructurados ---------- */

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: site.name,
        description: site.description,
        inLanguage: "es-ES",
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: `${siteUrl}/`,
        name: site.title,
        description: site.description,
        inLanguage: "es-ES",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#app` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#app`,
        name: site.name,
        description: site.description,
        url: `${siteUrl}/`,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Software de gestión para gimnasios",
        operatingSystem: "Web",
        inLanguage: "es-ES",
        featureList: [
          ...features.map((f) => `${f.kicker}: ${f.title}`),
          ...extraFeatures.map((f) => f.title),
        ],
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Gimnasios pequeños e independientes",
        },
        creator: { "@type": "Person", name: site.author },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#preguntas`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
