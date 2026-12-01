"use client"

import { SleepNight } from "@workspace/ui/predict/health/sleep-night"

export function SleepNightStages() {
  return (
    <div className="w-full max-w-[342px]">
      <SleepNight form="stages" fill="filled" />
    </div>
  )
}
