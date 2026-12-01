"use client"

import * as React from "react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { TodayGlyph, type TodayGlyphForm } from "@workspace/ui/predict/health/today-glyph"
import { cn } from "@workspace/ui/lib/utils"

// "Card/Today/Tile": one measure in the Today grid, 180 by 176, on G2 glass.
// Header glyph and title, the number, the date, and a 146 by 24 mini chart
// pinned 16px from the bottom so charts line up across a row. Learning keeps
// the date; night measures count nights, the others say "Building your usual".

type TodayTileForm = "nights" | "spot" | "sleep" | "totals" | "estimate" | "pair" | "trend" | "change"

type TodayTileState = "filled" | "learning"

type TodayTileProps = Omit<React.ComponentProps<"div">, "title"> & {
  form?: TodayTileForm
  state?: TodayTileState
  title?: string
  value?: React.ReactNode
  unit?: React.ReactNode
  date?: React.ReactNode
  /** The learning line. Defaults to "<n> nights to your usual" or "Building your usual". */
  note?: React.ReactNode
  /**
   * Seven readings, oldest first, for the mini chart. bpm on `nights`, hours on
   * `sleep`, steps on `totals`, kg on `trend`, °C change on `change`.
   */
  values?: number[]
  /** Seven [systolic, diastolic] readings on `pair`. */
  pairs?: [number, number][]
  /** Nights recorded so far, on a learning night measure. */
  nightsSoFar?: number
  nightsNeeded?: number
  /** Opens the metric page. The whole tile becomes the button. */
  onOpen?: () => void
}

type FormDefaults = {
  title: string
  value: string
  unit?: string
  glyph: TodayGlyphForm
  values?: number[]
}

const forms: Record<TodayTileForm, FormDefaults> = {
  nights: { title: "Resting heart rate", value: "58", unit: "bpm", glyph: "nights", values: [57.2, 58.1, 57.4, 59, 57.3, 58.2, 58] },
  spot: { title: "Blood oxygen", value: "97", unit: "%", glyph: "spot" },
  sleep: { title: "Asleep", value: "7h40m", glyph: "night-length", values: [7.2, 6.8, 7.9, 7.5, 6.5, 8.1, 7.67] },
  totals: { title: "Steps", value: "8,420", glyph: "totals", values: [6100, 9800, 7400, 11200, 5600, 8900, 8420] },
  estimate: { title: "VO2 max", value: "42", unit: "ml/kg/min", glyph: "estimate" },
  pair: { title: "Blood pressure", value: "128/82", unit: "mmHg", glyph: "pair" },
  trend: { title: "Weight", value: "72.4", unit: "kg", glyph: "trend", values: [72.9, 72.8, 72.7, 72.7, 72.55, 72.5, 72.4] },
  change: { title: "Wrist temperature", value: "+0.3", unit: "°C", glyph: "change", values: [0.1, -0.2, 0, 0.2, -0.1, 0.1, 0.3] },
}

const samplePairs: [number, number][] = [
  [126, 80],
  [131, 78],
  [124, 79],
  [129, 81],
  [127, 80],
  [133, 80],
  [128, 82],
]

const nightForms = new Set<TodayTileForm>(["nights", "sleep"])

/** Mark centre x: 3 + i × 23, newest at 141. */
const markX = (i: number) => 3 + i * 23
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

function Bar({ i, top, height, last }: { i: number; top: number; height: number; last: boolean }) {
  return (
    <rect
      x={markX(i) - 2}
      y={top}
      width={4}
      height={Math.max(2, height)}
      rx={1}
      className={last ? "fill-foreground" : "fill-subtle"}
    />
  )
}

function DotsLine({ ys }: { ys: number[] }) {
  const points = ys.map((y, i) => `${markX(i)},${y}`).join(" ")
  const last = ys.length - 1
  return (
    <>
      <polyline points={points} strokeWidth={1.2} strokeLinejoin="round" className="fill-none stroke-foreground/60" />
      {ys.map((y, i) =>
        i === last ? (
          <g key={i}>
            <circle cx={markX(i)} cy={y} r={4.25} strokeWidth={1.2} className="fill-none stroke-subtle" />
            <circle cx={markX(i)} cy={y} r={2.5} className="fill-foreground" />
          </g>
        ) : (
          <circle key={i} cx={markX(i)} cy={y} r={2.5} className="fill-foreground" />
        )
      )}
    </>
  )
}

function MiniChart({ form, values, pairs }: { form: TodayTileForm; values: number[]; pairs: [number, number][] }) {
  const n = Math.min(7, form === "pair" ? pairs.length : values.length)
  const last = n - 1
  let marks: React.ReactNode = null
  if (form === "nights") marks = <DotsLine ys={values.slice(0, n).map((bpm) => clamp(20 - (bpm - 57) * (16 / 3), 2, 22))} />
  if (form === "trend") marks = <DotsLine ys={values.slice(0, n).map((kg) => clamp(4 + (72.9 - kg) * 32, 2, 22))} />
  if (form === "sleep" || form === "totals") {
    const scale = form === "sleep" ? 10 : 12000
    marks = values.slice(0, n).map((v, i) => {
      const h = clamp((v / scale) * 24, 2, 24)
      return <Bar key={i} i={i} top={24 - h} height={h} last={i === last} />
    })
  }
  if (form === "pair") {
    marks = pairs.slice(0, n).map(([sys, dia], i) => {
      const top = clamp(((140 - sys) * 24) / 65, 0, 24)
      const bottom = clamp(((140 - dia) * 24) / 65, 0, 24)
      return (
        <rect
          key={i}
          x={markX(i) - 2}
          y={top}
          width={4}
          height={Math.max(2, bottom - top)}
          rx={2}
          className={i === last ? "fill-foreground" : "fill-subtle"}
        />
      )
    })
  }
  if (form === "change") {
    marks = (
      <>
        <rect x={0} y={11.5} width={146} height={1} className="fill-foreground/36 dark:fill-white/36" />
        {values.slice(0, n).map((c, i) => {
          const len = Math.max(2, Math.abs(c) * 36)
          const top = c === 0 ? 11 : c > 0 ? 12 - len : 12
          return <Bar key={i} i={i} top={clamp(top, 0, 22)} height={Math.min(len, 12)} last={i === last} />
        })}
      </>
    )
  }
  return marks
}

