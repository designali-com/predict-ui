"use client"

import { DayStream } from "@workspace/ui/predict/health/day-stream"

export function DayStreamNotSynced() {
  return (
    <div className="w-full max-w-[342px]">
      <DayStream range="day" fill="not-synced" workout="07:10" />
    </div>
  )
}
