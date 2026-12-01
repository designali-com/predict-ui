"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Today card / Tile" (Wearable metrics): a white 176px square in the Today
// grid. The measure, its reading, a 140 by 44 chart in brand violet that fits
// the measure, and one line under it. Still learning counts nights in two rows
// of seven; No reading draws empty rings where the nights would be.

type WearableTodayTileKind =
  | "resting-heart-rate"
  | "hrv"
  | "steps"
  | "blood-pressure"
  | "glucose"
  | "weight"
  | "still-learning"
  | "no-reading"

type WearableTodayTileProps = Omit<React.ComponentProps<"div">, "title"> & {
  tile?: WearableTodayTileKind
  title?: React.ReactNode
  value?: React.ReactNode
  unit?: React.ReactNode
  caption?: React.ReactNode
  /**
   * Chart samples, oldest first. 0 to 1 within your usual on the heart tiles
   * (`null` is a night with no reading), 0 to 1 of the tallest bar on `steps`,
   * and 0 to 1 down the trend on `weight`.
   */
  values?: (number | null)[]
  /** Nights so far, on `still-learning` (of 14). */
  nightsSoFar?: number
  /** Opens the metric page. The whole tile becomes the button. */
  onOpen?: () => void
}

const tiles: Record<WearableTodayTileKind, { title: string; value: string; unit?: string; caption: string; values?: (number | null)[] }> = {
  "resting-heart-rate": { title: "Resting heart", value: "58", unit: "bpm", caption: "Inside usual so far", values: [0.6, 0.3, 0.7, 0.45, 0.25, 0.6, 0.5] },
  hrv: { title: "HRV, SDNN", value: "62", unit: "ms", caption: "Inside usual so far", values: [0.6, 0.3, 0.7, 0.45, 0.25, null, 0.6] },
  steps: { title: "Steps", value: "8,420", caption: "Yesterday", values: [0.7, 0.5, 1, 0.35, 0.6, 0.7, 0.65] },
  "blood-pressure": { title: "Blood pressure", value: "120/80", unit: "mmHg", caption: "Today, 7:30 am" },
  glucose: { title: "Glucose, fasting", value: "92", unit: "mg/dL", caption: "Today, 7:10 am" },
  weight: { title: "Weight", value: "72.4", unit: "kg", caption: "Mon 23 Nov", values: [0, 0.15, 0.25, 0.35, 0.5, 0.9] },
  "still-learning": { title: "Resting heart", value: "58", unit: "bpm", caption: "6 of 14 nights" },
  "no-reading": { title: "Resting heart", value: "No reading", caption: "Nothing since Sunday" },
}

const PAST = 0.6

function DashedRing({ cx, cy, r = 4 }: { cx: number; cy: number; r?: number }) {
  return <circle cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" strokeOpacity={PAST} strokeWidth={1.2} strokeDasharray="2 1.6" />
}

