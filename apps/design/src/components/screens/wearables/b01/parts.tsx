"use client"

import * as React from "react"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"

import {
  BackButton,
  DailyScoreGlyph,
  MetricExplain,
  MetricFact,
  MetricHeadline,
  MetricStoryRow,
  PersonAvatar,
  PredictButton,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import {
  AppGlassBar,
  AppGlassCircle,
  AppTabs,
  AppTabsList,
  AppTabsTrigger,
} from "@workspace/ui/predict/app/app-glass"
import { GridIcon, PredictMark, TodayIcon, TwinIcon } from "@workspace/ui/predict/app/icons"
import { GlassSurfaceCard } from "@workspace/ui/predict/app/surface-card"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"

// Shared parts of the Wearable metrics batch (Figma "Proposed Wearable
// metrics"): the metric page chrome (back, avatar, Day / Week / Month, dock),
// the glass cards, the night charts and the glass sheets that rise over a page.

/* -------------------------------------------------------------------------- */
/* Page chrome                                                                */
/* -------------------------------------------------------------------------- */

/** Back button at the top left and Rohan's photo at the top right. */
export function MetricTopBar() {
  return (
    <div className="relative z-20 flex items-start justify-between pt-[51px] pr-[47px] pl-[37px]">
      <BackButton className="mt-2 size-11" />
      <PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" ring />
    </div>
  )
}

export type MetricRange = "day" | "week" | "month"

const RANGES: { value: MetricRange; label: string }[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
]

/** Day / Week / Month: the selection travels as a violet glass lens. */
export function RangeTabs({ defaultValue = "week" }: { defaultValue?: MetricRange }) {
  return (
    <AppTabs defaultValue={defaultValue} className="mx-auto mt-[30px] w-[311px]">
      <AppTabsList aria-label="Range" className="h-10 w-full">
        {RANGES.map((range) => (
          <AppTabsTrigger key={range.value} value={range.value} className="h-[31px] text-sm leading-5">
            {range.label}
          </AppTabsTrigger>
        ))}
      </AppTabsList>
    </AppTabs>
  )
}

/**
 * The dock with the everything menu pressed: a violet disc on the grid, Today
 * in lavender between it and Ask PREDICT.
 */
export function MetricsDock() {
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle aria-label="Everything" aria-expanded className="bg-white/90 dark:bg-white/10">
        <span
          data-glass-host=""
          className="relative flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
        >
          <GlassLayer material="tinted" />
          <GridIcon />
        </span>
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        <button
          type="button"
          aria-label="Today"
          className="flex h-12 items-center justify-center gap-1 rounded-full bg-lavender px-[18px] text-base leading-6 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <span>Today</span>
          <TodayIcon filled />
        </button>
        <button
          type="button"
          aria-label="Twin"
          className="flex h-10 items-center justify-center rounded-full px-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <TwinIcon />
        </button>
      </AppGlassBar>

      <AppGlassCircle aria-label="Ask PREDICT" className="bg-white/90 dark:bg-white/10">
        <PredictMark className="h-[20px] w-[18px] text-foreground" />
      </AppGlassCircle>
    </nav>
  )
}

/**
 * A metric page: the top bar, optional range tabs, then the cards 16px apart
 * in a scrolling column. The dock and the violet fade float over the bottom;
 * a sheet replaces them.
 */
