"use client"

import { MetricPageCard } from "@workspace/ui/predict/health/metric-page-card"

export function MetricPageCardStale() {
  return <MetricPageCard state="stale" unsyncedNights={4} since="Wed 18 Nov" />
}
