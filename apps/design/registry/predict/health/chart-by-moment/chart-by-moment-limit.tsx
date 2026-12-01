"use client"

import { ChartByMoment } from "@workspace/ui/predict/health/chart-by-moment"

export function ChartByMomentLimit() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartByMoment range={90} fill="limit-no-number" />
    </div>
  )
}
