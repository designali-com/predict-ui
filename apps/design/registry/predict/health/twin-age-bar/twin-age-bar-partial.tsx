"use client"

import { TwinAgeBar } from "@workspace/ui/predict/health/twin-age-bar"

export function TwinAgeBarPartialDemo() {
  return (
    <div className="w-full max-w-[342px]">
      <TwinAgeBar fill="partial" calendarAge={38} biologicalAge={41} />
    </div>
  )
}
