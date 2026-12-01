"use client"

import { SleepNight } from "@workspace/ui/predict/health/sleep-night"

export function SleepNightPartMissing() {
  return (
    <div className="w-full max-w-[342px]">
      <SleepNight form="stages" fill="part-missing" />
    </div>
  )
}
