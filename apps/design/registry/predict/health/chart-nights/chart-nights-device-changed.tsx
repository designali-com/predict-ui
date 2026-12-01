"use client"

import { ChartNights } from "@workspace/ui/predict/health/chart-nights"

export function ChartNightsDeviceChanged() {
  return (
    <div className="flex flex-col gap-6">
      <ChartNights range={7} fill="device-changed" />
      <ChartNights range={30} fill="device-changed" />
    </div>
  )
}