function Chart({ tile, values, nightsSoFar }: { tile: WearableTodayTileKind; values: (number | null)[]; nightsSoFar: number }) {
  const x = (i: number, n: number) => 10 + (i * 120) / Math.max(1, n - 1)
  switch (tile) {
    case "resting-heart-rate":
    case "hrv": {
      const n = values.length
      return (
        <>
          <rect x={0} y={8} width={140} height={28} rx={8} fill="currentColor" fillOpacity={0.12} />
          {values.map((v, i) => {
            const last = i === n - 1
            if (v === null) return <DashedRing key={i} cx={x(i, n)} cy={42} r={3} />
            const cy = 32 - Math.min(1, Math.max(0, v)) * 20
            return <circle key={i} cx={x(i, n)} cy={cy} r={last ? 6 : 3.5} fill="currentColor" fillOpacity={last ? 1 : PAST} />
          })}
        </>
      )
    }
    case "steps": {
      const n = values.length
      return (
        <>
          {values.map((v, i) => {
            const h = Math.max(4, (v ?? 0) * 40)
            return (
              <rect
                key={i}
                x={i * 21}
                y={44 - h}
                width={12}
                height={h}
                rx={2}
                fill="currentColor"
                fillOpacity={i === n - 1 ? 1 : 0.5}
              />
            )
          })}
        </>
      )
    }
    case "blood-pressure":
      return (
        <>
          <path d="M0 3H140M0 41H140" stroke="currentColor" strokeOpacity={PAST} strokeDasharray="3 3" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={11 + i * 25}
              y={14 + (i % 2 ? 2 : 0)}
              width={5}
              height={16}
              rx={2.5}
              fill="currentColor"
              fillOpacity={i === 4 ? 1 : PAST}
            />
          ))}
        </>
      )
    case "glucose":
      return (
        <>
          <path d="M0 22H140" stroke="currentColor" strokeOpacity={0.25} />
          <circle cx={60} cy={22} r={3.5} fill="currentColor" fillOpacity={PAST} />
          <circle cx={78} cy={22} r={3.5} fill="currentColor" fillOpacity={PAST} />
          <circle cx={68} cy={22} r={6} fill="currentColor" />
        </>
      )
    case "weight": {
      const n = values.length
      return (
        <>
          {values.map((v, i) => {
            const y = 8 + Math.min(1, Math.max(0, v ?? 0)) * 28
            return i === n - 1 ? (
              <circle key={i} cx={128} cy={y} r={6} fill="currentColor" />
            ) : (
              <rect key={i} x={i * 23} y={y - 1.5} width={16} height={3} rx={1.5} fill="currentColor" fillOpacity={PAST} />
            )
          })}
        </>
      )
    }
    case "still-learning":
      return (
        <>
          {Array.from({ length: 14 }, (_, i) => {
            const cx = 6 + (i % 7) * 20
            const cy = i < 7 ? 10 : 34
            if (i < nightsSoFar - 1) return <circle key={i} cx={cx} cy={cy} r={5} fill="currentColor" fillOpacity={PAST} />
            if (i === nightsSoFar - 1) return <circle key={i} cx={cx} cy={cy} r={5} fill="currentColor" />
            return <DashedRing key={i} cx={cx} cy={cy} />
          })}
        </>
      )
    case "no-reading":
      return (
        <>
          {Array.from({ length: 7 }, (_, i) =>
            i < 4 ? (
              <circle key={i} cx={6 + i * 20} cy={22} r={4.5} fill="currentColor" fillOpacity={PAST} />
            ) : (
              <DashedRing key={i} cx={6 + i * 20} cy={22} />
            )
          )}
        </>
      )
  }
}

function chartLabel(tile: WearableTodayTileKind, title: string, nightsSoFar: number) {
  if (tile === "still-learning") return `${nightsSoFar} of 14 nights. ${14 - nightsSoFar} more before your usual.`
  if (tile === "no-reading") return `${title}: no reading for the last 3 nights.`
  return `${title}, recent readings.`
}

function WearableTodayTile({
  tile = "resting-heart-rate",
  title,
  value,
  unit,
  caption,
  values,
  nightsSoFar = 6,
  onOpen,
  className,
  ...props
}: WearableTodayTileProps) {
  const d = tiles[tile]
  const shownTitle = title ?? d.title
  const shownValue = value ?? d.value
  const shownUnit = unit ?? d.unit
  const noReading = tile === "no-reading"
  const titleText = typeof shownTitle === "string" ? shownTitle : "Metric"

  return (
    <div
      data-slot="wearable-today-tile"
      data-tile={tile}
      className={cn(
        "relative flex size-44 shrink-0 flex-col rounded-[32px] border border-lavender bg-background px-[17px] pt-[15px] pb-3 font-app text-foreground dark:border-white/10",
        onOpen && "transition-transform duration-140 ease-out has-[button:active]:scale-[0.97] motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <p className="truncate text-[15px] leading-[1.25]">{shownTitle}</p>
      <p className="mt-1 flex h-10 items-baseline gap-2 whitespace-nowrap">
        <span className={cn("leading-[1.25] font-medium tabular-nums", noReading ? "text-[22px]" : "text-[32px]")}>{shownValue}</span>
        {shownUnit ? <span className="text-[13px] leading-[1.25] text-subtle">{shownUnit}</span> : null}
      </p>
      <svg
        role="img"
        aria-label={chartLabel(tile, titleText, nightsSoFar)}
        width={140}
        height={44}
        viewBox="0 0 140 44"
        overflow="visible"
        className="mt-3 shrink-0 text-brand dark:text-primary"
      >
        <Chart tile={tile} values={values ?? d.values ?? []} nightsSoFar={Math.min(14, Math.max(0, nightsSoFar))} />
      </svg>
      <p className="mt-auto truncate text-[13px] leading-[1.25] text-subtle">{caption ?? d.caption}</p>
      {onOpen ? (
        <button
          type="button"
          aria-label={`${titleText}${typeof shownValue === "string" ? `, ${shownValue}` : ""}${typeof shownUnit === "string" ? ` ${shownUnit}` : ""}. Opens ${titleText}.`}
          onClick={onOpen}
          className="absolute inset-0 cursor-pointer rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        />
      ) : null}
    </div>
  )
}

export { WearableTodayTile, type WearableTodayTileKind, type WearableTodayTileProps }
