"use client"

import { MetricPageCard } from "@workspace/ui/predict/health/metric-page-card"

export function MetricPageCardNoNumber() {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-6">
      <MetricPageCard state="no-data" />
      <MetricPageCard state="error" />
      <MetricPageCard state="disconnected" />
    </div>
  )
}
