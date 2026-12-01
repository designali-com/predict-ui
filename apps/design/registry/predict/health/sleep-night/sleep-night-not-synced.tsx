"use client"

import { SleepNight } from "@workspace/ui/predict/health/sleep-night"

export function SleepNightNotSynced() {
  return (
    <div className="w-full max-w-[342px]">
      <SleepNight form="length" fill="not-synced" />
    </div>
  )
}
