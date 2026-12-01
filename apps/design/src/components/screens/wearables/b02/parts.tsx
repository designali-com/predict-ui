"use client"

import * as React from "react"

import { GlassTabs } from "@workspace/ui/components/liquid-glass/glass-tabs"
import { cn } from "@workspace/ui/lib/utils"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { AppField, AppFieldDescription, AppFieldLabel, AppInput } from "@workspace/ui/predict/app/app-field"
import { AppToast } from "@workspace/ui/predict/app/confirmation"
import { BackButton, TopBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { MetricExplain, MetricFact, MetricHeadline, MetricStoryRow } from "@workspace/ui/predict/app/metric-charts"
import { PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { GlassSurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Wearable metrics" state frames: a metric page
// (back, Rohan, Day / Week / Month, glass cards, the dock), its week charts,
// the source card under the chart, the glass sheets laid over it, and the
// "Add a reading" form.

/* -------------------------------------------------------------------------- */
/* Page chrome                                                                 */
/* -------------------------------------------------------------------------- */

type RangeValue = "day" | "week" | "month"

const RANGE_OPTIONS = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
] as const

/** Day / Week / Month under the top bar, the choice a violet glass pill. */
function RangeTabs({ defaultValue = "week" }: { defaultValue?: RangeValue }) {
  const [value, setValue] = React.useState<RangeValue>(defaultValue)
  return (
    <GlassTabs
      aria-label="Range"
      options={RANGE_OPTIONS}
      value={value}
      onValueChange={setValue}
      size="lg"
      highlightClassName="bg-brand shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
      className="absolute top-[141px] left-1/2 z-20 flex! h-10 w-[311px] -translate-x-1/2 border border-black/10 bg-background! p-[3px] dark:border-white/15 [&_[data-checked]]:text-white [&>*]:flex-1 [&>*]:font-normal"
    />
  )
}

type MetricPageProps = {
  /** Show Day / Week / Month (metric pages). */
  tabs?: boolean
  /** Where the scrolling column starts. */
  top?: number
  /** Scroll the column down this far on first paint, as the frame shows it. */
  scrolledTo?: number
  /** A white edge under the top bar that content scrolls beneath. */
  scrollEdge?: boolean
  /** The cards, top to bottom. */
  children: React.ReactNode
  /** Sheets and toasts laid over the page. */
  overlay?: React.ReactNode
}

/** A page of the metrics flow: back, Rohan, optional range, glass cards and the dock. */
function MetricPage({ tabs = true, top = 193, scrolledTo, scrollEdge = false, children, overlay }: MetricPageProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (scrolledTo && scrollRef.current) scrollRef.current.scrollTop = scrolledTo
  }, [scrolledTo])

  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <div
        ref={scrollRef}
        className="absolute inset-0 flex flex-col items-center gap-3 overflow-y-auto pb-[120px] [scrollbar-width:none]"
        style={{ paddingTop: top }}
      >
        {children}
      </div>
      {scrollEdge ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[167px] bg-linear-to-b from-background via-background via-72% to-transparent"
        />
      ) : null}
      <TopBar
        className="absolute inset-x-0 top-0 items-start pt-[51px] pr-[47px] pl-[37px]"
        start={<BackButton className="mt-2 size-11" />}
        end={<PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" />}
      />
      {tabs ? <RangeTabs /> : null}
      <AppDock active="today" />
      {overlay}
    </Screen>
  )
}

/** A 346px glass card on the page. */
function PageCard({ className, ...props }: React.ComponentProps<typeof GlassSurfaceCard>) {
  return (
    <GlassSurfaceCard
      className={cn("w-[346px] shrink-0 items-start gap-[19px] overflow-hidden rounded-[32px] p-6", className)}
      {...props}
    />
  )
}

/** "Glucose", "By hand": a group's violet label. */
function GroupLabel({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn("text-[15px] leading-[1.25] font-medium whitespace-nowrap text-brand dark:text-primary", className)}
      {...props}
    />
  )
}

/** "Add more", "Add blood pressure": a page's title and lead inside its first card. */
function PageHeading({ title, lead }: { title: React.ReactNode; lead: React.ReactNode }) {
  return (
    <>
      <h1 className="w-full text-[30px] leading-9 font-medium">{title}</h1>
      <p className="w-full text-[15px] leading-[21px] text-subtle">{lead}</p>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* The metric card                                                             */
/* -------------------------------------------------------------------------- */

function MetricTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="w-full text-xl leading-9 font-medium">{children}</h1>
}

function MetricText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("w-full text-base leading-[1.25]", className)} {...props} />
}

/** "No reading yet … Since Sunday 22 Nov": the headline when there is no number. */
function NoReadingHead({ label, when }: { label: React.ReactNode; when: React.ReactNode }) {
  return (
    <MetricHeadline
      value={label}
      when={when}
      className="overflow-hidden [&>span:first-child]:text-[30px]"
    />
  )
}

