"use client"

import { DayStream } from "@workspace/ui/predict/health/day-stream"

export function DayStreamPartialDay() {
  return (
    <div className="w-full max-w-[342px]">
      <DayStream range="day" fill="partial-day" />
    </div>
  )
}
