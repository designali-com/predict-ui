"use client"

import { ChartDotsOnScale } from "@workspace/ui/predict/health/chart-dots-on-scale"

export function ChartDotsOnScaleOffScale() {
  return (
    <div className="flex flex-col gap-6">
      <ChartDotsOnScale range={7} fill="off-scale" />
      <ChartDotsOnScale range={90} fill="off-scale" />
    </div>
  )
}
