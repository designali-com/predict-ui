"use client"

import * as React from "react"
import { Activity, CalendarDays, Heart, Minus, Plus, Sparkle, User } from "lucide-react"

import { GlassSelect, type GlassSelectOption } from "@workspace/ui/components/liquid-glass/glass-select"
import { AppGlassBar } from "@workspace/ui/predict/app/app-glass"
import { PageTitle, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { AppChip } from "@workspace/ui/predict/app/indicators"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { cn } from "@workspace/ui/lib/utils"

import { Screen } from "../../screen"
import { GoodToKnow, LavenderCard, MeasuresPage } from "../b01/parts"
import { ScoreRing, TwinPage } from "../b02/parts"

// Shared parts of app map batch 06: the set-up forms on the Twin page (centred
// title, glass selects, a stepper or a date, the main action), the metric
// detail page (big value, status chip, 14-day line, Low / Average / High), the
// "Predict White" pages with their five-icon dock, and the Form ring variants.

/* -------------------------------------------------------------- set up ---- */

/** A set-up page on Twin: centred 40px title and lead, fields from y = 375, the action at y = 665. */
export function SetupPage({
  title,
  lead,
  action,
  children,
}: {
  title: React.ReactNode
  lead: React.ReactNode
  action: string
  children: React.ReactNode
}) {
  return (
    <TwinPage>
      <h1 className="absolute top-[187px] left-1/2 w-[248px] -translate-x-1/2 text-center text-[40px] leading-[1.1] font-normal text-foreground">
        {title}
      </h1>
      <p className="absolute top-[287px] left-1/2 w-[313px] -translate-x-1/2 text-center text-base text-foreground">
        {lead}
      </p>
      <div className="absolute top-[375px] left-1/2 flex w-[290px] -translate-x-1/2 flex-col gap-3">{children}</div>
      <PredictButton className="absolute top-[665px] left-1/2 w-[290px] -translate-x-1/2">{action}</PredictButton>
    </TwinPage>
  )
}

/** A set-up choice: a 290px glass select. */
export function SetupSelect({
  label,
  options,
  defaultValue,
}: {
  /** Spoken name of the field. */
  label: string
  options: GlassSelectOption[] | string[]
  defaultValue: string
}) {
  const items = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option
  )
  return (
    <GlassSelect
      label={<span className="sr-only">{label}</span>}
      options={items}
      defaultValue={defaultValue}
      className="w-[290px] gap-0 [&_button]:text-sm [&_button]:font-normal"
    />
  )
}

/** The pill date field: "DD / MM / YYYY" and a calendar at the end. */
export function SetupDate({ label }: { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex h-12 w-[290px] items-center justify-between rounded-full border border-black/10 bg-white/60 px-5 text-sm text-subtle outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-white/15 dark:bg-white/10"
    >
      <span>DD / MM / YYYY</span>
      <CalendarDays className="size-[18px]" aria-hidden="true" />
    </button>
  )
}

/** A pill stepper: minus, the count, plus. */
export function SetupStepper({ label, defaultValue, min = 1, max = 10 }: { label: string; defaultValue: number; min?: number; max?: number }) {
  const [value, setValue] = React.useState(defaultValue)
  const buttonClass =
    "flex size-10 items-center justify-center rounded-full text-foreground outline-none hover:bg-lavender/60 focus-visible:ring-2 focus-visible:ring-brand/40 disabled:opacity-40"
  return (
    <div
      role="group"
      aria-label={label}
      className="flex h-12 w-[290px] items-center justify-between rounded-full border border-black/10 bg-white/60 px-3 dark:border-white/15 dark:bg-white/10"
    >
      <button type="button" aria-label="Fewer" className={buttonClass} disabled={value <= min} onClick={() => setValue((v) => v - 1)}>
        <Minus className="size-5" strokeWidth={1.5} />
      </button>
      <output aria-live="polite" className="text-sm text-foreground tabular-nums">
        {value}
      </output>
      <button type="button" aria-label="More" className={buttonClass} disabled={value >= max} onClick={() => setValue((v) => v + 1)}>
        <Plus className="size-5" strokeWidth={1.5} />
      </button>
    </div>
  )
}

/* ------------------------------------------------------- metric detail ---- */

/** The green "In your usual range" or "Steady" status label. */
export function StatusLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <AppChip
      size="sm"
      className={cn(
        "justify-center px-3 font-normal text-[#268c59] shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:bg-white/10 dark:text-emerald-400",
        className
      )}
    >
      {children}
    </AppChip>
  )
}

