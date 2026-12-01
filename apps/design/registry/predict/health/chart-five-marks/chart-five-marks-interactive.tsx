"use client"

import * as React from "react"

import { ChartFiveMarks } from "@workspace/ui/predict/health/chart-five-marks"

export function ChartFiveMarksInteractive() {
  const [picked, setPicked] = React.useState<string | null>(null)
  return (
    <div className="flex flex-col items-center gap-3">
      <ChartFiveMarks inUsual={4} fill="all-worn" onPartSelect={(part) => setPicked(part.label)} />
      <p className="font-app text-[13px] text-subtle" aria-live="polite">
        {picked ? `Opens ${picked}` : "Tap a measure"}
      </p>
    </div>
  )
}
