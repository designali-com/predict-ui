"use client"

import { SleepNight } from "@workspace/ui/predict/health/sleep-night"

export function SleepNightDemo() {
  return (
    <div className="w-full max-w-[342px]">
      <SleepNight form="length" fill="filled" />
    </div>
  )
}
