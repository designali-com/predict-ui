"use client"

import { ChartPairs } from "@workspace/ui/predict/health/chart-pairs"

export function ChartPairsFewReadings() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartPairs range={7} fill="few-readings" />
    </div>
  )
}