export function MetricPage({
  range,
  sheet,
  children,
}: {
  /** Show Day / Week / Month with this one selected. */
  range?: MetricRange
  /** A glass sheet open over the page. */
  sheet?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <>
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <MetricTopBar />
        {range ? <RangeTabs defaultValue={range} /> : null}
        <div className={cn("flex flex-col items-center gap-4 pb-[120px]", range ? "pt-3" : "pt-8")}>{children}</div>
      </div>
      {sheet ?? (
        <>
          <VioletBackdrop variant="fade" className="z-30" />
          <MetricsDock />
        </>
      )}
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Cards                                                                      */
/* -------------------------------------------------------------------------- */

/** "Card": 346px of glass with the violet inner glow and 32px corners. */
export function GlowCard({ className, ...props }: React.ComponentProps<typeof GlassSurfaceCard>) {
  return (
    <GlassSurfaceCard
      className={cn(
        "w-[346px] shrink-0 gap-3 rounded-[32px] p-6 shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]",
        className
      )}
      {...props}
    />
  )
}

/** The top card of a metric page: name, the big reading and its sentence. */
export function MetricCard({
  title = "Resting heart rate",
  value,
  unit = "bpm",
  when = "Last night",
  size = "lg",
  chip,
  sentence,
  children,
}: {
  title?: string
  value: React.ReactNode
  unit?: React.ReactNode
  when?: React.ReactNode
  size?: "lg" | "md"
  /** A small lavender status label under the reading. */
  chip?: React.ReactNode
  sentence?: React.ReactNode
  /** The chart. */
  children?: React.ReactNode
}) {
  return (
    <GlowCard className="gap-[19px] overflow-hidden">
      <h1 className="text-xl leading-9 font-medium">{title}</h1>
      <MetricHeadline value={value} unit={unit} when={when} size={size} />
      {chip ? <StatusChip>{chip}</StatusChip> : null}
      {sentence ? <p className="text-base leading-[1.25]">{sentence}</p> : null}
      {children}
    </GlowCard>
  )
}

/** "1 of 14 nights": the 28px lavender label under the reading. */
export function StatusChip({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex h-7 w-[157px] items-center justify-center rounded-full bg-lavender px-3 text-xs leading-5 text-subtle shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:bg-white/10",
        className
      )}
      {...props}
    />
  )
}

/** A lavender note: a violet title and a line ("Next / See how tonight reads."). */
export function NoteCard({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section
      className={cn(
        "flex w-full flex-col gap-1.5 rounded-[24px] bg-lavender px-5 py-3.5 dark:bg-white/8",
        className
      )}
    >
      <h2 className="text-[15px] leading-[1.2] font-medium text-brand dark:text-primary">{title}</h2>
      <p className="text-sm leading-5 text-foreground">{children}</p>
    </section>
  )
}

/** "Apple Watch / 21 of the last 28 nights. See how sure we are." */
export function SourceRow({
  device = "Apple Watch",
  children,
  onClick,
}: {
  device?: string
  children: React.ReactNode
  onClick?: () => void
}) {
  return (
    <MetricStoryRow title={device} description={children} onClick={onClick} className="rounded-[24px]" />
  )
}

/** "One of the five in your Daily score": the Daily score row with its glyph. */
export function DailyScoreRow() {
  return (
    <MetricStoryRow
      leading={<DailyScoreGlyph current={1} outside={[0]} />}
      title="One of the five in your Daily score"
      description="Inside your usual range so far."
      className="rounded-[24px]"
    />
  )
}

/** "What this measures", which opens to say. */
export function WhatThisMeasures() {
  return (
    <MetricExplain>
      Your heart rate while you sleep, from the watch on your wrist. A lower number usually means a rested
      night.
    </MetricExplain>
  )
}

/** The lavender "Ask AI" action at the foot of a card. */
export function AskAiButton() {
  return (
    <PredictButton variant="accent" size="lg" block className="text-sm leading-5">
      Ask AI
    </PredictButton>
  )
}

/** "Remind me to wear it": a reminder line with its switch. */
export function ReminderRow() {
  return (
    <label className="flex w-full cursor-pointer items-center gap-3 px-5 py-0.5">
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[15px] leading-[1.2] font-medium text-brand dark:text-primary">Remind me to wear it</span>
        <span className="text-sm leading-5 text-foreground">At bedtime, until night 14.</span>
      </span>
      <Switch className="relative inline-flex h-[26px] w-[48.5px] shrink-0 items-center rounded-full border border-transparent bg-[#dedede] shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-checked:bg-brand dark:bg-white/25 dark:data-checked:bg-primary">
        <SwitchThumb className="block size-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] transition-[translate] duration-200 data-checked:translate-x-[22.5px] rtl:data-checked:-translate-x-[22.5px]" />
      </Switch>
    </label>
  )
}

