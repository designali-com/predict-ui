"use client"

import * as React from "react"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@ui-sdk/react/collapsible"
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "cn"

import { ChevronRightIcon } from "./icons"

// Wearable metrics: the small glyphs at the start of a metric row, the
// Day / Week / Month switch, the week and night charts, and the rows under
// them ("Wearable metrics · cards and elements" in Figma). Everything is drawn
// in the brand violet through `currentColor`, so it follows the theme.

/* -------------------------------------------------------------------------- */
/* Glyphs, 56 × 36                                                             */
/* -------------------------------------------------------------------------- */

type GlyphProps = Omit<React.ComponentProps<"svg">, "values">

const PAST = 0.6
const BAND = 0.12

/** The 56 × 36 frame every metric glyph is drawn in. */
function GlyphFrame({
  viewBox = "0 0 56 36",
  className,
  children,
  ...props
}: GlyphProps) {
  return (
    <svg
      data-slot="metric-glyph"
      width={56}
      height={36}
      viewBox={viewBox}
      fill="none"
      overflow="visible"
      aria-hidden="true"
      className={cn("shrink-0 text-brand dark:text-primary", className)}
      {...props}
    >
      {children}
    </svg>
  )
}

/**
 * Readings against your usual range: a pale band with the past readings as
 * small dots and the latest as a big one ("Resting heart rate", "HRV").
 * `values` run 0 (bottom of the band) to 1 (top); the last one is the latest.
 */
function RangeDotsGlyph({ values, ...props }: GlyphProps & { values: number[] }) {
  const past = values.slice(0, -1)
  const last = values.at(-1)
  const y = (v: number) => 23 - v * 12
  return (
    <GlyphFrame {...props}>
      <rect y={8} width={56} height={18} rx={5} fill="currentColor" fillOpacity={BAND} />
      {past.map((v, i) => (
        <circle key={i} cx={5 + i * 10} cy={y(v)} r={2.6} fill="currentColor" fillOpacity={PAST} />
      ))}
      {last !== undefined ? <circle cx={48} cy={y(last)} r={4.5} fill="currentColor" /> : null}
    </GlyphFrame>
  )
}

/**
 * Readings along one line ("Walking average", "Blood oxygen"). `values` run
 * 0 (left) to 1 (right); the last one is the latest and drawn large.
 */
function LineDotsGlyph({ values, ...props }: GlyphProps & { values: number[] }) {
  const past = values.slice(0, -1)
  const last = values.at(-1)
  const x = (v: number) => 0.5 + v * 56
  return (
    <GlyphFrame viewBox="0.5 0 56 36" {...props}>
      <path d="M0.5 18H56.5" stroke="currentColor" strokeOpacity={0.25} strokeLinecap="round" />
      {past.map((v, i) => (
        <circle key={i} cx={x(v)} cy={18} r={2.6} fill="currentColor" fillOpacity={PAST} />
      ))}
      {last !== undefined ? <circle cx={x(last)} cy={18} r={4.5} fill="currentColor" /> : null}
    </GlyphFrame>
  )
}

/**
 * A bar per period ("Hourly heart rate"). `values` run 0 to 1 of the tallest
 * bar (22px); the last bar is the latest and drawn solid.
 */
function BarsGlyph({ values, ...props }: GlyphProps & { values: number[] }) {
  return (
    <GlyphFrame {...props}>
      {values.map((v, i) => {
        const h = Math.max(4, v * 22)
        const isLast = i === values.length - 1
        return (
          <rect
            key={i}
            x={1 + i * 6.2}
            y={26 - h}
            width={4}
            height={h}
            rx={2}
            fill="currentColor"
            fillOpacity={isLast ? 1 : 0.5}
          />
        )
      })}
    </GlyphFrame>
  )
}

/**
 * How far a total got, with a tick at your usual ("Time asleep"). Both are
 * 0 to 1 of the track.
 */
