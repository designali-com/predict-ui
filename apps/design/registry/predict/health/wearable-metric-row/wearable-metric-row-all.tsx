"use client"

import { WearableMetricRow, type WearableMetricGlyph } from "@workspace/ui/predict/health/wearable-metric-row"

const glyphs: WearableMetricGlyph[] = [
  "nights",
  "nights-outside",
  "night-length",
  "stacked",
  "change",
  "stream",
  "totals",
  "estimate",
  "pair",
  "moments",
  "trend",
  "spot",
  "methods",
]

export function WearableMetricRowAll() {
  return (
    <div className="flex w-full max-w-[366px] flex-col gap-px overflow-hidden rounded-[28px]">
      {glyphs.map((glyph) => (
        <WearableMetricRow key={glyph} glyph={glyph} />
      ))}
    </div>
  )
}
