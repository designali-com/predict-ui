"use client"

import { TwinAgeCard } from "@workspace/ui/predict/health/twin-age-card"

export function TwinAgeCardLearningDemo() {
  return (
    <div className="w-full max-w-[382px]">
      <TwinAgeCard state="learning" markersIn={12} markersTotal={24} />
    </div>
  )
}
