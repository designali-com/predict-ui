"use client"

import * as React from "react"
import {
  ActivityIcon,
  CalendarIcon,
  HeartIcon as DockHeartIcon,
  PlusIcon,
  SparkleIcon,
  UserIcon as DockUserIcon,
  FileTextIcon,
  HeartIcon,
  ShieldIcon,
  UserIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { AppField, AppFieldLabel, AppInput } from "@workspace/ui/predict/app/app-field"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { ShareSwitch } from "@workspace/ui/predict/app/family"
import { AppChip } from "@workspace/ui/predict/app/indicators"
import { AppGlassBar } from "@workspace/ui/predict/app/app-glass"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import {
  SurfaceCard,
  SurfaceCardDescription,
  SurfaceCardEyebrow,
  SurfaceCardTitle,
} from "@workspace/ui/predict/app/surface-card"

import { DesktopScreen } from "../../desktop-screen"

// Shared parts of the "Reference layouts > Desktop views" frames in batch b05
// (adapted from the b02 batch's parts):
// the violet top navigation, the bottom violet fade, the page title block and
// the lavender cards every screen is built from.

/* ------------------------------------------------------------------------ */
/* Page chrome                                                              */
/* ------------------------------------------------------------------------ */

type NavTab = "today" | "body" | "reports" | "plans" | "family" | "care" | "you"

const NAV_TABS: { value: NavTab; label: string; Icon: LucideIcon }[] = [
  { value: "today", label: "Today", Icon: ActivityIcon },
  { value: "body", label: "Body", Icon: HeartIcon },
  { value: "reports", label: "Reports", Icon: FileTextIcon },
  { value: "plans", label: "Plans", Icon: CalendarIcon },
  { value: "family", label: "Family", Icon: UsersIcon },
  { value: "care", label: "Care", Icon: ShieldIcon },
  { value: "you", label: "You", Icon: UserIcon },
]

/** The 64px violet glass bar across the top: the Predict wordmark and seven sections. */
export function DesktopTopNav({ active = "today" }: { active?: NavTab }) {
  const [current, setCurrent] = React.useState<NavTab>(active)
  return (
    <nav
      aria-label="Main"
      data-glass-host=""
      className="absolute top-[43px] left-[47px] z-20 flex h-16 w-[1826px] items-center justify-between gap-6 rounded-full bg-brand px-6 py-2 text-white"
    >
      <GlassLayer material="tinted" />
      <span className="relative text-2xl leading-none font-medium">Predict</span>
      <span aria-hidden className="w-2.5" />
      {NAV_TABS.map(({ value, label, Icon }) => {
        const selected = value === current
        return (
          <PredictButton
            key={value}
            variant={selected ? "accent" : "ghost"}
            size="md"
            aria-current={selected ? "page" : undefined}
            onClick={() => setCurrent(value)}
            className={cn(
              "w-[140px] gap-3 text-base",
              selected ? "font-medium text-brand" : "text-white hover:bg-white/10"
            )}
          >
            <Icon className="size-5" />
            {label}
          </PredictButton>
        )
      })}
    </nav>
  )
}

/** A desktop page: the white canvas, the 289px violet fade at the bottom and the top navigation. */
export function DesktopPage({
  nav = true,
  className,
  children,
}: {
  nav?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <DesktopScreen className={className}>
      <VioletBackdrop variant="fade" fadeHeight={289} className="mix-blend-multiply dark:mix-blend-normal" />
      {nav ? <DesktopTopNav /> : null}
      {children}
    </DesktopScreen>
  )
}

/** 40px page title. */
export function DesktopTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      className={cn("w-full text-center text-[40px] leading-[46px] font-medium text-foreground", className)}
      {...props}
    />
  )
}

/** 17px grey line under the title. */
export function DesktopLead({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("w-full text-center text-[17px] leading-none text-subtle", className)} {...props} />
}

/**
 * The two-column layout: title and lead across the full width, then a 1006px
 * main column and a 514px side column, 28px apart.
 */
