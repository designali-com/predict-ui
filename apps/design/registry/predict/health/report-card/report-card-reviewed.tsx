"use client"

import { ReportCard } from "@workspace/ui/predict/health/report-card"

export function ReportCardReviewedDemo() {
  return (
    <div className="w-full max-w-[382px]">
      <ReportCard state="reviewed" />
    </div>
  )
}
