"use client"

import { ReportCard } from "@workspace/ui/predict/health/report-card"

export function ReportCardReadingDemo() {
  return (
    <div className="w-full max-w-[382px]">
      <ReportCard state="reading" progress={0.5} />
    </div>
  )
}
