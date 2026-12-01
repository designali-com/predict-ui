"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { ActivityIcon, HeartIcon, PlusIcon, SparkleIcon, UserIcon } from "lucide-react"

import {
  AppField,
  AppFieldLabel,
  AppInput,
  BackButton,
  StatusBar,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import { AppGlassBar } from "@workspace/ui/predict/app/app-glass"
import { cn } from "@workspace/ui/lib/utils"

import { Screen } from "../../screen"
import { LavenderCard } from "../b01/parts"

// Shared parts of app map batch 05: the plain "white" pages (status bar, an
// optional back button, a 30px title and its lead, lavender cards 16px apart
// over the violet band), the five-tab dock of the white Home, the score ring,
// the status chip, the metric card with its 14-day line, the three stat tiles,
// the summary cards, the tinted field and the switch rows.

/* ----------------------------------------------------------------- page --- */

/**
 * A white page: status bar, the back button when `back`, a 30px title and its
 * lead, then the content 16px apart. `dock` adds the five-tab dock.
 */
export function WhitePage({
  title,
  lead,
  back = true,
  dock = false,
  children,
}: {
  title?: React.ReactNode
  lead?: React.ReactNode
  back?: boolean
  dock?: boolean
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <div className={cn("flex flex-col items-start gap-4 px-2.5 pt-12", dock ? "pb-[110px]" : "pb-[130px]")}>
          {back ? <BackButton /> : null}
          {title ? <h1 className="w-full text-[30px] leading-9 font-medium text-foreground">{title}</h1> : null}
          {lead ? <p className="w-full text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
          {children}
        </div>
      </div>
      {dock ? <WhiteDock /> : null}
    </Screen>
  )
}

const DOCK_TABS = [
  { value: "home", label: "Home", Icon: ActivityIcon },
  { value: "health", label: "Health", Icon: HeartIcon },
  { value: "add", label: "Add", Icon: PlusIcon },
  { value: "you", label: "You", Icon: UserIcon },
  { value: "ask", label: "Ask PREDICT", Icon: SparkleIcon },
] as const

/** The white Home's dock: five 60 × 48 tabs on frosted glass, Home selected. */
export function WhiteDock() {
  const [active, setActive] = React.useState<string>("home")
  return (
    <nav aria-label="Main" className="absolute top-[800px] left-2.5 z-40 w-[382px]">
      <AppGlassBar className="flex h-[60px] w-full items-center justify-center gap-1.5 rounded-[40px] border border-[#dadada] bg-white/90 px-2 py-1.5 dark:border-white/15 dark:bg-white/10">
        {DOCK_TABS.map(({ value, label, Icon }) => {
          const selected = active === value
          return (
            <ButtonPrimitive
              key={value}
              aria-label={label}
              aria-current={selected ? "page" : undefined}
              onClick={() => setActive(value)}
              className={cn(
                "relative flex h-12 w-[60px] shrink-0 items-center justify-center rounded-[26px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40",
                selected
                  ? "bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
                  : "text-brand hover:bg-lavender/50 dark:text-primary"
              )}
            >
              <Icon className="size-[22px]" strokeWidth={2} />
            </ButtonPrimitive>
          )
        })}
      </AppGlassBar>
    </nav>
  )
}

/* ---------------------------------------------------------------- chips --- */

/** "PREDICT / Status chip": 28px lavender pill, green (or amber) 12px text. */
export function StatusChip({
  tone = "success",
  className,
  children,
}: {
  tone?: "success" | "warning"
  className?: string
  children: React.ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex h-7 shrink-0 items-center justify-center rounded-full bg-lavender px-3 text-xs leading-5 whitespace-nowrap shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)]",
        tone === "success" ? "text-[#268c59] dark:text-emerald-400" : "text-warning",
        className
      )}
    >
      {children}
    </span>
  )
}

/* ---------------------------------------------------------------- score --- */

const RING_ARC =
  "M120 14C141.249 14 162.007 20.386 179.581 32.3295C197.155 44.2729 210.734 61.2224 218.556 80.9788C226.378 100.735 228.082 122.386 223.447 143.123C218.812 163.86 208.051 182.725 192.562 197.271C177.072 211.816 157.569 221.371 136.582 224.695C115.595 228.019 94.0936 224.959 74.8674 215.912C55.6412 206.864 39.5777 192.248 28.7613 173.958C17.945 155.669 12.875 134.551 14.2092 113.344"

/** The 240px Form ring: 76 of 100, the score and "Form" in the middle. */
export function ScoreRing({ score = 76, label = "Form" }: { score?: number; label?: string }) {
  return (
    <div className="relative size-[240px] shrink-0" role="img" aria-label={`${label} ${score} of 100`}>
      <svg viewBox="0 0 240 240" className="absolute inset-0 size-full" aria-hidden>
        <circle cx="120" cy="120" r="106" fill="none" strokeWidth="16" className="stroke-lavender" />
        <path d={RING_ARC} fill="none" strokeWidth="16" strokeLinecap="round" className="stroke-brand dark:stroke-primary" />
      </svg>
      <span className="absolute inset-x-0 top-[75px] text-center text-[58px] leading-none font-medium text-foreground tabular-nums">
        {score}
      </span>
      <span className="absolute inset-x-0 top-[147px] text-center text-sm leading-none text-subtle">{label}</span>
    </div>
  )
}

