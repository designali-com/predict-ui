"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { cn } from "@workspace/ui/lib/utils"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { BackButton, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { MetricRangeTabs, MetricStoryRow } from "@workspace/ui/predict/app/metric-charts"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { WearableMetricRow, type WearableMetricGlyph } from "@workspace/ui/predict/health/wearable-metric-row"
import { WearableStoryRow } from "@workspace/ui/predict/health/wearable-story-row"

import { Screen } from "../../screen"

// Shared parts of the "Wearable metrics · cards and elements" example pages:
// a metric page (back, title, range, the card, its rows and actions) and the
// All metrics list (grouped lavender glass cards of metric rows, the dock).

/* -------------------------------------------------------------------------- */
/* Metric page                                                                 */
/* -------------------------------------------------------------------------- */

type MetricPageProps = {
  title: React.ReactNode
  /** Range options. Leave out for a page with no range. */
  ranges?: readonly string[]
  defaultRange?: string
  /** Title classes, for larger text. */
  titleClassName?: string
  children: React.ReactNode
}

/** An example metric page: back, the title, the range, then the cards and rows. */
function MetricPage({ title, ranges, defaultRange, titleClassName, children }: MetricPageProps) {
  const options = React.useMemo(() => ranges?.map((r) => ({ value: r, label: r })) ?? [], [ranges])
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} className="opacity-30" />
      <StatusBar />
      <div className="absolute inset-0 flex flex-col items-start gap-2 overflow-y-auto px-2.5 pt-12 pb-6 [scrollbar-width:none]">
        <BackButton />
        <h1 className={cn("w-full text-[30px] leading-9 font-medium text-foreground", titleClassName)}>{title}</h1>
        {ranges ? (
          <MetricRangeTabs aria-label="Range" options={options} defaultValue={defaultRange ?? ranges[0]} />
        ) : null}
        {children}
      </div>
    </Screen>
  )
}

/** "Apple Watch", "Home cuff": the source row under the card. */
function SourceRow({
  title,
  description,
  className,
}: {
  title: React.ReactNode
  description: React.ReactNode
  className?: string
}) {
  return <MetricStoryRow title={title} description={description} className={cn("font-app", className)} />
}

/** "What this measures", closed. Opens in place. */
function ExplainRow({ children }: { children: React.ReactNode }) {
  return <WearableStoryRow kind="explain-closed" description={children} className="max-w-none" />
}

/** "Ask AI", or "Add a reading" beside it: lavender glass pills. */
function PageActions({ addReading = false }: { addReading?: boolean }) {
  return (
    <div className="flex w-full gap-2.5">
      {addReading ? (
        <PredictButton variant="accent" className="flex-1 text-sm leading-5">
          Add a reading
        </PredictButton>
      ) : null}
      <PredictButton variant="accent" className="flex-1 text-sm leading-5">
        Ask AI
      </PredictButton>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* All metrics                                                                 */
/* -------------------------------------------------------------------------- */

const PAST = 0.6

/** Glucose by moment: three lanes, the newest the big dot in the first. */
function MomentLanesGlyph() {
  return (
    <svg
      aria-hidden
      width={56}
      height={36}
      viewBox="0 0 56 36"
      fill="none"
      className="shrink-0 text-brand dark:text-primary"
    >
      {[8, 18, 28].map((y) => (
        <path key={y} d={`M1 ${y}H55`} stroke="currentColor" strokeOpacity={0.25} strokeLinecap="round" />
      ))}
      <circle cx={16} cy={8} r={4} fill="currentColor" />
      <circle cx={24} cy={8} r={2.6} fill="currentColor" fillOpacity={PAST} />
      <circle cx={42} cy={18} r={2.6} fill="currentColor" fillOpacity={PAST} />
      <circle cx={48} cy={18} r={2.6} fill="currentColor" fillOpacity={PAST} />
      <circle cx={30} cy={28} r={2.6} fill="currentColor" fillOpacity={PAST} />
    </svg>
  )
}

type MetricItem = {
  glyph: WearableMetricGlyph | "lanes"
  name: string
  caption: string
  value: string
  unit?: string
}

type MetricGroupData = { label: string; rows: MetricItem[] }

const ALL_METRICS: MetricGroupData[] = [
  {
    label: "Heart",
    rows: [
      { glyph: "nights", name: "Resting heart rate", caption: "Inside your usual so far", value: "58", unit: "bpm" },
      { glyph: "spot", name: "Walking average", caption: "Today", value: "96", unit: "bpm" },
      { glyph: "stream", name: "Hourly heart rate", caption: "Yesterday, 54 to 128", value: "72", unit: "bpm" },
    ],
  },
  {
    label: "HRV",
    rows: [{ glyph: "nights", name: "HRV, SDNN", caption: "Inside your usual so far", value: "62", unit: "ms" }],
  },
  {
    label: "Sleep",
    rows: [{ glyph: "night-length", name: "Time asleep", caption: "40 min under your usual", value: "7 h 40 m" }],
  },
  {
    label: "Breathing and oxygen",
    rows: [
      { glyph: "stacked", name: "Breathing rate", caption: "Inside your usual so far", value: "14", unit: "a minute" },
      { glyph: "spot", name: "Blood oxygen, overnight", caption: "Estimated by the watch", value: "96", unit: "%" },
      { glyph: "spot", name: "Blood oxygen, spot", caption: "Mon 23 Nov, 9 pm", value: "97", unit: "%" },
    ],
  },
  {
    label: "Temperature",
    rows: [
      { glyph: "change", name: "Wrist, change", caption: "From your watch’s baseline", value: "+0.1", unit: "°C" },
      { glyph: "spot", name: "Body temperature", caption: "Mouth, Sun 22 Nov", value: "36.7", unit: "°C" },
    ],
  },
  {
    label: "Activity",
    rows: [
      { glyph: "totals", name: "Steps", caption: "Yesterday", value: "8,420" },
      { glyph: "totals", name: "Distance", caption: "Yesterday", value: "6.1", unit: "km" },
      { glyph: "totals", name: "Active energy", caption: "Estimated, yesterday", value: "420", unit: "kcal" },
      { glyph: "totals", name: "Exercise minutes", caption: "Yesterday", value: "34", unit: "min" },
      { glyph: "estimate", name: "VO2 max", caption: "Estimated, November", value: "42", unit: "ml/kg/min" },
    ],
  },
  {
    label: "Blood pressure",
    rows: [{ glyph: "pair", name: "Blood pressure", caption: "Home cuff, 7:30 am", value: "120/80", unit: "mmHg" }],
  },
  {
    label: "Glucose",
    rows: [
      { glyph: "lanes", name: "Fasting", caption: "Meter, today 7:10 am", value: "92", unit: "mg/dL" },
      { glyph: "lanes", name: "1 h after meal", caption: "Meter, Mon 23 Nov", value: "128", unit: "mg/dL" },
      { glyph: "lanes", name: "Any time", caption: "Meter, Sun 22 Nov", value: "96", unit: "mg/dL" },
    ],
  },
  {
    label: "Weight and body",
    rows: [
      { glyph: "trend", name: "Weight", caption: "Home scale, Mon 23 Nov", value: "72.4", unit: "kg" },
      { glyph: "methods", name: "Body fat, clinic", caption: "Clinic analyser, 18 Nov", value: "21", unit: "%" },
      { glyph: "methods", name: "Body fat, home scale", caption: "Estimated, Mon 23 Nov", value: "23", unit: "%" },
    ],
  },
]

const groupCard =
  "relative isolate flex w-full flex-col rounded-[36px] border border-lavender bg-lavender px-2 py-1 font-app text-foreground"

/** The violet inner glow every lavender card in this flow has. */
function InnerGlow() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)] dark:shadow-[inset_0_0_30px_rgb(0_0_0/0.35)]"
    />
  )
}

