import { cn } from "@/lib/utils"

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("size-7 shrink-0", className)}
    >
      <rect width="32" height="32" rx="9" className="fill-brand" />
      <circle
        cx="12.5"
        cy="16"
        r="5.5"
        fill="none"
        strokeWidth="2.6"
        className="stroke-brand-foreground"
      />
      <circle
        cx="19.5"
        cy="16"
        r="5.5"
        fill="none"
        strokeWidth="2.6"
        className="stroke-brand-foreground/70"
      />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-base font-semibold tracking-tight",
        className
      )}
    >
      <LogoMark />
      NexoGym
    </span>
  )
}
