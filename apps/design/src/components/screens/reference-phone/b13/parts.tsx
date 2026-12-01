import * as React from "react"

import { GoodToKnow, LavenderCard, MeasureList, type MeasureRow } from "../../app-map/b01/parts"
import { MetricCard, StatTiles, StatusChip, WhiteField, WhitePage } from "../../app-map/b05/parts"
import { PageAction } from "../../app-map/b07/parts"

// Shared parts of reference phone batch 13: the wearable pages for glucose,
// HRV, sleep and blood pressure. They repeat the app map's white pages, so the
// page, metric card, stat tiles, field, status chip, row list and "Good to
// know" are imported read-only from app-map b01, b05 and b07. Built here: the
// overview page (a list of rows), the 14-day metric page and the stage list.

export { GoodToKnow, PageAction, WhiteField, WhitePage }

/** An overview: title, lead, a lavender card of rows, "Good to know". */
export function OverviewPage({
  title,
  lead,
  rows,
}: {
  title: string
  lead: string
  rows: MeasureRow[]
}) {
  return (
    <WhitePage title={title} lead={lead}>
      <MeasureList rows={rows} />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}

/**
 * A metric over 14 days: the reading and its unit, "In your usual range", the
 * line (`points` are the 14 y positions in the 314 × 120 chart, top is 0), then
 * Low, Average and High.
 */
export function MetricPage({
  title,
  value,
  unit,
  points,
  chartLabel,
  low,
  average,
  high,
}: {
  title: string
  value: string
  unit: string
  points: number[]
  chartLabel: string
  low: string
  average: string
  high: string
}) {
  return (
    <WhitePage title={title}>
      <MetricCard
        value={value}
        unit={unit}
        status="In your usual range"
        points={points}
        chartLabel={chartLabel}
      />
      <StatTiles
        stats={[
          { label: "Low", value: low },
          { label: "Average", value: average },
          { label: "High", value: high },
        ]}
      />
      <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
    </WhitePage>
  )
}

/** A lavender card of stages: a 16px name, its time, a status chip; hairlines between. */
export function StageList({ stages }: { stages: { name: string; time: string; status: string }[] }) {
  return (
    <LavenderCard padding="none" className="p-2">
      <ul className="flex w-full flex-col">
        {stages.map((stage, index) => (
          <React.Fragment key={stage.name}>
            {index > 0 ? <li aria-hidden className="h-px w-full bg-[#dadada] dark:bg-white/10" /> : null}
            <li className="flex w-full items-center gap-2.5 px-3 py-3.5">
              <span className="flex-1 text-base leading-none font-medium text-foreground">{stage.name}</span>
              <span className="text-[15px] leading-none whitespace-nowrap text-subtle">{stage.time}</span>
              <StatusChip className="min-w-12">{stage.status}</StatusChip>
            </li>
          </React.Fragment>
        ))}
      </ul>
    </LavenderCard>
  )
}
