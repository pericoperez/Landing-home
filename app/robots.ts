import type { MetadataRoute } from "next"

import { siteUrl } from "@/lib/site"

export const dynamic = "force-static"

/* Se permite el acceso a buscadores y a los agentes de IA, que pueden leer
   además el resumen en /llms.txt. */
const aiAgents = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiAgents, allow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
