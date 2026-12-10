import {
  ArrowRight,
  Banknote,
  Check,
  Clock,
  CreditCard,
  Info,
  Landmark,
  Plus,
  Search,
  TriangleAlert,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { LogoMark } from "@/components/landing/logo"

/* Piezas de interfaz que reproducen las pantallas del mockup (Fase 04).
   Son ilustraciones: cada una se expone como una sola imagen accesible. */

type Tone = "success" | "warning" | "neutral" | "brand"

function Status({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium whitespace-nowrap ring-1 ring-inset",
        tone === "success" && "bg-success/10 text-success ring-success/25",
        tone === "warning" && "bg-warning/15 text-warning-ink ring-warning/30",
        tone === "neutral" && "bg-muted text-muted-foreground ring-border",
        tone === "brand" && "bg-brand/10 text-brand ring-brand/25"
      )}
    >
      {children}
    </span>
  )
}

function Frame({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xl shadow-black/[0.04] select-none",
        className
      )}
    >
      {children}
    </div>
  )
}

function AppBar({
  active,
  user = "Administración",
}: {
  active: string
  user?: string
}) {
  return (
    <div className="flex items-center gap-5 border-b px-4 py-3 text-[13px]">
      <span className="flex items-center gap-2 font-semibold">
        <LogoMark className="size-5" />
        NexoGym
      </span>
      <div className="hidden items-center gap-4 text-muted-foreground sm:flex">
        {["Inicio", "Clientes", "Cobros", "Ajustes"].map((item) => (
          <span
            key={item}
            className={cn(
              "relative",
              item === active &&
                "font-medium text-foreground after:absolute after:-bottom-[13px] after:left-0 after:h-0.5 after:w-full after:bg-foreground"
            )}
          >
            {item}
          </span>
        ))}
      </div>
      <span className="ml-auto hidden items-center gap-1 rounded-lg bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground md:inline-flex">
        <Plus className="size-3" />
        Nueva inscripción
      </span>
      <span className="ml-auto flex items-center gap-2 text-xs text-muted-foreground md:ml-0">
        <span className="size-5 rounded-full bg-muted ring-1 ring-border" />
        <span className="hidden lg:inline">{user}</span>
      </span>
    </div>
  )
}