export function SplitLayout({
  title,
  lead,
  side,
  children,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  side?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col items-start gap-6 pb-6">
      <DesktopTitle>{title}</DesktopTitle>
      {lead ? <DesktopLead>{lead}</DesktopLead> : null}
      <div className="flex w-full items-start gap-7">
        <div className="flex w-[1006px] shrink-0 flex-col items-start gap-5">{children}</div>
        {side ? <aside className="flex w-[514px] shrink-0 flex-col items-start gap-4">{side}</aside> : null}
      </div>
    </main>
  )
}

/** The narrow centred layout (600px) of the Start screens. `top` is where it starts. */
export function CenterLayout({
  top,
  title,
  lead,
  note,
  children,
}: {
  top: number
  title?: React.ReactNode
  lead?: React.ReactNode
  note?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <main
      className="absolute left-[660px] flex w-[600px] flex-col items-center gap-6 pb-6"
      style={{ top }}
    >
      {title ? <DesktopTitle>{title}</DesktopTitle> : null}
      {lead ? <DesktopLead>{lead}</DesktopLead> : null}
      <div className="flex w-full flex-col items-center gap-7">
        <div className="flex w-full flex-col items-center gap-5">{children}</div>
        {note}
      </div>
    </main>
  )
}

/* ------------------------------------------------------------------------ */
/* Cards                                                                    */
/* ------------------------------------------------------------------------ */

/** "Good to know": a lavender card with a violet heading and one line. */
export function GoodToKnow({
  children,
  center = false,
}: {
  children: React.ReactNode
  center?: boolean
}) {
  return (
    <SurfaceCard tone="lavender" className={cn("w-full gap-1.5", center && "items-center")}>
      <SurfaceCardEyebrow className="text-[15px] leading-none">Good to know</SurfaceCardEyebrow>
      <SurfaceCardDescription className="w-full">{children}</SurfaceCardDescription>
    </SurfaceCard>
  )
}

/** A lavender card with a 17px title and a grey line ("Breakfast", "Paneer bhurji, 28 g protein"). */
export function TextCard({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full gap-1 p-[18px]">
      <SurfaceCardTitle size="sm" className="text-[17px] leading-none">
        {title}
      </SurfaceCardTitle>
      <SurfaceCardDescription className="text-subtle">{children}</SurfaceCardDescription>
    </SurfaceCard>
  )
}

export type RowItem = {
  icon: React.ReactNode
  title: React.ReactNode
  meta: React.ReactNode
}

/** A lavender card of rows: icon tile, title, grey meta and a chevron, hairlines between. */
export function RowsCard({ rows, label }: { rows: RowItem[]; label: string }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
      <ListGroup divided aria-label={label}>
        {rows.map((row, index) => (
          <ListRow
            key={index}
            leading={<IconTile>{row.icon}</IconTile>}
            title={row.title}
            meta={row.meta}
          />
        ))}
      </ListGroup>
    </SurfaceCard>
  )
}

/** A labelled field: 13px label over a tinted 16px-radius box. */
export function DesktopField({
  label,
  placeholder,
  center = false,
  inputMode,
}: {
  label: string
  placeholder: string
  center?: boolean
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"]
}) {
  return (
    <AppField className={cn("gap-1.5", center && "items-center")}>
      <AppFieldLabel className="ps-0">{label}</AppFieldLabel>
      <AppInput
        placeholder={placeholder}
        inputMode={inputMode}
        className="h-[52px] rounded-2xl border-border bg-tint px-4 text-base"
      />
    </AppField>
  )
}

/** The violet main action, sized to its label. */
export function PrimaryAction(props: React.ComponentProps<typeof PredictButton>) {
  return <PredictButton variant="primary" size="lg" className="px-6" {...props} />
}

