"use client"

import { ChartSlowTrend } from "@workspace/ui/predict/health/chart-slow-trend"

export function ChartSlowTrendFew() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartSlowTrend range={90} fill="few-weigh-ins" />
    </div>
  )
}
