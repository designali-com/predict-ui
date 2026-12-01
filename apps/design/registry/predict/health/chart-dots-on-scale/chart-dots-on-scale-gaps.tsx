"use client"

import { ChartDotsOnScale } from "@workspace/ui/predict/health/chart-dots-on-scale"

export function ChartDotsOnScaleGaps() {
  return (
    <div className="flex flex-col gap-6">
      <ChartDotsOnScale range={7} fill="missed-nights" />
      <ChartDotsOnScale range={30} fill="not-synced" />
    </div>
  )
}
