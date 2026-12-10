/* Versiones en Markdown de la home para agentes de IA (convención llms.txt). */
import {
  benefits,
  comparison,
  extraFeatures,
  faqs,
  features,
  permissions,
  problems,
  roles,
  stats,
} from "@/lib/content"
import { site, siteUrl } from "@/lib/site"

const summary = `> ${site.name} es una aplicación web de gestión para gimnasios pequeños e independientes, gestionados por una persona o por un equipo muy reducido. Resuelve tres tareas de recepción: inscribir y dar de baja clientes sin repetir pasos, registrar cobros con cualquier método (también el efectivo) y encontrar cualquier dato con filtros rápidos.`

const facts = `- Idioma: español de España.
- Usuarios: el propietario o gerente del gimnasio (rol administrador) y el personal de recepción, también temporal (rol empleado).
- Menú de cuatro secciones (Inicio, Clientes, Cobros y Ajustes); cualquier pantalla está a dos clics como máximo.
- Estado: proyecto académico (${site.course}) de ${site.author}, en fase de diseño; el siguiente paso es el prototipo navegable.
- Contacto para probarlo: ${site.contactEmail}`

export function llmsTxt() {
  return `# ${site.name}

${summary}

${facts}

## Página principal

- [Qué es NexoGym](${siteUrl}/#producto): qué es, para quién está pensado y qué problema resuelve.
- [Funciones](${siteUrl}/#funciones): inscripción guiada con borradores, cobros con cualquier método y búsqueda con filtros rápidos.
- [Beneficios](${siteUrl}/#beneficios): qué gana un gimnasio pequeño frente a su forma de trabajar actual.
- [Para quién](${siteUrl}/#para-quien): los dos roles y sus permisos.
- [Preguntas frecuentes](${siteUrl}/#preguntas): respuestas breves sobre el producto y su alcance.
- [Quiero probarlo](${siteUrl}/#contacto): cómo pedir acceso.

## Opcional

- [Contenido completo en Markdown](${siteUrl}/llms-full.txt): toda la información de la home en un solo documento.
- [Mapa del sitio](${siteUrl}/sitemap.xml)
`
}

export function llmsFullTxt() {
  const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n")
  return `# ${site.name}: ${site.tagline}

${summary}

${facts}

## Qué es y qué problema resuelve

${list(stats.map((s) => `**${s.value}** ${s.label} (fuente: ${s.source}).`))}

Problemas que se repiten hoy en la recepción de un gimnasio pequeño:

${list(problems.map((p) => `**${p.title}.** ${p.text}`))}

## Funciones principales

${features
  .map(
    (f) => `### ${f.title} (${f.kicker})

${f.text}

${list(f.points)}`
  )
  .join("\n\n")}

### Otras funciones

${list(extraFeatures.map((f) => `**${f.title}.** ${f.text}`))}

## Beneficios

${list(benefits.map((b) => `**${b.title}.** ${b.text}`))}

### Antes y con NexoGym

| Antes | Con NexoGym |
| --- | --- |
${comparison.map((c) => `| ${c.before} | ${c.after} |`).join("\n")}

## Para quién

${roles.map((r) => `### ${r.name}, ${r.role}\n\n${r.text} Objetivo: ${r.goal}`).join("\n\n")}

### Permisos por rol

| Acción | Administrador | Empleado |
| --- | --- | --- |
${permissions
  .map(
    (p) =>
      `| ${p.action} | ${"adminNote" in p ? p.adminNote : p.admin ? "Sí" : "No"} | ${p.employee ? "Sí" : "No"} |`
  )
  .join("\n")}

## Preguntas frecuentes

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Contacto

Para probar ${site.name}, escribe a ${site.contactEmail}. Página principal: ${siteUrl}/
`
}

export function markdownResponse(
  body: string,
  type: "text/plain" | "text/markdown" = "text/plain"
) {
  return new Response(body, {
    headers: { "Content-Type": `${type}; charset=utf-8` },
  })
}
