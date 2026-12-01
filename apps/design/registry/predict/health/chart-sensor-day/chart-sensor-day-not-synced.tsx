"use client"

import { ChartSensorDay } from "@workspace/ui/predict/health/chart-sensor-day"

export function ChartSensorDayNotSynced() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartSensorDay fill="not-synced" />
    </div>
  )
}
