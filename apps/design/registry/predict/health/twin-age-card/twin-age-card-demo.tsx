"use client"

import { TwinAgeCard } from "@workspace/ui/predict/health/twin-age-card"

export function TwinAgeCardDemo() {
  return (
    <div className="w-full max-w-[382px]">
      <TwinAgeCard state="age-with-gap" biologicalAge={41} calendarAge={38} date="12 Nov" />
    </div>
  )
}