/** The lavender card with the ring and its status chip. */
export function ScoreCard({ status }: { status: string }) {
  return (
    <LavenderCard padding="lg" className="items-center gap-3">
      <ScoreRing />
      <StatusChip>{status}</StatusChip>
    </LavenderCard>
  )
}

/* --------------------------------------------------------------- metric --- */

/** Fourteen readings across 314 × 120, the last one marked. */
export function TrendLine({ points, label }: { points: number[]; label: string }) {
  const step = (306 - 8) / (points.length - 1)
  const coords = points.map((y, i) => [8 + i * step, y] as const)
  const d = coords.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y}`).join(" ")
  const [lx, ly] = coords[coords.length - 1]!
  return (
    <svg viewBox="0 0 314 120" className="h-[120px] w-full max-w-[314px] shrink-0" role="img" aria-label={label}>
      <rect x="0" y="36" width="314" height="48" rx="10" className="fill-lavender" opacity="0.7" />
      <path
        d={d}
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand dark:stroke-primary"
      />
      <circle cx={lx} cy={ly} r="5" className="fill-brand dark:fill-primary" />
    </svg>
  )
}

/** The big reading, its unit, the status chip, the 14-day line and its ends. */
export function MetricCard({
  value,
  unit,
  status,
  points,
  chartLabel,
}: {
  value: string
  unit: string
  status: string
  points: number[]
  chartLabel: string
}) {
  return (
    <LavenderCard className="gap-2.5">
      <p className="flex items-end gap-2 leading-none whitespace-nowrap">
        <span className="text-[56px] font-medium text-foreground tabular-nums">{value}</span>
        <span className="pb-1.5 text-lg text-subtle">{unit}</span>
      </p>
      <StatusChip className="self-start">{status}</StatusChip>
      <TrendLine points={points} label={chartLabel} />
      <div className="flex w-full justify-between text-xs leading-none text-subtle">
        <span>14 days ago</span>
        <span>Latest</span>
      </div>
    </LavenderCard>
  )
}

/** Three tinted tiles in a row: a 12px label over a 16px value. */
export function StatTiles({ stats }: { stats: { label: string; value: string }[] }) {
  return (
    <dl className="flex w-full gap-2.5">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex min-w-0 flex-1 flex-col gap-1 rounded-[18px] border border-[#dadada] bg-tint p-3.5 dark:border-white/10"
        >
          <dt className="text-xs leading-none text-subtle">{stat.label}</dt>
          <dd className="text-base leading-none font-medium text-foreground tabular-nums">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/* -------------------------------------------------------------- summary --- */

/** A short lavender card: a 17px line over a 14px grey one. */
export function SummaryCard({ title, detail }: { title: string; detail: string }) {
  return (
    <LavenderCard padding="none" className="gap-1 p-[18px]">
      <h2 className="text-[17px] leading-none font-medium text-foreground">{title}</h2>
      <p className="text-sm leading-5 text-subtle">{detail}</p>
    </LavenderCard>
  )
}

/* --------------------------------------------------------------- fields --- */

/** A 13px label over a tinted 16px-cornered box. */
export function WhiteField({
  label,
  className,
  ...props
}: React.ComponentProps<typeof AppInput> & { label: string }) {
  return (
    <AppField>
      <AppFieldLabel className="ps-0 text-[13px] leading-none">{label}</AppFieldLabel>
      <AppInput
        className={cn(
          "h-auto rounded-[16px] border-[#dadada] bg-tint p-4 text-base leading-none text-subtle dark:border-white/10",
          className
        )}
        {...props}
      />
    </AppField>
  )
}

/** A row with a label and a 46 × 28 switch, off unless `defaultChecked`. */
export function SwitchRow({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex w-full cursor-pointer items-center gap-3 px-3 py-4">
      <span className="flex-1 text-base leading-none text-foreground">{label}</span>
      <Switch
        defaultChecked={defaultChecked}
        className="relative inline-flex h-7 w-[46px] shrink-0 items-center rounded-full bg-[#dedede] p-0.5 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-checked:bg-brand dark:bg-white/20 dark:data-checked:bg-primary"
      >
        <SwitchThumb className="block size-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] transition-[translate] duration-200 data-checked:translate-x-[18px] rtl:data-checked:-translate-x-[18px]" />
      </Switch>
    </label>
  )
}

/** Hairline between rows in a lavender card. */
export function Hairline() {
  return <span aria-hidden className="h-px w-full shrink-0 bg-[#dadada] dark:bg-white/10" />
}