/** The 14-slot learning row for night measures: recorded nights filled, the rest open rings. */
function NightsRow({ soFar, needed }: { soFar: number; needed: number }) {
  const pitch = 132 / Math.max(1, needed - 1)
  return (
    <>
      {Array.from({ length: needed }, (_, i) =>
        i < soFar ? (
          <circle key={i} cx={2.5 + i * pitch} cy={12} r={2.5} className="fill-foreground" />
        ) : (
          <circle key={i} cx={2.5 + i * pitch} cy={12} r={2.1} strokeWidth={0.9} className="fill-none stroke-subtle" />
        )
      )}
    </>
  )
}

const caption = "text-[13px] leading-[1.3] text-subtle"

function TodayTile({
  form = "nights",
  state = "filled",
  title,
  value,
  unit,
  date = "Sun 22 Nov",
  note,
  values,
  pairs = samplePairs,
  nightsSoFar = 5,
  nightsNeeded = 14,
  onOpen,
  className,
  ...props
}: TodayTileProps) {
  const d = forms[form]
  const learning = state === "learning"
  const isNight = nightForms.has(form)
  const shownTitle = title ?? d.title
  const shownValue = value ?? d.value
  const shownUnit = unit ?? d.unit
  const shownValues = values ?? d.values ?? []
  const left = Math.max(0, nightsNeeded - nightsSoFar)
  // Wrist temperature hides its number while learning: its baseline is not named yet.
  const hideValue = learning && form === "change"
  const shownDate = hideValue ? null : form === "estimate" ? <>{date} · Estimate</> : date
  const shownNote =
    note ?? (learning ? (isNight ? `${left} ${left === 1 ? "night" : "nights"} to your usual` : "Building your usual") : null)
  const hasChart = !hideValue && !["spot", "estimate"].includes(form)

  const chartLabel = learning && isNight
    ? `${nightsSoFar} of ${nightsNeeded} nights. ${left} more before your usual.`
    : `${shownTitle}, the last ${Math.min(7, form === "pair" ? pairs.length : shownValues.length)} readings.`

  const unitText = typeof shownUnit === "string" ? ` ${shownUnit}` : ""
  const openLabel = `${shownTitle}${hideValue ? "" : `, ${typeof shownValue === "string" ? shownValue : ""}${unitText}`}${
    typeof date === "string" && !hideValue ? `, ${date}` : ""
  }. Opens ${shownTitle}.`

  return (
    <GlassCard
      material="tinted"
      data-slot="today-tile"
      data-form={form}
      data-state={state}
      className={cn(
        "relative isolate flex h-[176px] w-[180px] shrink-0 flex-col items-start gap-2 rounded-[20px] border border-white/90 bg-lavender p-4 font-app text-foreground shadow-[0_10px_34px_-8px_rgb(11_6_17/0.18),inset_0_1px_0_rgb(255_255_255/0.55),inset_0_-1px_0_rgb(255_255_255/0.05)] dark:border-white/10 dark:shadow-[0_10px_34px_-8px_rgb(0_0_0/0.5)]",
        onOpen && "transition-transform duration-140 ease-out has-[[data-slot=today-tile-open]:active]:scale-[0.97] motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <div className="flex w-full items-center gap-1.5">
        <TodayGlyph form={d.glyph} size={20} />
        <p className="min-w-0 flex-1 text-[13px] leading-[1.3] font-medium break-words text-subtle">{shownTitle}</p>
      </div>
      {hideValue ? null : (
        <p className="flex w-full flex-wrap items-baseline gap-x-1 whitespace-nowrap">
          <span className="text-[28px] leading-[1.05] font-medium tracking-[-0.02em] tabular-nums">{shownValue}</span>
          {shownUnit ? <span className={caption}>{shownUnit}</span> : null}
        </p>
      )}
      {shownDate ? <p className={cn(caption, "w-full")}>{shownDate}</p> : null}
      {shownNote ? <p className={cn(caption, "w-full")}>{shownNote}</p> : null}
      {hasChart ? (
        <svg
          role="img"
          aria-label={chartLabel}
          width={146}
          height={24}
          viewBox="0 0 146 24"
          overflow="visible"
          className="absolute bottom-[15px] left-4"
        >
          {learning && isNight ? (
            <NightsRow soFar={Math.min(nightsSoFar, nightsNeeded)} needed={nightsNeeded} />
          ) : (
            <MiniChart form={form} values={shownValues} pairs={pairs} />
          )}
        </svg>
      ) : null}
      {onOpen ? (
        <button
          type="button"
          data-slot="today-tile-open"
          aria-label={openLabel}
          onClick={onOpen}
          className="absolute inset-0 z-10 cursor-pointer rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />
      ) : null}
    </GlassCard>
  )
}

export { TodayTile, type TodayTileForm, type TodayTileProps, type TodayTileState }
