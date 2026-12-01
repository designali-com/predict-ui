"use client"

import { MetricPageCard } from "@workspace/ui/predict/health/metric-page-card"

export function MetricPageCardStacked() {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-6">
      <MetricPageCard state="filled" layout="stacked" />
      <MetricPageCard state="loading" layout="stacked" />
    </div>
  )
}
