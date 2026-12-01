"use client"

import { ChartByMoment } from "@workspace/ui/predict/health/chart-by-moment"

export function ChartByMomentOneMoment() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartByMoment range={30} fill="one-moment" />
    </div>
  )
}
