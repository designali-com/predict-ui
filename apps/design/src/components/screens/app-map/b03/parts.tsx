"use client"

import * as React from "react"
import { Droplet } from "lucide-react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"
import { BackButton, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { AppSheet, AppSheetDescription, AppSheetTitle } from "@workspace/ui/predict/app/app-sheet"
import { GridIcon, PredictMark, TodayIcon, TwinIcon } from "@workspace/ui/predict/app/icons"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile, PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of app-map batch b03 (Figma "Phone app map · flows, actions,
// gaps"): the Twin / Plans page with the glass panel, the lavender facts, the
// glucose pages with their line charts, and the white sheet over a black page.

/* -------------------------------------------------------------------------- */
/* Dock                                                                        */
/* -------------------------------------------------------------------------- */

/**
 * The dock with the everything menu open: a violet disc in the glass circle,
 * Twin in a lavender pill between it and Ask PREDICT.
 */
export function MenuDock() {
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle aria-label="Everything" aria-current="page" className="bg-white/90 dark:bg-white/10">
        <span
          data-glass-host=""
          className="relative flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
        >
          <GlassLayer material="tinted" />
          <GridIcon className="relative text-white" />
        </span>
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        <button
          type="button"
          aria-label="Today"
          className="flex h-10 items-center justify-center rounded-full px-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <TodayIcon />
        </button>
        <button
          type="button"
          aria-label="Twin"
          className="flex h-12 w-[110px] items-center justify-center gap-1 rounded-full bg-lavender px-[18px] text-base leading-6 text-foreground shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:bg-white/12"
        >
          <span>Twin</span>
          <TwinIcon />
        </button>
      </AppGlassBar>

      <AppGlassCircle aria-label="Ask PREDICT" className="bg-white/90 dark:bg-white/10">
        <PredictMark className="h-[20px] w-[18px] text-foreground" />
      </AppGlassCircle>
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/* Twin / Plans page with the glass panel                                      */
/* -------------------------------------------------------------------------- */

/**
 * The page behind the panel: the violet band at the bottom, the back button
 * and Rohan's photo at the top, and the dock (Twin selected, or the menu open).
 */
export function PanelScene({
  dock = "twin",
  className,
  children,
}: {
  dock?: "twin" | "menu"
  className?: string
  children: React.ReactNode
}) {
  return (
    <Screen className={className}>
      <VioletBackdrop variant="fade" fadeHeight={100} />
      <BackButton className="absolute top-[61px] left-[39px] z-20" />
      <PersonAvatar
        name="Rohan"
        src={APP_ASSETS.avatarRohan}
        size="lg"
        className="absolute top-[51px] right-[47px] z-20"
      />
      {children}
      {dock === "twin" ? <AppDock active="twin" /> : <MenuDock />}
    </Screen>
  )
}

/**
 * The 381px glass panel: a 21px title and a 12px line, then its content.
 * `top` is its top edge in the 874px screen.
 */
export function GlassPanel({
  title,
  description,
  top,
  height,
  spread = false,
  children,
}: {
  title: string
  description: string
  top: number
  height?: number
  /** Push the content apart to fill `height` (header, facts, action). */
  spread?: boolean
  children: React.ReactNode
}) {
  return (
    <GlassCard
      tint={0.55}
      aria-label={title}
      className={cn(
        "absolute left-1/2 flex w-[381px] -translate-x-1/2 flex-col items-stretch rounded-[40px] bg-lavender/20 px-[23px] py-[30px] shadow-surface",
        spread ? "justify-between" : "gap-10"
      )}
      style={{ top, height }}
    >
      <header className="flex flex-col gap-3 px-[7px]">
        <h1 className="text-[21px] leading-6 font-normal text-foreground">{title}</h1>
        <p className="text-xs leading-none text-foreground">{description}</p>
      </header>
      {children}
    </GlassCard>
  )
}

/** A lavender fact: a 17px title and a grey line ("Name and date / Match your booking."). */
export function FactCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <SurfaceCard tone="lavender" radius="md" padding="none" className="w-full gap-1 p-[18px] shadow-none">
      <h2 className="text-[17px] leading-none font-medium text-foreground">{title}</h2>
      <p className="text-sm leading-5 text-subtle">{children}</p>
    </SurfaceCard>
  )
}

/** "Good to know": a violet heading over a line of text, on lavender. */
export function GoodToKnow({
  radius = "md",
  glow = false,
  children,
}: {
  radius?: "md" | "lg"
  /** Draw the violet inner glow, as on the glucose pages. */
  glow?: boolean
  children: React.ReactNode
}) {
  return (
    <SurfaceCard
      tone="lavender"
      radius={radius}
      padding="md"
      className={cn("w-full gap-1.5", !glow && "shadow-none")}
    >
      <h2 className="text-[15px] leading-none font-medium text-brand dark:text-primary">Good to know</h2>
      <p className="text-sm leading-5 text-foreground">{children}</p>
    </SurfaceCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Glucose pages                                                               */
/* -------------------------------------------------------------------------- */

/** A glucose page: 9:41, the back button, a 30px title and its cards, 16px apart. */
export function GlucosePage({
  title,
  lead,
  className,
  children,
}: {
  title: string
  lead?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <Screen className={className}>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex flex-col items-start gap-4 px-2.5 pt-12 pb-[130px]">
          <BackButton />
          <h1 className="w-full text-[30px] leading-9 font-medium text-foreground">{title}</h1>
          {lead ? <p className="w-full text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
          {children}
        </div>
      </div>
    </Screen>
  )
}

/** One row of the glucose list: the drop, the name and the latest value. */
export type GlucoseReading = { label: string; value: string }

/** The lavender card of glucose readings, hairlines between the rows. */
export function GlucoseList({ readings }: { readings: GlucoseReading[] }) {
  return (
    <SurfaceCard tone="lavender" radius="lg" padding="none" className="w-full p-2">
      <ListGroup divided className="divide-border">
        {readings.map((reading) => (
          <ListRow
            key={reading.label}
            leading={
              <IconTile>
                <Droplet strokeWidth={2} />
              </IconTile>
            }
            title={reading.label}
            meta={reading.value}
            className="hover:bg-white/40 dark:hover:bg-white/5"
          />
        ))}
      </ListGroup>
    </SurfaceCard>
  )
}

/**
 * The 14 readings of the last two weeks as a line over the usual band (the
 * lavender strip), the latest one a dot. `path` and `last` are in a 314 × 120 box.
 */
function GlucoseChart({ path, last }: { path: string; last: [number, number] }) {
  return (
    <svg
      viewBox="0 0 314 120"
      className="h-[120px] w-full overflow-visible"
      role="img"
      aria-label="Readings over the last 14 days, against your usual range"
    >
      <rect x={0} y={36} width={314} height={48} rx={10} className="fill-white/60 dark:fill-white/10" />
      <path
        d={path}
        fill="none"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand dark:stroke-primary"
      />
      <circle cx={last[0]} cy={last[1]} r={5} className="fill-brand dark:fill-primary" />
    </svg>
  )
}

/** The reading card of a glucose page: the value, its status chip and the 14-day line. */
export function GlucoseReadingCard({
  value,
  path,
  last,
}: {
  value: string
  path: string
  last: [number, number]
}) {
  return (
    <SurfaceCard tone="lavender" radius="lg" padding="md" className="w-full gap-2.5">
      <p className="flex items-end gap-2 leading-none whitespace-nowrap">
        <span className="text-[56px] font-medium text-foreground tabular-nums">{value}</span>
        <span className="pb-1.5 text-lg text-subtle">mg/dL</span>
      </p>
      <span className="inline-flex h-7 w-[130px] items-center justify-center rounded-full bg-lavender px-3 text-xs leading-5 text-[#268c59] shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:bg-white/10 dark:text-emerald-400">
        In your usual range
      </span>
      <GlucoseChart path={path} last={last} />
      <div className="flex w-full justify-between text-xs leading-none text-subtle">
        <span>14 days ago</span>
        <span>Latest</span>
      </div>
    </SurfaceCard>
  )
}

/** Low, Average and High under the reading card. */
export function GlucoseStats({ low, average, high }: { low: string; average: string; high: string }) {
  const stats = [
    { label: "Low", value: low },
    { label: "Average", value: average },
    { label: "High", value: high },
  ]
  return (
    <dl className="flex w-full gap-2.5">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex min-w-0 flex-1 flex-col gap-1 rounded-[18px] border border-border bg-tint p-3.5"
        >
          <dt className="text-xs leading-none text-subtle">{stat.label}</dt>
          <dd className="text-base leading-none font-medium text-foreground tabular-nums">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** A glucose detail page: the reading card, Low / Average / High and the note. */
export function GlucoseDetail({
  title,
  value,
  path,
  last,
  low,
  average,
  high,
}: {
  title: string
  value: string
  path: string
  last: [number, number]
  low: string
  average: string
  high: string
}) {
  return (
    <GlucosePage title={title}>
      <GlucoseReadingCard value={value} path={path} last={last} />
      <GlucoseStats low={low} average={average} high={high} />
      <GoodToKnow radius="lg" glow>
        Placeholder values for design review. Not clinically reviewed.
      </GoodToKnow>
    </GlucosePage>
  )
}

/* -------------------------------------------------------------------------- */
/* Sheet over a black page                                                     */
/* -------------------------------------------------------------------------- */

/** A white sheet over the blacked-out page: title, line, facts and one action. */
export function FactSheet({
  title,
  description,
  facts,
  action,
}: {
  title: string
  description: string
  facts: { title: string; text: string }[]
  action: string
}) {
  return (
    <Screen className="bg-black">
      <AppSheet
        aria-label={title}
        scrimClassName="bg-black"
        handleClassName="h-[5px] w-11 rounded-[3px] bg-[#dadada] dark:bg-white/25"
        className="inset-x-0 bottom-0 gap-3.5 rounded-t-[28px] rounded-b-none px-6 pt-5 pb-5 shadow-none"
      >
        <AppSheetTitle className="text-2xl leading-none font-medium">{title}</AppSheetTitle>
        <AppSheetDescription className="text-[15px] leading-[21px]">{description}</AppSheetDescription>
        {facts.map((fact) => (
          <SurfaceCard key={fact.title} tone="lavender" radius="lg" padding="none" className="w-full gap-1 p-[18px]">
            <h3 className="text-[17px] leading-none font-medium text-foreground">{fact.title}</h3>
            <p className="text-sm leading-5 text-subtle">{fact.text}</p>
          </SurfaceCard>
        ))}
        <PredictButton block>{action}</PredictButton>
      </AppSheet>
    </Screen>
  )
}
