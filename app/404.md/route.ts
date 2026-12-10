import { markdownResponse, notFoundMarkdown } from "@/lib/llms"

export const dynamic = "force-static"

/* Se exporta como out/404.md. vercel.json lo sirve con código 404 a los
   agentes que piden Markdown en una ruta que no existe. */
export function GET() {
  return markdownResponse(notFoundMarkdown(), "text/markdown")
}