/* -------------------------------------------------------------------------- */
/* Charts                                                                     */
/* -------------------------------------------------------------------------- */

const BAND_TOP = 44.8
const BAND_BOTTOM = 95.2
const MISSED_Y = 130

type PlotLabel = { text: string; x: number; strong?: boolean; align?: "start" | "center" }

/**
 * One mark a night against your usual range: the band with dashed edges, a
 * dot per night (open rings below the band for nights without one) and the
 * latest drawn large. 166px high.
 */
export function NightsPlot({
  values,
  low,
  high,
  x0 = 22,
  step = 44,
  pastSize = 12,
  lastSize = 16,
  band = true,
  caption = "Your usual so far",
  halo = false,
  spread,
  labels,
  width = 304,
  label,
}: {
  /** Oldest first; the last is last night. `null` is a night without a reading. */
  values: (number | null)[]
  low: number
  high: number
  x0?: number
  step?: number
  pastSize?: number
  lastSize?: number
  /** Draw the usual band (off while Predict is still learning it). */
  band?: boolean
  caption?: React.ReactNode
  /** A ring round last night, when it sits outside the band. */
  halo?: boolean
  /** The spread of the nights so far, drawn as a bar at the right. */
  spread?: [number, number]
  labels: PlotLabel[]
  width?: number
  label: string
}) {
  const perUnit = (BAND_BOTTOM - BAND_TOP) / (high - low)
  const y = (v: number) => BAND_TOP + (high - v) * perUnit
  const last = values.length - 1
  return (
    <div role="img" aria-label={label} className="relative h-[166px] shrink-0" style={{ width }}>
      {band ? (
        <>
          <span className="absolute top-[26px] left-1.5 text-xs leading-none text-subtle">{caption}</span>
          <span
            aria-hidden
            className="absolute left-0 w-[304px] rounded-[10px] bg-brand/10 dark:bg-primary/15"
            style={{ top: BAND_TOP, height: BAND_BOTTOM - BAND_TOP }}
          />
          {[BAND_TOP, BAND_BOTTOM].map((top) => (
            <span
              key={top}
              aria-hidden
              className="absolute left-1 w-[296px] -translate-y-1/2 border-t-[1.5px] border-dashed border-brand/50 dark:border-primary/50"
              style={{ top }}
            />
          ))}
        </>
      ) : null}
      {values.map((v, i) => {
        const cx = x0 + i * step
        if (v === null) {
          return (
            <span
              key={i}
              aria-hidden
              className="absolute size-[7px] -translate-1/2 rounded-full border border-brand/70 dark:border-primary/70"
              style={{ left: cx, top: MISSED_Y }}
            />
          )
        }
        const isLast = i === last
        return (
          <React.Fragment key={i}>
            {isLast && halo ? (
              <span
                aria-hidden
                className="absolute size-[26px] -translate-1/2 rounded-full border-2 border-brand dark:border-primary"
                style={{ left: cx, top: y(v) }}
              />
            ) : null}
            <span
              aria-hidden
              className={cn("absolute -translate-1/2 rounded-full bg-brand dark:bg-primary", !isLast && "opacity-60")}
              style={{ left: cx, top: y(v), width: isLast ? lastSize : pastSize, height: isLast ? lastSize : pastSize }}
            />
          </React.Fragment>
        )
      })}
      {spread ? (
        <>
          <span
            aria-hidden
            className="absolute left-[304px] w-1.5 rounded-full bg-brand/30 dark:bg-primary/40"
            style={{ top: y(spread[1]), height: y(spread[0]) - y(spread[1]) }}
          />
          {spread.map((v) => (
            <span
              key={v}
              className="absolute left-[318px] -translate-y-1/2 text-[13px] leading-[1.25] font-medium"
              style={{ top: y(v) }}
            >
              {v}
            </span>
          ))}
        </>
      ) : null}
      {labels.map((l, i) => (
        <span
          key={i}
          aria-hidden
          className={cn(
            "absolute top-[148px] text-xs leading-[1.25] whitespace-nowrap",
            l.strong ? "font-medium text-foreground" : "text-subtle",
            l.align !== "start" && "-translate-x-1/2"
          )}
          style={{ left: l.x }}
        >
          {l.text}
        </span>
      ))}
    </div>
  )
}

