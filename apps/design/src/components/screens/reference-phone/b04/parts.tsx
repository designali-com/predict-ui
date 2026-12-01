"use client"

import * as React from "react"

import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { DialMarker, DialRing } from "@workspace/ui/predict/app/body-hero"
import { ProfileTopBar } from "@workspace/ui/predict/app/care"
import { StatusChip } from "@workspace/ui/predict/app/clinician"
import { ShareSwitch } from "@workspace/ui/predict/app/family"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { SurfaceCard, SurfaceCardTitle } from "@workspace/ui/predict/app/surface-card"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"
import { MenuDock } from "../../app-map/b03/parts"
import { TodayDock } from "../../today/b01/parts"

// Shared parts of reference phone batch 04 (Figma "Reference layouts > Phone
// views"): the page with the back button and Rohan's photo, the week dial,
// the glow cards with their headings, setting rows and the centred notices.

export const B04_ASSETS = {
  /** The grey portrait on the Suresh card (57px). */
  suresh: "/app/reference-phone/b04/avatar-suresh.png",
  /** Small portraits on the family chips. */
  man: "/app/reference-phone/b04/avatar-man.png",
  woman: "/app/reference-phone/b04/avatar-woman.png",
} as const

/* ------------------------------------------------------------------------ */
/* Page                                                                     */
/* ------------------------------------------------------------------------ */

type DockKind = "twin-menu" | "today-menu" | "today" | "none"

function PageDock({ dock }: { dock: DockKind }) {
  if (dock === "twin-menu") return <MenuDock />
  if (dock === "today-menu") return <TodayDock menuOpen />
  if (dock === "today") return <AppDock active="today" />
  return null
}

/**
 * A phone page: the violet backdrop, the back button with Rohan's photo (or
 * any `header`), the content, and the dock.
 */
export function PhonePage({
  dock,
  backdrop = "fade",
  header,
  children,
}: {
  dock: DockKind
  backdrop?: "glow" | "fade"
  header?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant={backdrop} />
      {header ?? <ProfileTopBar name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />}
      {children}
      <PageDock dock={dock} />
    </Screen>
  )
}

/** Content laid out from y = 151 with the 10.5px side margins of the cards. */
export function CardStack({ top = 151, className, ...props }: React.ComponentProps<"div"> & { top?: number }) {
  return (
    <div
      className={cn("absolute inset-x-[10.5px] z-10 flex flex-col gap-3", className)}
      style={{ top }}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------------ */
/* Cards                                                                    */
/* ------------------------------------------------------------------------ */

/** "PREDICT / Card": lavender at 20% with the violet inner glow, 40px corners. */
export function GlowCard({ className, ...props }: React.ComponentProps<typeof SurfaceCard>) {
  return <SurfaceCard tone="glow" padding="none" className={cn("w-full", className)} {...props} />
}

/** Card heading: 21px title over a short line ("Trial result / Before and after."). */
export function CardHead({
  title,
  description,
  small = false,
  className,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  /** 10px line instead of 12px (Reminders, Resting heart rate). */
  small?: boolean
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <SurfaceCardTitle>{title}</SurfaceCardTitle>
      {description ? (
        <p className={cn("leading-none text-foreground", small ? "text-[10px]" : "text-xs")}>{description}</p>
      ) : null}
    </div>
  )
}

/** A row with a lavender icon tile, its status in grey and a chevron ("Standard  On  ›"). */
export type IconRowItem = { icon: React.ReactNode; title: string; meta: string }

export function IconRows({ rows }: { rows: IconRowItem[] }) {
  return (
    <ListGroup className="gap-[11px]">
      {rows.map((row) => (
        <ListRow key={row.title} leading={<IconTile>{row.icon}</IconTile>} title={row.title} meta={row.meta} />
      ))}
    </ListGroup>
  )
}

/** Setting switches, one per line ("Morning brief  ●"). */
export function SwitchRows({ rows }: { rows: { label: string; on: boolean }[] }) {
  return (
    <div role="group" className="flex flex-col gap-3.5">
      {rows.map((row) => (
        <ShareSwitch key={row.label} label={row.label} defaultChecked={row.on} className="px-3" />
      ))}
    </div>
  )
}

/** "Vitamin D   31 to 38  (Up)": a before / after reading with its trend chip. */
export function TrendRow({
  title,
  value,
  trend,
}: {
  title: string
  value: string
  trend: "Up" | "Same" | "Down"
}) {
  return (
    <div role="listitem" className="flex w-full items-center gap-2.5 px-3 py-3.5">
      <span className="min-w-0 flex-1 text-base leading-none font-medium text-foreground">{title}</span>
      <span className="shrink-0 text-[15px] leading-none whitespace-nowrap text-subtle">{value}</span>
      <StatusChip
        className={cn(
          trend === "Up" && "text-[#268c59] dark:text-emerald-400",
          trend === "Same" && "text-warning",
          trend === "Down" && "text-danger"
        )}
      >
        {trend}
      </StatusChip>
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Week dial                                                                */
/* ------------------------------------------------------------------------ */

/** The days on the ring: Wednesday at the top on lavender, the rest white. */
const WEEK = [
  { label: "S", step: -3.45 },
  { label: "M", step: -2.25 },
  { label: "T", step: -1.14 },
  { label: "W", step: 0 },
  { label: "T", step: 1.14 },
  { label: "F", step: 2.36 },
  { label: "S", step: 3.45 },
] as const

/** The Today dial ring with the week on it, without the body. */
export function WeekDial() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <DialRing />
      {WEEK.map((day, index) => (
        <DialMarker
          key={index}
          step={day.step}
          className={cn(
            "flex size-8 items-center justify-center rounded-full text-[10.5px] leading-none text-foreground",
            day.step === 0 ? "bg-lavender" : "border border-[#e2e2e2] bg-background dark:border-white/15"
          )}
        >
          {day.label}
        </DialMarker>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Notices                                                                  */
/* ------------------------------------------------------------------------ */

/**
 * The centred notice under the dial: a 120px lavender disc with the icon, the
 * headline, one line, and its actions ("Recovery mode is on").
 */
export function CenterNotice({
  icon,
  title,
  description,
  primary,
  secondary,
}: {
  icon: React.ReactNode
  title: string
  description: string
  primary: string
  secondary?: string
}) {
  return (
    <section className="absolute inset-x-0 top-[175px] z-10 flex flex-col items-center gap-4 px-2.5 pt-[108px] pb-6">
      <div className="flex w-full flex-col items-center gap-3.5 text-center">
        <span className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:text-primary">
          {icon}
        </span>
        <h1 className="text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
        <p className="text-base leading-[22px] text-subtle">{description}</p>
      </div>
      <PredictButton className="w-[290px]">{primary}</PredictButton>
      {secondary ? (
        <PredictButton variant="accent" className="w-[290px] text-sm leading-5">
          {secondary}
        </PredictButton>
      ) : null}
    </section>
  )
}