/** One group: its violet label, then its rows in a lavender glass card. */
function MetricGroup({ label, rows }: MetricGroupData) {
  return (
    <section className="flex w-full flex-col gap-1.5">
      <h2 className="text-[15px] leading-[1.25] font-medium text-brand dark:text-primary">{label}</h2>
      <GlassCard material="tinted" className={groupCard}>
        {rows.map((row, i) => (
          <React.Fragment key={row.name}>
            {i > 0 ? <span aria-hidden className="h-px w-full bg-brand/10 dark:bg-white/10" /> : null}
            <WearableMetricRow
              glyph={row.glyph === "lanes" ? "moments" : row.glyph}
              chart={row.glyph === "lanes" ? <MomentLanesGlyph /> : undefined}
              name={row.name}
              caption={row.caption}
              value={row.value}
              unit={row.unit ?? null}
              className="relative z-10 max-w-none rounded-[28px] bg-transparent dark:bg-transparent"
            />
          </React.Fragment>
        ))}
        <InnerGlow />
      </GlassCard>
    </section>
  )
}

/** "Add more": a lavender glass row at the end of the list. */
function AddMoreRow() {
  return (
    <GlassCard material="tinted" className={cn(groupCard, "py-[5px]")}>
      <button
        type="button"
        className="relative z-10 flex h-11 w-full cursor-pointer items-center gap-3 rounded-full pr-4 pl-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background/70 text-brand dark:bg-white/10 dark:text-primary">
          <PlusIcon className="size-5" />
        </span>
        <span className="flex-1 text-base leading-[1.25]">Add more</span>
        <svg aria-hidden width={16} height={16} viewBox="0 0 16 16" className="shrink-0 text-faint">
          <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </button>
      <InnerGlow />
    </GlassCard>
  )
}

/** All metrics: the list, scrolled to the top or to its end. */
function AllMetricsPage({ at = "top" }: { at?: "top" | "end" }) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const el = scrollRef.current
    if (el && at === "end") el.scrollTop = el.scrollHeight
  }, [at])

  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} className="opacity-45" />
      <StatusBar />
      <div
        ref={scrollRef}
        className="absolute inset-0 flex flex-col items-start gap-1.5 overflow-y-auto px-2.5 pt-12 pb-[118px] [scrollbar-width:none]"
      >
        <BackButton className={cn(at === "end" && "invisible")} />
        <h1 className="w-full text-[30px] leading-9 font-medium text-foreground">All metrics</h1>
        <p className="w-full text-[15px] leading-[21px] text-subtle">Latest readings</p>
        {ALL_METRICS.map((group) => (
          <MetricGroup key={group.label} {...group} />
        ))}
        <AddMoreRow />
      </div>
      {at === "end" ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-linear-to-b from-background via-background via-60% to-transparent"
          />
          <BackButton className="absolute top-12 left-2.5 z-20" />
        </>
      ) : null}
      <AppDock />
    </Screen>
  )
}

export { AllMetricsPage, ExplainRow, InnerGlow, MetricPage, PageActions, SourceRow }