/** T F S S M T, centred on the week's slots, then "Last night" at the end. */
export function weekLabels(lastNight = true): PlotLabel[] {
  const days = ["T", "F", "S", "S", "M", "T"].map((text, i) => ({ text, x: 22 + i * 44 }))
  return lastNight ? [...days, { text: "Last night", x: 261, strong: true, align: "start" }] : days
}

/** The week chart of resting heart rate inside the usual range, 55 to 62. */
export function UsualWeekPlot() {
  return (
    <NightsPlot
      values={[60, 57, 61, 59, 57, 60, 58]}
      low={55}
      high={62}
      labels={weekLabels()}
      width={340}
      label="Resting heart rate, last 7 nights: 60, 57, 61, 59, 57, 60 and 58 last night. All inside your usual, 55 to 62."
    />
  )
}

/** The 28 nights of the Month view, with the missed nights as open rings. */
export function UsualMonthPlot() {
  return (
    <NightsPlot
      values={[
        60, 57, null, 59, 61, 58, 57, null, 60, 58, 56, null, 61, null, 57, 60, null, 62, 57, 59, null, 60, 57, 61,
        null, 57, 60, 58,
      ]}
      low={55}
      high={62}
      x0={8}
      step={10.6}
      pastSize={7.6}
      lastSize={14}
      labels={[
        { text: "28 nights ago", x: 0, align: "start" },
        { text: "Last night", x: 253, strong: true, align: "start" },
      ]}
      label="Resting heart rate, last 28 nights, 21 with a reading. All inside your usual, 55 to 62. 58 last night."
    />
  )
}

/** Nights toward the 14 a usual range needs: filled, then dashed rings. */
export function NightsRow({ soFar, total = 14 }: { soFar: number; total?: number }) {
  return (
    <div role="img" aria-label={`${soFar} of ${total} nights`} className="flex w-full items-center justify-between">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className={cn(
            "size-[18px] rounded-full",
            i < soFar
              ? "bg-brand dark:bg-primary"
              : "border-[1.5px] border-dashed border-brand dark:border-primary"
          )}
        />
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Sheets                                                                     */
/* -------------------------------------------------------------------------- */

/** A glass sheet rising from the bottom of the phone, with its violet handle. */
export function GlassSheet({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <GlassSurfaceCard
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="absolute inset-x-0 bottom-0 z-50 items-center gap-[15px] rounded-[40px] rounded-b-none px-[30px] pt-5 pb-6 shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]"
    >
      <span aria-hidden className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50 dark:bg-primary/60" />
      <h2 className="w-full text-2xl leading-none font-medium">{title}</h2>
      <p className="w-full text-[15px] leading-[21px] text-subtle">{description}</p>
      {children}
    </GlassSurfaceCard>
  )
}

/** A fact card in a sheet: "Source / Apple Watch, last night". */
export function SheetFact({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <MetricFact title={title} className="rounded-[24px]">
      {children}
    </MetricFact>
  )
}

/** The resting heart rate page behind a sheet: tabs and the week card. */
export function RestingWeekPage({ range = "week", sheet }: { range?: MetricRange; sheet: React.ReactNode }) {
  return (
    <MetricPage range={range} sheet={sheet}>
      <MetricCard value="58" sentence="58 bpm is inside your usual range so far, 55 to 62.">
        {range === "month" ? <UsualMonthPlot /> : <UsualWeekPlot />}
      </MetricCard>
    </MetricPage>
  )
}