/** "Two devices differ": a small lavender chip. */
function NoteChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-7 w-[157px] items-center justify-center rounded-full bg-lavender px-3 text-xs leading-5 text-subtle shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:bg-white/10">
      {children}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* Charts                                                                      */
/* -------------------------------------------------------------------------- */

const BAND_TOP = 44.8
const BAND_BOTTOM = 95.2

/**
 * The week on the usual band when last nights are missing: past nights as dots,
 * the missing ones as dashed rings under the band (or left out). Same geometry
 * as the kit's UsualRangeChart, without the edge numbers. 340 × 166.
 */
function GapWeekChart({
  low,
  high,
  days,
  missing = "rings",
  caption = "Your usual so far",
  label,
}: {
  low: number
  high: number
  /** Oldest first; `null` is a night with no reading. The last is "Last night". */
  days: { label: string; value: number | null }[]
  missing?: "rings" | "none"
  caption?: React.ReactNode
  label: string
}) {
  const y = (v: number) => BAND_TOP + ((high - v) * (BAND_BOTTOM - BAND_TOP)) / (high - low)
  return (
    <div role="img" aria-label={label} className="relative h-[166px] w-[340px] shrink-0">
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
      {days.map((day, i) => {
        const isLast = i === days.length - 1
        const cx = 22 + i * 44
        return (
          <React.Fragment key={i}>
            {day.value !== null ? (
              <span
                aria-hidden
                className="absolute size-3 -translate-1/2 rounded-full bg-brand opacity-60 dark:bg-primary"
                style={{ left: cx, top: y(day.value) }}
              />
            ) : missing === "rings" ? (
              <span
                aria-hidden
                className="absolute top-[130px] size-3 -translate-1/2 rounded-full border border-dashed border-brand dark:border-primary"
                style={{ left: cx }}
              />
            ) : null}
            <span
              aria-hidden
              className={cn(
                "absolute top-[148px] text-xs leading-[1.25] whitespace-nowrap",
                isLast ? "-translate-x-[25px] font-medium text-foreground" : "-translate-x-1/2 text-subtle"
              )}
              style={{ left: cx }}
            >
              {day.label}
            </span>
          </React.Fragment>
        )
      })}
    </div>
  )
}

/**
 * Last night on two devices, on one scale: the device in use as a solid dot on
 * its lane, the other as an open diamond. Never averaged. 298 × 146.
 */
function DeviceLanesChart({
  used,
  other,
  scale = [50, 70],
  note,
}: {
  used: { device: string; value: number }
  other: { device: string; value: number }
  scale?: [number, number]
  note: React.ReactNode
}) {
  const x = (v: number) => 4 + ((v - scale[0]) * 296) / (scale[1] - scale[0])
  const ticks = [0, 1, 2, 3, 4].map((i) => scale[0] + (i * (scale[1] - scale[0])) / 4)
  return (
    <div
      role="img"
      aria-label={`${used.device}, used: ${used.value}. ${other.device}: ${other.value}.`}
      className="relative h-[146px] w-full shrink-0 text-xs leading-[1.25]"
    >
      <span className="absolute top-0 left-1 font-medium text-foreground">{used.device}, used</span>
      <span className="absolute top-[50px] left-1 text-subtle">{other.device}</span>
      {[29, 79].map((top) => (
        <span key={top} aria-hidden className="absolute left-1 h-px w-[296px] bg-brand/20 dark:bg-white/20" style={{ top }} />
      ))}
      <span
        aria-hidden
        className="absolute top-[29px] size-4 -translate-1/2 rounded-full bg-brand dark:bg-primary"
        style={{ left: x(used.value) }}
      />
      <span
        aria-hidden
        className="absolute top-[79px] size-[11px] -translate-1/2 rotate-45 border-2 border-brand bg-background dark:border-primary"
        style={{ left: x(other.value) }}
      />
      {ticks.map((t) => (
        <span key={t} aria-hidden className="absolute top-[97px] -translate-x-1/2 text-subtle" style={{ left: x(t) }}>
          {t}
        </span>
      ))}
      <span className="absolute top-32 left-1 text-subtle">{note}</span>
    </div>
  )
}

type PairReading = { label: string; upper: number; lower: number; when: "morning" | "evening" | "latest" }

/**
 * Blood pressure this week: one capsule per reading from the bottom number to
 * the top, filled for mornings and outlined for evenings, the latest in solid
 * violet with its numbers. Dashed lines are example limits. 340 × 188.
 */
