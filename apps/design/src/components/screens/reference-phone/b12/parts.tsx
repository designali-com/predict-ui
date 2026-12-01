import * as React from "react"

import { GoodToKnow, LavenderCard, MeasureList, type MeasureRow } from "../../app-map/b01/parts"
import { MetricCard, ScoreRing, StatTiles, StatusChip } from "../../app-map/b05/parts"
import { WhitePage } from "../../app-map/b11/parts"

// Shared parts of reference phone batch 12. These "Predict White" variants and
// "Wearable" heart, breathing and glucose pages repeat the app map's white
// pages, so the pieces are imported read-only from there: the white page with
// its back button and five-tab dock (app-map b11), the lavender card of rows and
// "Good to know" (b01), and the Form ring, status chip, 14-day reading card and
// Low / Average / High tiles (b05). Built here: the three page shapes they make.

const DETAIL_NOTE = "Placeholder values for design review. Not clinically reviewed."
const OVERVIEW_NOTE = "Placeholder content for design review. Values are examples."

/** A group overview: back, the 30px title and its lead, a card of rows that open, "Good to know". */
export function OverviewPage({ title, lead, rows }: { title: string; lead: string; rows: MeasureRow[] }) {
  return (
    <WhitePage title={title} lead={lead}>
      <MeasureList rows={rows} />
      <GoodToKnow>{OVERVIEW_NOTE}</GoodToKnow>
    </WhitePage>
  )
}

/**
 * One reading's page: back, the title, the big value and unit "In your usual
 * range" over the last 14 readings, the Low / Average / High tiles, "Good to know".
 * `points` are the 14 y positions on the 314 × 120 chart (8 is the top).
 */
export function ReadingPage({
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
        chartLabel={`${title} over the last 14 days, latest ${value} ${unit}`}
      />
      <StatTiles
        stats={[
          { label: "Low", value: low },
          { label: "Average", value: average },
          { label: "High", value: high },
        ]}
      />
      <GoodToKnow>{DETAIL_NOTE}</GoodToKnow>
    </WhitePage>
  )
}

/** A Form variant: the title and variant name, Form 76 on the ring, "Steady", the dock on Home. */
export function FormVariantPage({ title, variant }: { title: string; variant: string }) {
  return (
    <WhitePage title={title} lead={variant} back={false} dock="home">
      <LavenderCard padding="lg" className="items-center gap-3">
        <ScoreRing score={76} label="Form" />
        <StatusChip>Steady</StatusChip>
      </LavenderCard>
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </WhitePage>
  )
}