/** A 14-day line in a 314 × 120 box, the latest reading marked with a dot. */
function FourteenDays({ points, label }: { points: [number, number][]; label: string }) {
  const last = points[points.length - 1]!
  return (
    <svg viewBox="0 0 314 120" className="h-[120px] w-full overflow-visible" role="img" aria-label={label}>
      <polyline
        points={points.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="stroke-brand dark:stroke-primary"
      />
      <circle cx={last[0]} cy={last[1]} r="5" className="fill-brand dark:fill-primary" />
    </svg>
  )
}

/** A wearable metric: value in ms, the usual-range label, 14 days, then Low / Average / High. */
export function MetricDetail({
  title,
  value,
  unit = "ms",
  points,
  low,
  average,
  high,
}: {
  title: string
  value: string
  unit?: string
  points: [number, number][]
  low: string
  average: string
  high: string
}) {
  const tiles = [
    { label: "Low", value: low },
    { label: "Average", value: average },
    { label: "High", value: high },
  ]
  return (
    <MeasuresPage title={title}>
      <LavenderCard className="gap-2.5">
        <p className="flex items-end gap-2 whitespace-nowrap">
          <span className="text-[56px] leading-none font-medium text-foreground tabular-nums">{value}</span>
          <span className="text-lg leading-none text-subtle">{unit}</span>
        </p>
        <StatusLabel className="w-[130px]">In your usual range</StatusLabel>
        <FourteenDays points={points} label={`${title} over the last 14 days, ending at ${value} ${unit}.`} />
        <div className="flex w-full justify-between text-xs text-subtle">
          <span>14 days ago</span>
          <span>Latest</span>
        </div>
      </LavenderCard>
      <div className="flex w-full gap-2.5">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="flex min-w-0 flex-1 flex-col gap-1 rounded-[18px] border border-[#dadada] bg-tint p-3.5 dark:border-white/15"
          >
            <span className="text-xs text-subtle">{tile.label}</span>
            <span className="text-base font-medium text-foreground tabular-nums">{tile.value}</span>
          </div>
        ))}
      </div>
      <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
    </MeasuresPage>
  )
}

/* ------------------------------------------------------- predict white ---- */

const WHITE_TABS = [
  { label: "Home", Icon: Activity },
  { label: "Health", Icon: Heart },
  { label: "Log", Icon: Plus },
  { label: "You", Icon: User },
  { label: "Ask PREDICT", Icon: Sparkle },
] as const

/** The five-icon glass dock of the white pages, Home selected. */
export function WhiteDock() {
  return (
    <nav aria-label="Main" className="absolute top-[800px] left-2.5 z-40">
      <AppGlassBar className="flex h-[60px] w-[382px] items-center justify-center gap-1.5 rounded-[40px] border border-[#dadada] bg-white/90 px-2 dark:border-white/15 dark:bg-white/10">
        {WHITE_TABS.map(({ label, Icon }, index) => {
          const selected = index === 0
          return (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-current={selected ? "page" : undefined}
              className={cn(
                "relative flex h-12 w-[60px] items-center justify-center rounded-[26px] outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                selected ? "bg-brand text-white" : "text-brand hover:bg-lavender/60 dark:text-primary"
              )}
            >
              <Icon className="size-[22px]" strokeWidth={1.5} />
            </button>
          )
        })}
      </AppGlassBar>
    </nav>
  )
}

/** A white page: status bar, the violet band, content, the five-icon dock. */
export function WhitePage({ children, dock = true }: { children: React.ReactNode; dock?: boolean }) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <div className="flex flex-col items-start gap-4 px-2.5 pt-12 pb-[130px]">{children}</div>
      </div>
      {dock ? <WhiteDock /> : null}
    </Screen>
  )
}

/** "Form, line" and its siblings: the 76 Form ring, "Steady", and the note. */
export function FormVariant({ title, variant }: { title: string; variant: string }) {
  return (
    <WhitePage>
      <PageTitle className="w-full text-[30px] leading-9 font-medium">{title}</PageTitle>
      <p className="w-full text-[15px] leading-[21px] text-subtle">{variant}</p>
      <LavenderCard padding="none" className="items-center gap-3 p-6">
        <ScoreRing value="76" unit="Form" fraction={0.76} />
        <StatusLabel className="w-[65px]">Steady</StatusLabel>
      </LavenderCard>
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </WhitePage>
  )
}