function ProgressGlyph({
  value,
  usual,
  ...props
}: GlyphProps & { value: number; usual?: number }) {
  return (
    <GlyphFrame {...props}>
      <rect y={13} width={56} height={10} rx={5} fill="currentColor" fillOpacity={BAND} />
      <rect y={13} width={Math.min(1, value) * 56} height={10} rx={5} fill="currentColor" />
      {usual !== undefined ? (
        <rect x={usual * 56 - 0.75} y={8} width={1.5} height={20} className="fill-foreground" />
      ) : null}
    </GlyphFrame>
  )
}

/**
 * Columns of counts with the latest on top of the middle one
 * ("Breathing rate"). `columns` are dot counts from the bottom.
 */
function StackGlyph({ columns, ...props }: GlyphProps & { columns: number[] }) {
  const width = 26
  const left = (56 - width) / 2
  const step = columns.length > 1 ? 16 / (columns.length - 1) : 0
  const tallest = Math.max(0, ...columns)
  return (
    <GlyphFrame {...props}>
      <rect x={left} y={2} width={width} height={32} rx={5} fill="currentColor" fillOpacity={BAND} />
      {columns.flatMap((count, c) =>
        Array.from({ length: count }, (_, i) => (
          <circle
            key={`${c}-${i}`}
            cx={left + 5 + c * step}
            cy={30 - i * 6}
            r={2.4}
            fill="currentColor"
            fillOpacity={PAST}
          />
        ))
      )}
      <circle cx={28} cy={30 - tallest * 6 - 2} r={4.5} fill="currentColor" />
    </GlyphFrame>
  )
}

/**
 * Change from a baseline ("Wrist temperature, change"). `values` run -1 to 1
 * around the line; the last is the latest, joined to the line by a stem.
 */
function ChangeGlyph({ values, ...props }: GlyphProps & { values: number[] }) {
  const past = values.slice(0, -1)
  const last = values.at(-1)
  const y = (v: number) => 18 - v * 7
  return (
    <GlyphFrame viewBox="0.6 0 56 36" {...props}>
      <path d="M0.6 18H56.6" stroke="currentColor" strokeOpacity={0.5} strokeWidth={1.2} strokeLinecap="round" />
      {past.map((v, i) => (
        <circle key={i} cx={6.6 + i * 12} cy={y(v)} r={2.6} fill="currentColor" fillOpacity={PAST} />
      ))}
      {last !== undefined ? (
        <>
          <path d={`M46.6 18V${y(last) + 1}`} stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
          <circle cx={46.6} cy={y(last)} r={4.5} fill="currentColor" />
        </>
      ) : null}
    </GlyphFrame>
  )
}

/**
 * The five readings of the Daily score, each in its usual-range pill. Indexes
 * in `outside` sit below their pill; `current` is drawn solid. 46 × 30.
 */
function DailyScoreGlyph({
  outside = [],
  current,
  count = 5,
  className,
  ...props
}: GlyphProps & { outside?: number[]; current: number; count?: number }) {
  return (
    <svg
      data-slot="daily-score-glyph"
      width={46}
      height={30}
      viewBox="0 0 46 30"
      fill="none"
      overflow="visible"
      aria-hidden="true"
      className={cn("shrink-0 text-brand dark:text-primary", className)}
      {...props}
    >
      {Array.from({ length: count }, (_, i) => {
        const x = i * 9.5
        const isOutside = outside.includes(i)
        return (
          <React.Fragment key={i}>
            <rect x={x} y={6} width={7} height={18} rx={3.5} fill="currentColor" fillOpacity={BAND} />
            <circle
              cx={x + 3.5}
              cy={isOutside ? 28 : 15}
              r={3.2}
              fill="currentColor"
              fillOpacity={i === current ? 1 : PAST}
            />
          </React.Fragment>
        )
      })}
    </svg>
  )
}

/* -------------------------------------------------------------------------- */
/* Range switch                                                                */
/* -------------------------------------------------------------------------- */

/**
 * Day / Week / Month: a tinted track whose white pill slides to the choice.
 * On ui-sdk's SegmentedControl, so it is one tab stop with arrow keys.
 */
