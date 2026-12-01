"use client"

import { CardSpotChecks } from "@workspace/ui/predict/health/card-spot-checks"

export function CardSpotChecksSingleChecks() {
  return (
    <div className="w-full max-w-[382px]">
      <CardSpotChecks state="single-checks" />
    </div>
  )
}
