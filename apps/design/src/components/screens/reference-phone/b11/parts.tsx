// Shared parts of reference phone batch 11: the plain "white" reference pages
// (status bar, back tile, 30px title and lead, lavender cards 16px apart over
// the violet band, the five-tab dock). The app map already builds these
// frames' parts, so they are imported read-only from there; this file only
// composes them into the three layouts the batch repeats.

import * as React from "react"

import { GoodToKnow, LavenderCard } from "../../app-map/b01/parts"
import { MetricCard, ScoreRing, StatTiles, StatusChip } from "../../app-map/b05/parts"
import { WhitePage, type DockTab } from "../../app-map/b11/parts"

export { GoodToKnow, LavenderCard, MeasureList } from "../../app-map/b01/parts"
export { Hairline, StatusChip, SummaryCard, SwitchRow, WhiteField } from "../../app-map/b05/parts"
export { WhitePage } from "../../app-map/b11/parts"

/** The ring page: a 240px ring card with its status chip, then a note. */
export function RingPage({
  title,
  lead,
  score = 76,
  label = "Form",
  status = "Steady",
  dock,
  back = false,
}: {
  title: string
  lead: string
  score?: number
  label?: string
  status?: string
  dock?: DockTab
  back?: boolean
}) {
  return (
    <WhitePage title={title} lead={lead} back={back} dock={dock}>
      <LavenderCard padding="lg" className="items-center gap-3">
        <ScoreRing score={score} label={label} />
        <StatusChip>{status}</StatusChip>
      </LavenderCard>
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </WhitePage>
  )
}

/** The reading page: big value and unit, status chip, 14-day line, three tiles, a note. */
export function ReadingPage({
  title,
  value,
  unit,
  status,
  points,
  stats,
  note,
}: {
  title: string
  value: string
  unit: string
  status: string
  /** 14 y positions (8 top … 112 bottom), oldest first. */
  points: number[]
  stats: { label: string; value: string }[]
  note: React.ReactNode
}) {
  return (
    <WhitePage title={title}>
      <MetricCard
        value={value}
        unit={unit}
        status={status}
        points={points}
        chartLabel={`${title} over the last 14 days, ending at the latest reading.`}
      />
      <StatTiles stats={stats} />
      <GoodToKnow>{note}</GoodToKnow>
    </WhitePage>
  )
}
