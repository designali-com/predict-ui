"use client"

import { SleepWeek } from "@workspace/ui/predict/health/sleep-week"

export function SleepWeekMissedNight() {
  return (
    <div className="w-full max-w-[342px]">
      <SleepWeek form="length" range={7} fill="missed-night" />
    </div>
  )
}