/** The lavender second action ("Not now"). */
export function SecondaryAction({ className, ...props }: React.ComponentProps<typeof PredictButton>) {
  return <PredictButton variant="accent" size="lg" className={cn("px-6 text-sm", className)} {...props} />
}

/* ------------------------------------------------------------------------ */
/* b05 additions                                                            */
/* ------------------------------------------------------------------------ */

export type SwitchItem = { label: string; defaultChecked?: boolean }

/** A lavender card of on/off settings with hairlines between ("Night alerts ◯"). */
export function SwitchesCard({ items, label }: { items: SwitchItem[]; label: string }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
      <div role="group" aria-label={label} className="flex flex-col divide-y divide-border">
        {items.map((item) => (
          <div key={item.label} className="px-3 py-1.5">
            <ShareSwitch label={item.label} defaultChecked={item.defaultChecked} />
          </div>
        ))}
      </div>
    </SurfaceCard>
  )
}

/**
 * A centred status in the main column: a 120px lavender circle with an icon,
 * a 28px title and a grey line ("Listening", "You are booked").
 */
export function StatusHero({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode
  title: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="flex w-full flex-col items-center gap-3.5 pt-[74px] text-center">
      <IconTile className="size-[120px] rounded-[60px] [&_svg]:size-[52px] [&_svg]:stroke-[1.25]">{icon}</IconTile>
      <h1 className="text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
      {children ? <p className="text-base leading-[22px] text-subtle">{children}</p> : null}
    </div>
  )
}

/** The full-width main column used by the status screens (no side column). */
export function StatusLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col items-start gap-5 pb-6">
      {children}
    </main>
  )
}

/** A row of actions under a card. */
export function ActionRow({ children }: { children: React.ReactNode }) {
  return <div className="flex items-start gap-3">{children}</div>
}

/** A progress ring with a big value in the middle ("5.5k avg steps"). */
export function ProgressRing({
  value,
  max,
  label,
  caption,
  size = 240,
  stroke = 14,
}: {
  value: number
  max: number
  label: React.ReactNode
  caption: React.ReactNode
  size?: number
  stroke?: number
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const fraction = Math.min(1, Math.max(0, value / max))
  return (
    <div
      role="img"
      aria-label={`${value.toLocaleString()} of ${max.toLocaleString()}`}
      className="relative shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${c * fraction} ${c}`}
          className="text-brand dark:text-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span className="text-[58px] leading-none font-medium text-foreground tabular-nums">{label}</span>
        <span className="text-sm leading-none text-subtle">{caption}</span>
      </div>
    </div>
  )
}

/** The 28px green status chip ("2nd place"). */
export function SuccessChip({ children }: { children: React.ReactNode }) {
  return (
    <AppChip size="sm" className="font-normal text-[#268c59] shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:text-[#5fd39a]">
      {children}
    </AppChip>
  )
}

const DOCK_ITEMS = [
  { label: "Today", Icon: ActivityIcon },
  { label: "Body", Icon: DockHeartIcon },
  { label: "Log", Icon: PlusIcon },
  { label: "You", Icon: DockUserIcon },
] as const

/** The small glass dock at the bottom centre: four sections and Ask PREDICT. */
export function DesktopDock() {
  return (
    <nav
      aria-label="Quick"
      className="absolute bottom-[41px] left-1/2 z-20 -translate-x-1/2"
    >
      <AppGlassBar className="flex h-[60px] items-center gap-1.5 bg-white/90 px-2 dark:bg-white/10">
        {DOCK_ITEMS.map(({ label, Icon }) => (
          <PredictButton
            key={label}
            variant="ghost"
            size="icon-lg"
            aria-label={label}
            className="relative size-[60px] text-brand dark:text-primary"
          >
            <Icon className="size-[22px]" />
          </PredictButton>
        ))}
        <PredictButton variant="primary" size="icon-lg" aria-label="Ask PREDICT" className="h-12 w-[60px]">
          <SparkleIcon className="size-5" />
        </PredictButton>
      </AppGlassBar>
    </nav>
  )
}
