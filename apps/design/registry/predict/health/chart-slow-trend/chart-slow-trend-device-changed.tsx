"use client"

import { ChartSlowTrend } from "@workspace/ui/predict/health/chart-slow-trend"

export function ChartSlowTrendDeviceChanged() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartSlowTrend range={30} fill="device-changed" />
    </div>
  )
}