function MetricRangeTabs<T extends string>({
  options,
  value,
  defaultValue,
  onValueChange,
  className,
  "aria-label": ariaLabel = "Range",
}: {
  options: readonly { value: T; label: React.ReactNode }[]
  value?: T
  defaultValue?: T
  onValueChange?: (value: T) => void
  className?: string
  "aria-label"?: string
}) {
  return (
    <SegmentedControl
      aria-label={ariaLabel}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (next !== null) onValueChange?.(next as T)
      }}
      className={cn("relative isolate flex w-full gap-1 rounded-[22px] bg-tint p-1 dark:bg-white/8", className)}
    >
      <SegmentedControlIndicator
        className={cn(
          "absolute -z-10 rounded-[18px] border border-lavender bg-background",
          "top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width)",
          "transition-[left,width] duration-200 ease-out data-[activation-direction=none]:transition-none"
        )}
      />
      {options.map((option) => (
        <SegmentedControlItem
          key={option.value}
          value={option.value}
          className="flex h-9 flex-1 items-center justify-center rounded-[18px] text-sm leading-[1.25] text-subtle outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-checked:font-medium data-checked:text-brand dark:data-checked:text-primary"
        >
          {option.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

/* -------------------------------------------------------------------------- */
/* Week chart: readings against your usual range                               */
/* -------------------------------------------------------------------------- */

/** A tick label on the right of the chart, centred on its dashed edge. */
function EdgeLabel({ top, children }: { top: number; children: React.ReactNode }) {
  return (
    <span
      className="absolute left-[312px] -translate-y-1/2 text-[13px] leading-[1.25] font-medium text-foreground"
      style={{ top }}
    >
      {children}
    </span>
  )
}

function DashedEdge({ top }: { top: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute left-1 w-[296px] -translate-y-1/2 border-t-[1.5px] border-dashed border-brand/50 dark:border-primary/50"
      style={{ top }}
    />
  )
}

/**
 * One reading a day against your usual range: the band with dashed edges,
 * a dot per day and the latest drawn large. 340 × 166.
 */
function UsualRangeChart({
  low,
  high,
  days,
  caption = "Your usual so far",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  low: number
  high: number
  /** Oldest first; the last is the latest ("Last night"). */
  days: { label: string; value: number }[]
  caption?: React.ReactNode
}) {
  const bandTop = 44.8
  const bandBottom = 95.2
  const perUnit = (bandBottom - bandTop) / (high - low)
  const y = (v: number) => bandTop + (high - v) * perUnit
  return (
    <div
      data-slot="usual-range-chart"
      role="img"
      aria-label={`${days.map((d) => `${d.label} ${d.value}`).join(", ")}. Usual ${low} to ${high}.`}
      className={cn("relative h-[166px] w-[340px] shrink-0", className)}
      {...props}
    >
      <span className="absolute top-[26px] left-1.5 text-xs leading-none text-subtle">{caption}</span>
      <span
        aria-hidden="true"
        className="absolute left-0 w-[304px] rounded-[10px] bg-brand/10 dark:bg-primary/15"
        style={{ top: bandTop, height: bandBottom - bandTop }}
      />
      <DashedEdge top={bandTop} />
      <DashedEdge top={bandBottom} />
      <EdgeLabel top={bandTop}>{high}</EdgeLabel>
      <EdgeLabel top={bandBottom}>{low}</EdgeLabel>
      {days.map((day, i) => {
        const isLast = i === days.length - 1
        const cx = 22 + i * 44
        return (
          <React.Fragment key={i}>
            <span
              aria-hidden="true"
              className={cn(
                "absolute -translate-1/2 rounded-full bg-brand dark:bg-primary",
                isLast ? "size-4" : "size-3 opacity-60"
              )}
              style={{ left: cx, top: y(day.value) }}
            />
            <span
              aria-hidden="true"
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

/* -------------------------------------------------------------------------- */
/* Night chart: time asleep and sleep stages                                   */
/* -------------------------------------------------------------------------- */

type SleepStage = "awake" | "rem" | "light" | "deep"

const stageRows: { stage: SleepStage; label: string; opacity: number }[] = [
  { stage: "awake", label: "Awake", opacity: 0.2 },
  { stage: "rem", label: "REM", opacity: 0.36 },
  { stage: "light", label: "Light", opacity: 0.54 },
  { stage: "deep", label: "Deep", opacity: 0.82 },
]

/**
 * The night at a glance: time asleep against your usual on top, then the
 * stages as a hypnogram with steps between them. 340 × 186.
 */
function SleepStages({
  asleepMinutes,
  usualMinutes,
  scaleMinutes = 570,
  usualLabel,
  segments,
  start,
  end,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  asleepMinutes: number
  usualMinutes: number
  /** Minutes the top track stands for. */
  scaleMinutes?: number
  usualLabel: React.ReactNode
  /** In order through the night. */
  segments: { stage: SleepStage; minutes: number }[]
  start: React.ReactNode
  end: React.ReactNode
}) {
  const track = 300
  const left = 50
  const plotWidth = 290
  const gap = 1
  const total = segments.reduce((sum, s) => sum + s.minutes, 0)
  const perMinute = (plotWidth - gap * (segments.length - 1)) / total
  const rowTop = (stage: SleepStage) => 68 + stageRows.findIndex((r) => r.stage === stage) * 24
  const tickX = (usualMinutes / scaleMinutes) * track

  let cursor = left
  const blocks = segments.map((segment) => {
    const x = cursor
    const w = segment.minutes * perMinute
    cursor += w + gap
    return { ...segment, x, w }
  })

  return (
    <div
      data-slot="sleep-stages"
      className={cn("relative h-[186px] w-[340px] shrink-0", className)}
      {...props}
    >
      <span
        className="absolute -top-0.5 -translate-x-full pr-1 text-xs leading-[1.25] whitespace-nowrap text-subtle"
        style={{ left: tickX }}
      >
        {usualLabel}
      </span>
      <span aria-hidden="true" className="absolute top-5 left-0 h-4 rounded-lg bg-brand/10 dark:bg-primary/15" style={{ width: track }} />
      <span
        aria-hidden="true"
        className="absolute top-5 left-0 h-4 rounded-lg bg-brand dark:bg-primary"
        style={{ width: Math.min(1, asleepMinutes / scaleMinutes) * track }}
      />
      <span aria-hidden="true" className="absolute top-3.5 h-7 w-0.5 -translate-x-1/2 rounded-full bg-foreground" style={{ left: tickX }} />

      {stageRows.map((row) => (
        <span
          key={row.stage}
          className="absolute left-0 text-xs leading-[1.25] text-subtle"
          style={{ top: rowTop(row.stage) + 0.7 }}
        >
          {row.label}
        </span>
      ))}

      <div aria-hidden="true">
        {blocks.map((block, i) => {
          const prev = blocks[i - 1]
          const opacity = stageRows.find((r) => r.stage === block.stage)?.opacity ?? 1
          const top = rowTop(block.stage)
          const stepTop = prev ? Math.min(rowTop(prev.stage), top) + 8.5 : 0
          const stepHeight = prev ? Math.abs(rowTop(prev.stage) - top) : 0
          return (
            <React.Fragment key={i}>
              {prev ? (
                <span
                  className="absolute w-px -translate-x-1/2 rounded-full bg-brand/20 dark:bg-primary/30"
                  style={{ left: block.x, top: stepTop, height: stepHeight }}
                />
              ) : null}
              <span
                className="absolute h-[17px] bg-brand dark:bg-primary"
                style={{
                  left: block.x,
                  top,
                  width: block.w,
                  opacity,
                  borderRadius: Math.min(5, block.w / 2),
                }}
              />
            </React.Fragment>
          )
        })}
      </div>

      <span className="absolute top-[166px] left-[50px] text-xs leading-[1.25] text-subtle">{start}</span>
      <span className="absolute top-[166px] right-0 text-xs leading-[1.25] text-subtle">{end}</span>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Rows and cards around the charts                                            */
/* -------------------------------------------------------------------------- */

const storyRowClass =
  "relative flex w-full items-center gap-3.5 rounded-[28px] border border-lavender bg-lavender py-[13px] pr-3.5 pl-5 text-start shadow-surface outline-none dark:border-white/10 dark:bg-white/8"

/**
 * A lavender row under a chart: what it adds up to ("One of the five in your
 * Daily score") or where it came from ("Apple Watch"). Opens something.
 */
function MetricStoryRow({
  leading,
  title,
  description,
  className,
  ...props
}: Omit<ButtonPrimitive.Props, "title"> & {
  leading?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <ButtonPrimitive
      data-slot="metric-story-row"
      className={cn(
        storyRowClass,
        "transition-colors hover:bg-[color-mix(in_oklch,var(--lavender),var(--brand)_5%)] focus-visible:ring-2 focus-visible:ring-brand/40",
        className
      )}
      {...props}
    >
      {leading}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 leading-[1.25]">
        <span className="text-[15px] font-medium text-brand dark:text-primary">{title}</span>
        {description ? <span className="text-sm text-foreground">{description}</span> : null}
      </span>
      <ChevronRightIcon className="shrink-0 text-faint" />
    </ButtonPrimitive>
  )
}

/** "What this measures": a lavender row that opens to explain the metric. */
function MetricExplain({
  title = "What this measures",
  children,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Collapsible>, "title" | "children"> & {
  title?: React.ReactNode
  /** The explanation shown when open. */
  children?: React.ReactNode
}) {
  return (
    <Collapsible
      data-slot="metric-explain"
      className={cn(storyRowClass, "flex-col items-stretch gap-0 p-0", className)}
      {...props}
    >
      <CollapsibleTrigger className="group/explain flex w-full items-center gap-3.5 rounded-[28px] py-[13px] pr-3.5 pl-5 text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
        <span className="flex-1 text-[15px] leading-[1.25] font-medium text-foreground">{title}</span>
        <ChevronRightIcon className="shrink-0 rotate-90 text-faint transition-transform group-data-open/explain:-rotate-90" />
      </CollapsibleTrigger>
      <CollapsiblePanel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0">
        <p className="px-5 pb-4 text-sm leading-5 text-subtle">{children}</p>
      </CollapsiblePanel>
    </Collapsible>
  )
}

/** A lavender fact card in a sheet: "Source / Apple Watch, last night". */
function MetricFact({
  title,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { title: React.ReactNode }) {
  return (
    <div
      data-slot="metric-fact"
      className={cn(
        "flex w-full flex-col gap-1 rounded-[40px] border border-lavender bg-lavender px-[18px] py-3.5 shadow-surface dark:border-white/10 dark:bg-white/8",
        className
      )}
      {...props}
    >
      <p className="text-[17px] leading-[1.2] font-medium text-foreground">{title}</p>
      <p className="text-sm leading-5 text-subtle">{children}</p>
    </div>
  )
}

/** The big reading on a metric card: "58 bpm … Last night". */
function MetricHeadline({
  value,
  unit,
  when,
  size = "lg",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  value: React.ReactNode
  unit?: React.ReactNode
  when?: React.ReactNode
  /** `lg` is 56px ("58"), `md` 46px ("7 h 40 m"). */
  size?: "lg" | "md"
}) {
  return (
    <div data-slot="metric-headline" className={cn("flex w-full items-baseline gap-2", className)} {...props}>
      <span
        className={cn(
          "leading-[1.25] font-medium whitespace-nowrap text-foreground tabular-nums",
          size === "lg" ? "text-[56px]" : "text-[46px]"
        )}
      >
        {value}
      </span>
      {unit ? <span className="text-lg leading-[1.25] whitespace-nowrap text-subtle">{unit}</span> : null}
      <span className="flex-1" />
      {when ? <span className="text-sm leading-[1.25] whitespace-nowrap text-subtle">{when}</span> : null}
    </div>
  )
}

export {
  BarsGlyph,
  ChangeGlyph,
  DailyScoreGlyph,
  LineDotsGlyph,
  MetricExplain,
  MetricFact,
  MetricHeadline,
  MetricRangeTabs,
  MetricStoryRow,
  ProgressGlyph,
  RangeDotsGlyph,
  SleepStages,
  StackGlyph,
  UsualRangeChart,
  type SleepStage,
}
