"use client"

import { ChartEstimate } from "@workspace/ui/predict/health/chart-estimate"

export function ChartEstimateFew() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartEstimate range={90} fill="few-estimates" />
    </div>
  )
}
