"use client"

import { ChartDotsOnScale } from "@workspace/ui/predict/health/chart-dots-on-scale"

export function ChartDotsOnScaleDeviceChanged() {
  return <ChartDotsOnScale range={30} fill="device-changed" />
}
