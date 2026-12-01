import * as React from "react"

import { GoodToKnow, LavenderCard, MeasureList, type MeasureRow } from "../../app-map/b01/parts"
import { MetricCard, StatTiles, StatusChip, WhitePage } from "../../app-map/b05/parts"

// Shared parts of reference phone batch 14, the "Wearable" reference pages.
// They repeat the app map's white pages, so the pieces are imported read-only:
// the white page, metric card, stat tiles and status chip (app-map b05), the
// lavender cards, "Good to know" and the measure list (b01), the full-page
// states and the sheet over a dimmed page (b02), and the tinted fields (b04).
// Built here: the metric detail page and the list page with "Good to know".

export { GoodToKnow, LavenderCard, MeasureList, StatusChip, WhitePage }
export { SheetOption, SheetPage, SecondaryAction, StatePage } from "../../app-map/b02/parts"
export { TintField } from "../../app-map/b04/parts"
export { Hairline, SummaryCard } from "../../app-map/b05/parts"

const PLACEHOLDER_VALUES = "Placeholder values for design review. Not clinically reviewed."
export const PLACEHOLDER_CONTENT = "Placeholder content for design review. Values are examples."

/**
 * A wearable metric: the big reading, "In your usual range", the 14-day line,
 * Low / Average / High tiles and "Good to know".
 */
export function MetricDetailPage({
  title,
  value,
  unit,
  points,
  low,
  average,
  high,
}: {
  title: string
  value: string
  unit: string
  /** 14 y positions in the 120px-tall chart (0 is the top). */
  points: number[]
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
        chartLabel={`${title} over the last 14 days, ending at ${value} ${unit}.`}
      />
      <StatTiles
        stats={[
          { label: "Low", value: low },
          { label: "Average", value: average },
          { label: "High", value: high },
        ]}
      />
      <GoodToKnow>{PLACEHOLDER_VALUES}</GoodToKnow>
    </WhitePage>
  )
}

/** A white page with a lead, a lavender list of rows and "Good to know". */
export function MeasureListPage({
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
      <GoodToKnow>{PLACEHOLDER_CONTENT}</GoodToKnow>
    </WhitePage>
  )
}
