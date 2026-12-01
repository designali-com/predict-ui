"use client"

import { ReportCard } from "@workspace/ui/predict/health/report-card"

export function ReportCardAtTheLabDemo() {
  return (
    <div className="w-full max-w-[382px]">
      <ReportCard state="at-the-lab" />
    </div>
  )
}
