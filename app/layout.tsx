import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"

import "./globals.css"
import { ogImage, site, siteUrl } from "@/lib/site"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "optional" })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author }],
  creator: site.author,
  category: "software",
  keywords: [
    "software de gestión para gimnasios",
    "programa para gimnasios pequeños",
    "gestión de socios",
    "inscripción de clientes",
    "cobros en efectivo",
    "gimnasio independiente",
  ],
  alternates: {
    canonical: "/",
    languages: { "es-ES": "/" },
    types: { "text/markdown": "/index.md", "text/plain": "/llms.txt" },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
  },
  icons: { apple: "/apple-touch-icon.png" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} font-sans antialiased`}>
      <body>{children}</body>
    </html>
  )
}
