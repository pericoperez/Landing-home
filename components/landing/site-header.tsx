import { buttonVariants } from "@/components/ui/button"
import Link from "next/link"
import { Logo } from "@/components/landing/logo"
import { navLinks } from "@/lib/content"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 px-4 sm:px-6">
        <Link
          href="/#inicio"
          aria-label="NexoGym, volver al inicio"
          className="flex h-16 items-center rounded-md"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Principal"
          className="order-last -mx-2 w-[calc(100%+1rem)] overflow-x-auto md:order-none md:mx-0 md:w-auto"
        >
          <ul className="flex min-w-max justify-between pb-2 md:gap-1 md:pb-0">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex h-9 items-center rounded-lg px-1 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:px-2 sm:text-sm md:px-3"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/#contacto"
          className={cn(buttonVariants(), "ml-auto h-10 rounded-xl px-4")}
        >
          Quiero probarlo
        </Link>
      </div>
    </header>
  )
}
