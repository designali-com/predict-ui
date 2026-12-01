"use client"

import { TwinAgeBar } from "@workspace/ui/predict/health/twin-age-bar"

export function TwinAgeBarDemo() {
  return (
    <div className="w-full max-w-[342px]">
      <TwinAgeBar fill="filled" calendarAge={38} biologicalAge={41} />
    </div>
  )
}