function PairsWeekChart({ readings, limits = [140, 90] }: { readings: PairReading[]; limits?: [number, number] }) {
  const perUnit = (89.33 - 21.56) / (limits[0] - limits[1])
  const y = (v: number) => 21.56 + (limits[0] - v) * perUnit
  return (
    <div
      role="img"
      aria-label={readings.map((r) => `${r.label} ${r.upper} over ${r.lower}`).join(", ")}
      className="relative h-[188px] w-[340px] shrink-0 text-xs leading-[1.25]"
    >
      {limits.map((v) => (
        <span
          key={v}
          aria-hidden
          className="absolute left-1 w-[296px] -translate-y-1/2 border-t-[1.5px] border-dashed border-brand/50 dark:border-primary/50"
          style={{ top: y(v) }}
        />
      ))}
      {readings.map((r, i) => {
        const left = 19 + i * 54
        const latest = r.when === "latest"
        return (
          <React.Fragment key={i}>
            <span
              aria-hidden
              className={cn(
                "absolute w-2.5 rounded-[5px]",
                r.when === "morning" && "bg-brand/50 dark:bg-primary/60",
                r.when === "evening" && "border-2 border-brand/60 dark:border-primary/70",
                latest && "bg-brand dark:bg-primary"
              )}
              style={{ left, top: y(r.upper), height: y(r.lower) - y(r.upper) }}
            />
            {latest ? (
              <>
                <span className="absolute -translate-x-1/2 text-[13px] font-medium" style={{ left: left + 5, top: y(r.upper) - 18 }}>
                  {r.upper}
                </span>
                <span className="absolute -translate-x-1/2 text-[13px] font-medium" style={{ left: left + 5, top: y(r.lower) + 3 }}>
                  {r.lower}
                </span>
              </>
            ) : null}
            <span
              aria-hidden
              className={cn("absolute top-[148px] -translate-x-1/2", latest ? "font-medium text-foreground" : "text-subtle")}
              style={{ left: left + 5 }}
            >
              {r.label}
            </span>
          </React.Fragment>
        )
      })}
      <span aria-hidden className="absolute top-[174px] left-1.5 h-1.5 w-2.5 rounded-[3px] bg-brand/40 dark:bg-primary/50" />
      <span className="absolute top-[169px] left-[22px] text-subtle">Morning</span>
      <span aria-hidden className="absolute top-[174px] left-[86px] h-1.5 w-2.5 rounded-[3px] border-[1.5px] border-brand/60 dark:border-primary/70" />
      <span className="absolute top-[169px] left-[102px] text-subtle">Evening</span>
      <span className="absolute top-[169px] left-[159px] whitespace-nowrap text-subtle">
        Dashed: example limits, {limits[0]} over {limits[1]}
      </span>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Source card and actions                                                     */
/* -------------------------------------------------------------------------- */

/** Violet and lavender pills side by side ("Sync now", "Ask AI"). */
function ActionPair({ children }: { children: React.ReactNode }) {
  return <div className="flex w-full items-start gap-2.5">{children}</div>
}

function PrimaryAction({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <PredictButton block className={cn("min-w-0 flex-1", className)}>
      {children}
    </PredictButton>
  )
}

function SoftAction({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <PredictButton variant="accent" block className={cn("min-w-0 flex-1 text-sm leading-5", className)}>
      {children}
    </PredictButton>
  )
}

/** The card under the chart: where the reading came from, what it measures, and the actions. */
function SourceCard({
  device,
  detail,
  explain = "One number a night, taken while you sleep. Predict compares it with your own usual, not with other people.",
  children,
}: {
  device: React.ReactNode
  detail: React.ReactNode
  explain?: React.ReactNode
  /** The actions row. */
  children: React.ReactNode
}) {
  return (
    <PageCard className="gap-3">
      <MetricStoryRow title={device} description={detail} className="w-full rounded-[24px]" />
      <MetricExplain className="w-full">{explain}</MetricExplain>
      {children}
    </PageCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Sheets and toasts                                                           */
/* -------------------------------------------------------------------------- */

/** A glass sheet rising over the page from `top`, past the bottom edge. */
function PageSheet({
  top,
  title,
  lead,
  children,
}: {
  top: number
  title: React.ReactNode
  lead: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <GlassSurfaceCard
      role="dialog"
      aria-modal="true"
      aria-label={typeof title === "string" ? title : undefined}
      className="absolute inset-x-0 bottom-0 z-50 items-center gap-[15px] rounded-[40px] rounded-b-none px-[30px] pt-5 pb-10"
      style={{ top }}
    >
      <span aria-hidden className="h-[7px] w-[149px] shrink-0 rounded-[3.5px] bg-brand/50 dark:bg-primary/50" />
      <h2 className="w-full text-2xl leading-[1.2] font-medium">{title}</h2>
      <p className="w-full text-[15px] leading-[21px] text-subtle">{lead}</p>
      {children}
    </GlassSurfaceCard>
  )
}

/** A lavender fact inside a sheet ("Garmin Forerunner, used"). */
function SheetFact({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <MetricFact title={title} className="rounded-[24px] shadow-none">
      {children}
    </MetricFact>
  )
}

/** The violet frosted toast with an Undo at the end. */
function UndoToast({
  title,
  description,
  top,
}: {
  title: React.ReactNode
  description: React.ReactNode
  top: number
}) {
  return (
    <AppToast
      className="absolute left-6 z-50 h-[74px] w-[354px] border-[1.25px] border-white/85 bg-[linear-gradient(rgb(235_229_255/0.2),rgb(235_229_255/0.2)),linear-gradient(rgb(51_0_102/0.6),rgb(51_0_102/0.6))] py-2.5 pr-3 pl-[18px] text-white shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_14px_36px_rgb(20_0_56/0.38)] dark:border-white/20 dark:bg-[linear-gradient(rgb(235_229_255/0.1),rgb(235_229_255/0.1)),linear-gradient(rgb(51_0_102/0.75),rgb(51_0_102/0.75))]"
      style={{ top }}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 leading-[1.25]">
        <span className="text-[15px] font-medium">{title}</span>
        <span className="text-[13px]">{description}</span>
      </span>
      <button
        type="button"
        className="flex h-11 items-center rounded-full px-2 text-[15px] leading-[1.25] font-medium outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        Undo
      </button>
    </AppToast>
  )
}

/* -------------------------------------------------------------------------- */
/* Add a reading                                                               */
/* -------------------------------------------------------------------------- */

const fieldInput = "h-[52px] rounded-[30px] border-black/15 bg-tint px-4 text-base text-subtle dark:border-white/15 dark:bg-white/8"

/** A labelled pill field with an optional unit at the end ("120  mmHg"). */
function ReadingField({
  label,
  defaultValue,
  unit,
  invalid = false,
  inputMode,
  children,
}: {
  label: React.ReactNode
  defaultValue: string
  unit?: React.ReactNode
  /** Draws the warning outline. */
  invalid?: boolean
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"]
  /** Help or warning under the field. */
  children?: React.ReactNode
}) {
  return (
    <AppField invalid={invalid} className="gap-1.5">
      <AppFieldLabel className="ps-0">{label}</AppFieldLabel>
      <div className="relative w-full">
        <AppInput
          defaultValue={defaultValue}
          inputMode={inputMode}
          aria-invalid={invalid || undefined}
          className={cn(
            fieldInput,
            unit ? "pe-20" : undefined,
            invalid && "border-2 border-warning data-[invalid]:border-warning dark:border-warning"
          )}
        />
        {unit ? (
          <span className="pointer-events-none absolute inset-y-0 end-4 flex items-center text-sm leading-[1.25] text-subtle">
            {unit}
          </span>
        ) : null}
      </div>
      {children}
    </AppField>
  )
}

/** Help under a field. `tone="warning"` is the brown check-the-order line. */
function FieldNote({ tone = "help", children }: { tone?: "help" | "warning"; children: React.ReactNode }) {
  return (
    <AppFieldDescription
      className={cn(
        "ps-0",
        tone === "warning" ? "text-sm font-medium text-warning" : "text-[13px] text-subtle"
      )}
    >
      {children}
    </AppFieldDescription>
  )
}

/** The "Add blood pressure" form. `swapped` shows the numbers in the wrong order. */
function BloodPressureForm({ swapped = false }: { swapped?: boolean }) {
  return (
    <PageCard className="gap-3">
      <PageHeading title="Add blood pressure" lead="Add a reading by hand." />
      <ReadingField
        label="Top number (systolic)"
        defaultValue={swapped ? "80" : "120"}
        unit="mmHg"
        inputMode="numeric"
        invalid={swapped}
      />
      <ReadingField
        label="Bottom number (diastolic)"
        defaultValue={swapped ? "120" : "80"}
        unit="mmHg"
        inputMode="numeric"
        invalid={swapped}
      >
        {swapped ? (
          <FieldNote tone="warning">The top number should be higher than the bottom one. Check the order.</FieldNote>
        ) : null}
      </ReadingField>
      <ReadingField label="Time" defaultValue="Now" />
      <ReadingField label="Measured with" defaultValue="Home cuff">
        <FieldNote>The scale, cuff or meter you used, so readings from one device stay together.</FieldNote>
      </ReadingField>
      <PredictButton block>Save reading</PredictButton>
    </PageCard>
  )
}

export {
  ActionPair,
  BloodPressureForm,
  DeviceLanesChart,
  GapWeekChart,
  GroupLabel,
  MetricPage,
  MetricText,
  MetricTitle,
  NoReadingHead,
  NoteChip,
  PageCard,
  PageHeading,
  PageSheet,
  PairsWeekChart,
  PrimaryAction,
  SheetFact,
  SoftAction,
  SourceCard,
  UndoToast,
  type PairReading,
}
