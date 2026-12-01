"use client"

import { WearableMetricRow } from "@workspace/ui/predict/health/wearable-metric-row"

export function WearableMetricRowStates() {
  return (
    <div className="flex w-full max-w-[366px] flex-col gap-px overflow-hidden rounded-[28px]">
      <WearableMetricRow glyph="learning" />
      <WearableMetricRow glyph="no-reading" />
    </div>
  )
}
