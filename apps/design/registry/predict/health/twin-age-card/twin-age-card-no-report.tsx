"use client"

import { TwinAgeCard } from "@workspace/ui/predict/health/twin-age-card"

export function TwinAgeCardNoReportDemo() {
  return (
    <div className="w-full max-w-[382px]">
      <TwinAgeCard state="no-report" />
    </div>
  )
}
