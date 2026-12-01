"use client"

import { CardSlowTrend } from "@workspace/ui/predict/health/card-slow-trend"

export function CardSlowTrendNothingSinceMonday() {
  return (
    <div className="w-full max-w-[382px]">
      <CardSlowTrend state="nothing-since-monday" />
    </div>
  )
}
