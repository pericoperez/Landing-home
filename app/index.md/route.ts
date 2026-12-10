import { llmsFullTxt, markdownResponse } from "@/lib/llms"

export const dynamic = "force-static"

/* La home en Markdown. Se sirve en /index.md y también en / cuando un agente
   pide `Accept: text/markdown` (reescritura en vercel.json). */
export function GET() {
  return markdownResponse(llmsFullTxt(), "text/markdown")
}
