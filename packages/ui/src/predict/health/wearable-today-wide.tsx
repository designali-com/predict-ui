"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Today card / Wide" (Wearable metrics): a white card, 362 by 214, at the top
// of Today. Last night shows the five measures, each against its usual so far
// (a violet column; the dot sits outside it when the night was outside). Sleep
// shows time asleep as a bar with a tick at your usual.

type WearableTodayWideCard = "five-measures" | "sleep"

type WearableMeasure = {
  /** "Heart". */
  label: string
  /** "58". */
  value: string
  /** Where the dot sits: 0 is the bottom of the usual, 1 the top. Below 0 or above 1 is outside it. */
  at: number
  /** `zero`: a change from baseline, drawn on a zero line instead of a column. */
  baseline?: "usual" | "zero"
  /** The measure that the summary is about. Drawn larger and solid. */
  current?: boolean
}

type WearableTodayWideProps = Omit<React.ComponentProps<"div">, "title"> & {
  card?: WearableTodayWideCard
  title?: React.ReactNode
  /** The line under the title on `five-measures`. */
  summary?: React.ReactNode
  measures?: WearableMeasure[]
  /** The big reading on `sleep` ("7 h 40 m"). */
  value?: React.ReactNode
  /** The line under the reading on `sleep`. */
  caption?: React.ReactNode
  /** Hours asleep, usual hours, and the hours the whole track stands for. */
  asleep?: number
  usual?: number
  scale?: number
  /** Left label under the bar ("11:10 pm to 7:10 am"). */
  window?: React.ReactNode
  /** Right label under the bar ("8 h 20 m, usual"). */
  usualLabel?: React.ReactNode
}

const sampleMeasures: WearableMeasure[] = [
  { label: "Sleep", value: "7 h 40 m", at: -0.15, current: true },
  { label: "Heart", value: "58", at: 0.45 },
  { label: "HRV", value: "62", at: 0.75 },
  { label: "Breathing", value: "14", at: 0.5 },
  { label: "Wrist", value: "+0.1", at: 0.6, baseline: "zero" },
]

function placeLabel(m: WearableMeasure) {
  if (m.baseline === "zero") return `${m.label} ${m.value}, ${m.at >= 0.5 ? "above" : "below"} baseline`
  return `${m.label} ${m.value}, ${m.at < 0 ? "under" : m.at > 1 ? "over" : "inside"} your usual`
}

/** One measure: a 28 × 56 usual column (or a zero line), the dot, the label and value. */
function Column({ m }: { m: WearableMeasure }) {
  const size = m.current ? 14 : 10
  // Column runs y 0 to 56; the dot centre is inside when 0 ≤ at ≤ 1, or 7px past the edge when outside.
  const centre = m.baseline === "zero" ? 28 - (m.at - 0.5) * 20 : m.at < 0 ? 56 + 3 + size / 2 : m.at > 1 ? -3 - size / 2 : 56 - 8 - m.at * 40
  return (
    <div className="flex w-16 flex-col items-center">
      <div className="relative h-[78px] w-7">
        {m.baseline === "zero" ? (
          <span aria-hidden className="absolute top-7 left-0 h-[1.5px] w-7 rounded-full bg-brand dark:bg-primary" />
        ) : (
          <span aria-hidden className="absolute inset-x-0 top-0 h-14 rounded-[10px] bg-brand/10 dark:bg-primary/15" />
        )}
        <span
          aria-hidden
          className={cn("absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full", m.current ? "bg-brand dark:bg-primary" : "bg-brand/60 dark:bg-primary/70")}
          style={{ top: centre, width: size, height: size }}
        />
      </div>
      <span className="text-[13px] leading-[1.25] whitespace-nowrap">{m.label}</span>
      <span className="text-[13px] leading-[1.25] font-medium whitespace-nowrap">{m.value}</span>
    </div>
  )
}

function WearableTodayWide({
  card = "five-measures",
  title,
  summary = "4 of 5 in your usual range. Sleep was 40 min under.",
  measures = sampleMeasures,
  value = "7 h 40 m",
  caption = "40 min under your usual",
  asleep = 7 + 40 / 60,
  usual = 8 + 20 / 60,
  scale = 9.5,
  window = "11:10 pm to 7:10 am",
  usualLabel = "8 h 20 m, usual",
  className,
  ...props
}: WearableTodayWideProps) {
  const sleep = card === "sleep"
  const fill = Math.min(1, Math.max(0, asleep / scale))
  const tick = Math.min(1, Math.max(0, usual / scale))

  return (
    <div
      data-slot="wearable-today-wide"
      data-card={card}
      className={cn(
        "flex min-h-[214px] w-full max-w-[362px] flex-col rounded-[36px] border border-lavender bg-background px-[21px] pt-[19px] pb-4 font-app text-foreground dark:border-white/10",
        className
      )}
      {...props}
    >
      <h3 className="text-[20px] leading-[1.25]">{title ?? (sleep ? "Sleep" : "Last night")}</h3>
      {sleep ? (
        <>
          <p className="mt-2 text-[36px] leading-[1.25] font-medium whitespace-nowrap tabular-nums">{value}</p>
          <p className="mt-1 text-sm leading-[1.25]">{caption}</p>
          <div
            role="img"
            aria-label={`Asleep ${value}. Usual ${usualLabel}.`}
            className="relative mt-6 h-4 w-full rounded-lg bg-brand/10 dark:bg-primary/15"
          >
            <span aria-hidden className="absolute inset-y-0 left-0 rounded-lg bg-brand dark:bg-primary" style={{ width: `${fill * 100}%` }} />
            <span aria-hidden className="absolute -top-1.5 h-7 w-0.5 bg-foreground" style={{ left: `calc(${tick * 100}% - 1px)` }} />
          </div>
          <div className="mt-[18px] flex w-full justify-between gap-2 text-[13px] leading-[1.25] whitespace-nowrap text-subtle">
            <span>{window}</span>
            <span>{usualLabel}</span>
          </div>
        </>
      ) : (
        <>
          <p className="mt-2.5 text-sm leading-[1.25]">{summary}</p>
          <div role="img" aria-label={measures.map(placeLabel).join(". ") + "."} className="mt-3 flex w-full justify-between">
            {measures.slice(0, 5).map((m) => (
              <Column key={m.label} m={m} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export { WearableTodayWide, type WearableMeasure, type WearableTodayWideCard, type WearableTodayWideProps }
