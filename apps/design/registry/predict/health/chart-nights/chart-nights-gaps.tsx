"use client"

import { ChartNights } from "@workspace/ui/predict/health/chart-nights"

export function ChartNightsGaps() {
  return (
    <div className="flex flex-col gap-6">
      <ChartNights range={7} fill="missed-nights" />
      <ChartNights range={30} fill="not-synced" />
    </div>
  )
}
