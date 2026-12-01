"use client"

import { SleepWeek } from "@workspace/ui/predict/health/sleep-week"

export function SleepWeekSelected() {
  return (
    <div className="w-full max-w-[342px]">
      <SleepWeek form="when-you-slept" range={7} fill="selected" />
    </div>
  )
}