/* V1 · Inicio */
export function DashboardMock({ className }: { className?: string }) {
  return (
    <Frame
      className={className}
      label="Pantalla de Inicio de NexoGym: buscador de clientes, tarjetas con altas de hoy, abonos que vencen esta semana y pendientes de pago, el total cobrado hoy desglosado por método y las inscripciones sin terminar."
    >
      <AppBar active="Inicio" />
      <div className="space-y-4 p-4 sm:p-6">
        <div className="flex items-baseline gap-3">
          <p className="text-lg font-semibold tracking-tight">Inicio</p>
          <p className="text-xs text-muted-foreground">Jueves, 26 de noviembre</p>
        </div>

        <div className="flex gap-3">
          <div className="flex flex-1 items-center gap-2 rounded-xl border bg-background px-3 py-2.5 text-[13px] text-muted-foreground">
            <Search className="size-4" />
            Busca un cliente por nombre, DNI o teléfono
          </div>
          <span className="hidden items-center gap-1.5 rounded-xl bg-primary px-4 text-[13px] font-medium text-primary-foreground sm:inline-flex">
            <Plus className="size-3.5" />
            Nueva inscripción
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            ["Altas de hoy", "4"],
            ["Vencen esta semana", "12"],
            ["Pendientes de pago", "3"],
          ].map(([title, value]) => (
            <div key={title} className="rounded-xl border p-3">
              <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
                {title}
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
              <p className="mt-1 hidden items-center gap-1 text-[11px] text-muted-foreground sm:flex">
                Ver lista <ArrowRight className="size-3" />
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
          <div className="rounded-xl border bg-brand-soft p-3">
            <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
              Cobrado hoy
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">486,00 €</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Banknote className="size-3" /> Efectivo 210,00 €
              </span>
              <span className="inline-flex items-center gap-1">
                <CreditCard className="size-3" /> Tarjeta 241,00 €
              </span>
              <span className="inline-flex items-center gap-1">
                <Landmark className="size-3" /> Domiciliación 35,00 €
              </span>
            </div>
          </div>
          <div className="hidden rounded-xl border p-3 sm:block">
            <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
              Solicitudes de anulación
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">1</p>
            <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
              Revisar <ArrowRight className="size-3" />
            </p>
          </div>
        </div>

        <div className="rounded-xl border">
          <div className="flex items-baseline gap-2 border-b px-3 py-2.5">
            <p className="text-[13px] font-semibold">Inscripciones sin terminar (2)</p>
            <p className="hidden text-[11px] text-muted-foreground sm:block">
              Se borran solas a los 7 días
            </p>
          </div>
          {[
            ["Marta Ruiz Pons", "Paso 3 · Abono", "Recepción · hoy, 10:42"],
            ["Jordi Puig Sala", "Paso 2 · Foto", "Administración · ayer, 18:15"],
          ].map(([name, step, by]) => (
            <div
              key={name}
              className="flex items-center gap-3 border-b px-3 py-2.5 text-[12px] last:border-b-0"
            >
              <span className="w-32 font-medium">{name}</span>
              <span className="hidden w-28 text-muted-foreground sm:block">{step}</span>
              <span className="hidden text-muted-foreground md:block">{by}</span>
              <span className="ml-auto rounded-md bg-primary px-2 py-1 text-[11px] font-medium text-primary-foreground">
                Continuar
              </span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

function Stepper({ current }: { current: number }) {
  const steps = ["Datos personales", "Foto", "Abono", "Cobro", "Resumen"]
  return (
    <div className="grid grid-cols-5 gap-2">
      {steps.map((step, i) => {
        const n = i + 1
        const done = n < current
        const active = n === current
        return (
          <div key={step} className="space-y-2">
            <div
              className={cn(
                "h-1 rounded-full",
                done ? "bg-foreground/60" : active ? "bg-brand" : "bg-border"
              )}
            />
            <div className="flex items-center gap-1.5 text-[11px]">
              <span
                className={cn(
                  "grid size-4 shrink-0 place-items-center rounded-full text-[10px] font-semibold",
                  done && "bg-foreground/60 text-background",
                  active && "bg-brand text-brand-foreground",
                  !done && !active && "ring-1 ring-border text-muted-foreground"
                )}
              >
                {done ? <Check className="size-2.5" strokeWidth={3} /> : n}
              </span>
              <span
                className={cn(
                  "hidden truncate lg:block",
                  active ? "font-medium" : "text-muted-foreground"
                )}
              >
                {step}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Field({
  label,
  value,
  className,
  invalid,
}: {
  label: string
  value: string
  className?: string
  invalid?: boolean
}) {
  return (
    <div className={cn("space-y-1", className)}>
      <p className="text-[11px] font-medium">{label}</p>
      <div
        className={cn(
          "flex items-center justify-between rounded-lg border bg-background px-2.5 py-1.5 text-[12px]",
          invalid && "border-warning ring-2 ring-warning/20"
        )}
      >
        {value}
        {invalid && <TriangleAlert className="size-3.5 text-warning-ink" />}
      </div>
    </div>
  )
}

/* V2 + E1 · Paso 1 con DNI ya registrado */
export function EnrollMock({ className }: { className?: string }) {
  return (
    <Frame
      className={className}
      label="Paso 1 de la nueva inscripción: el borrador se ha guardado solo y NexoGym avisa de que ya existe un cliente con ese DNI, con los botones Abrir su ficha y Corregir el DNI."
    >
      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[15px] font-semibold tracking-tight">Nueva inscripción</p>
          <Status tone="success">
            <Check className="size-3" strokeWidth={3} />
            Borrador guardado · 11:02
          </Status>
        </div>
        <Stepper current={1} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Nombre *" value="Núria" />
          <Field label="Apellidos *" value="Soler Puig" />
          <Field label="DNI/NIE *" value="87654321X" invalid />
          <Field label="Teléfono *" value="622 111 222" />
        </div>
        <div className="rounded-xl border-l-4 border-warning bg-warning/10 p-3">
          <p className="flex items-start gap-1.5 text-[12px] font-semibold">
            <TriangleAlert className="mt-px size-3.5 shrink-0 text-warning-ink" />
            Ya existe un cliente con este DNI: Núria Soler Puig (n.º 0201).
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Si es la misma persona, abre su ficha. Si te has equivocado al escribirlo,
            corrígelo.
          </p>
          <div className="mt-2.5 flex gap-2">
            <span className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground">
              Abrir su ficha
            </span>
            <span className="rounded-md border bg-background px-2.5 py-1 text-[11px] font-medium">
              Corregir el DNI
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t bg-muted/50 px-4 py-3 sm:px-5">
        <span className="rounded-md border bg-background px-2.5 py-1 text-[11px] font-medium">
          Guardar y salir
        </span>
        <span className="rounded-md bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground ring-1 ring-border">
          Siguiente: Foto
        </span>
      </div>
    </Frame>
  )
}

/* V3 + V6 · Cobro en efectivo con cambio y confirmación */
export function PaymentMock({ className }: { className?: string }) {
  const methods = [
    { label: "Efectivo", hint: "Anota lo entregado", icon: Banknote, on: true },
    { label: "Tarjeta", hint: "Cobrado en el datáfono", icon: CreditCard },
    { label: "Domiciliación", hint: "Titular e IBAN", icon: Landmark },
    { label: "Cobrar más tarde", hint: "Queda pendiente", icon: Clock },
  ]
  return (
    <Frame
      className={className}
      label="Registro de un cobro de 35 euros en efectivo: el cliente entrega 50 euros, NexoGym calcula 15 euros de cambio y pide confirmar el importe y el método antes de guardar."
    >
      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-semibold tracking-tight">
            Registrar cobro · Laura Gómez Serra
          </p>
          <X className="size-4 text-muted-foreground" />
        </div>
        <div className="rounded-xl border p-3">
          <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
            Importe a cobrar
          </p>
          <p className="mt-0.5 text-2xl font-semibold tabular-nums">35,00 €</p>
          <p className="text-[11px] text-muted-foreground">
            Renovación · Mensual · 26/12/2026 – 25/01/2027
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {methods.map(({ label, hint, icon: Icon, on }) => (
            <div
              key={label}
              className={cn(
                "flex items-start gap-2 rounded-xl border p-2.5",
                on && "border-foreground ring-1 ring-foreground"
              )}
            >
              <Icon className={cn("mt-0.5 size-3.5", !on && "text-muted-foreground")} />
              <div>
                <p className="text-[12px] font-medium">{label}</p>
                <p className="text-[10px] text-muted-foreground">{hint}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 items-end gap-3 rounded-xl border p-3">
          <Field label="Entregado por el cliente" value="50,00 €" />
          <div>
            <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
              Cambio a devolver
            </p>
            <p className="text-2xl font-semibold text-success tabular-nums">15,00 €</p>
          </div>
        </div>
      </div>
      <div className="border-t bg-muted/50 p-4 sm:px-5">
        <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
          Confirmación antes de guardar
        </p>
        <p className="mt-1 text-[12px]">
          Vas a registrar <strong>35,00 € en efectivo</strong> · Renovación Mensual ·
          Laura Gómez Serra
        </p>
        <div className="mt-2.5 flex justify-end gap-2">
          <span className="rounded-md border bg-background px-2.5 py-1 text-[11px] font-medium">
            Corregir
          </span>
          <span className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground">
            Confirmar
          </span>
        </div>
      </div>
    </Frame>
  )
}

/* V7 · Clientes con filtro rápido activo */
export function SearchMock({ className }: { className?: string }) {
  const chips = [
    "Todos",
    "Activos",
    "Vencen esta semana",
    "Vencen este mes",
    "Vencidos",
    "Pendientes de pago",
    "Altas de hoy",
  ]
  const rows: [string, string, string, Tone, string, string][] = [
    ["Pau Ferrer Vidal", "0118", "Trimestral", "success", "Activo", "27/11/2026"],
    ["Núria Soler Puig", "0201", "Mensual", "success", "Activo", "28/11/2026"],
    ["Marc Torres Gil", "0087", "Anual", "success", "Activo", "29/11/2026"],
    ["Sara López Ruiz", "0164", "Mensual", "warning", "Pendiente de pago", "30/11/2026"],
  ]
  return (
    <Frame
      className={className}
      label="Listado de clientes con el filtro rápido Vencen este mes activo: debajo de los filtros se explica qué incluye y la tabla muestra 12 clientes ordenados por la fecha de fin del abono."
    >
      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex items-center gap-2 rounded-xl border bg-background px-3 py-2 text-[12px] text-muted-foreground">
          <Search className="size-3.5" />
          Buscar por nombre, DNI/NIE, teléfono o n.º de cliente
        </div>
        <div className="flex flex-wrap gap-1.5">
          {chips.map((chip) => (
            <span
              key={chip}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px]",
                chip === "Vencen este mes"
                  ? "border-foreground bg-foreground font-medium text-background"
                  : "text-muted-foreground"
              )}
            >
              {chip}
            </span>
          ))}
        </div>
        <p className="flex items-start gap-1.5 rounded-lg bg-brand-soft px-2.5 py-2 text-[11px]">
          <Info className="mt-px size-3.5 shrink-0 text-brand" />
          <span>
            <strong className="font-semibold">Vencen este mes:</strong> abonos activos
            cuya fecha de fin es de este mes y que aún no se han renovado.
          </span>
        </p>
        <p className="text-[11px] text-muted-foreground">
          <span className="font-medium text-foreground">12 clientes</span> · ordenados
          por fin del abono
        </p>
        <div className="overflow-hidden rounded-xl border">
          <div className="grid grid-cols-[1.3fr_1.2fr_1fr] gap-2 bg-muted/60 px-3 py-2 text-[10px] font-medium text-muted-foreground sm:grid-cols-[1.4fr_0.45fr_0.8fr_1.25fr_0.95fr]">
            <span>Nombre y apellidos</span>
            <span className="hidden sm:block">N.º</span>
            <span className="hidden sm:block">Abono</span>
            <span>Estado</span>
            <span className="whitespace-nowrap">Fin del abono ↑</span>
          </div>
          {rows.map(([name, num, type, tone, status, end]) => (
            <div
              key={name}
              className="grid grid-cols-[1.3fr_1.2fr_1fr] items-center gap-2 border-t px-3 py-2 text-[11px] sm:grid-cols-[1.4fr_0.45fr_0.8fr_1.25fr_0.95fr]"
            >
              <span className="font-medium">{name}</span>
              <span className="hidden text-muted-foreground tabular-nums sm:block">{num}</span>
              <span className="hidden text-muted-foreground sm:block">{type}</span>
              <span>
                <Status tone={tone}>{status}</Status>
              </span>
              <span className="tabular-nums">{end}</span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}
