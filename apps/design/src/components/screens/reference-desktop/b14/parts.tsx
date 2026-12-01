import * as React from "react"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopPage, GoodToKnow, StatTile, StatusChip } from "../b01/parts"

// Shared parts of the "Reference layouts > Desktop views" frames, batch b14
// (Wearable: Sleep, Activity, Clinic analyser). The page chrome, the tiles, the
// status chip and "Good to know" come read-only from b01; this file adds the
// 14-day trend card with its usual-range band, the metric page and the
// sleep-stages list.

export { DesktopPage, GoodToKnow }

export const PLACEHOLDER = "Placeholder content for design review. Values are examples."
export const NOT_REVIEWED = "Placeholder values for design review. Not clinically reviewed."

/* ------------------------------------------------------------------ trend */

const CHART_W = 966
const CHART_H = 200
/** The line sits 8px inside the frame, as in Figma. */
const INSET = 8

/**
 * A 966 × 200 line over the last 14 days: a lavender usual-range band through the
 * middle, the line plotted between `min` (bottom) and `max` (top), the newest
 * reading a dot.
 */
function TrendChart({
  values,
  min,
  max,
  label,
}: {
  values: number[]
  min: number
  max: number
  label: string
}) {
  const x = (i: number) => INSET + (i * (CHART_W - INSET * 2)) / Math.max(values.length - 1, 1)
  const y = (v: number) => INSET + (1 - (v - min) / (max - min || 1)) * (CHART_H - INSET * 2)
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(" ")
  const last = values.length - 1
  return (
    <svg
      role="img"
      aria-label={label}
      width={CHART_W}
      height={CHART_H}
      viewBox={`0 0 ${CHART_W} ${CHART_H}`}
      className="max-w-full overflow-visible text-brand dark:text-primary"
    >
      <rect x={0} y={60} width={CHART_W} height={80} rx={10} className="fill-lavender opacity-70 dark:fill-white/10" />
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {last >= 0 ? <circle cx={x(last)} cy={y(values[last]!)} r={5} fill="currentColor" /> : null}
    </svg>
  )
}

/** The lavender trend card: a 72px value and unit, a status chip, the line and its two dates. */
export function TrendCard({
  value,
  unit,
  status = "In your usual range",
  values,
  min,
  max,
  label,
}: {
  value: string
  unit: string
  status?: React.ReactNode
  values: number[]
  min: number
  max: number
  label: string
}) {
  return (
    <SurfaceCard tone="lavender" padding="md" className="w-full gap-2.5">
      <p className="flex items-end gap-2 leading-none whitespace-nowrap">
        <span className="text-[72px] font-medium text-foreground tabular-nums">{value}</span>
        <span className="pb-1 text-lg text-subtle">{unit}</span>
      </p>
      <span className="self-start">
        <StatusChip>{status}</StatusChip>
      </span>
      <TrendChart values={values} min={min} max={max} label={label} />
      <div className="flex w-full justify-between text-xs leading-none text-subtle">
        <span>14 days ago</span>
        <span>Latest</span>
      </div>
    </SurfaceCard>
  )
}

/* ------------------------------------------------------------------ pages */

/**
 * A wearable measure on desktop: the trend card on the left; low / average / high
 * tiles and "Good to know" on the right. The line runs between low and high.
 */
export function MetricPage({
  title,
  value,
  unit,
  values,
  stats,
}: {
  title: string
  value: string
  unit: string
  /** 14 daily readings, oldest first. */
  values: number[]
  stats: [low: string, average: string, high: string]
}) {
  const [low, average, high] = stats
  return (
    <DesktopPage
      title={title}
      aside={
        <>
          <div className="flex w-full gap-2.5">
            <StatTile label="Low" value={low} />
            <StatTile label="Average" value={average} />
            <StatTile label="High" value={high} />
          </div>
          <GoodToKnow>{NOT_REVIEWED}</GoodToKnow>
        </>
      }
    >
      <TrendCard
        value={value}
        unit={unit}
        values={values}
        min={Math.min(Number(low), ...values)}
        max={Math.max(Number(high), ...values)}
        label={`${title} over the last 14 days`}
      />
    </DesktopPage>
  )
}

/** Sleep stages: one row per stage with its time and a status chip, in a lavender card. */
export function StagesCard({ stages }: { stages: { name: string; time: string; status: string }[] }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
      <ListGroup divided className="divide-border">
        {stages.map((stage) => (
          <ListRow
            key={stage.name}
            static
            className="gap-2.5 px-3 py-3.5"
            title={<span className="font-medium">{stage.name}</span>}
            meta={stage.time}
            trailing={<StatusChip>{stage.status}</StatusChip>}
          />
        ))}
      </ListGroup>
    </SurfaceCard>
  )
}
