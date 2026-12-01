"use client"

import { ChartSensorDay } from "@workspace/ui/predict/health/chart-sensor-day"

export function ChartSensorDaySensorOff() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartSensorDay fill="sensor-off" />
    </div>
  )
}
