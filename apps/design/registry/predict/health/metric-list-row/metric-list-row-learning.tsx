"use client"

import { MetricListRow, type MetricListRowGlyph } from "@workspace/ui/predict/health/metric-list-row"

const glyphs: MetricListRowGlyph[] = [
  "night-length",
  "nights",
  "stacked",
  "spot",
  "change",
  "stream",
  "totals",
  "estimate",
  "pair",
  "moments",
  "trend",
  "methods",
]

export function MetricListRowLearning() {
  return (
    <div className="flex w-full max-w-[342px] flex-col">
      {glyphs.map((glyph, i) => (
        <MetricListRow key={glyph} glyph={glyph} state="learning" nightsToGo={9} divider={i < glyphs.length - 1} />
      ))}
    </div>
  )
}
