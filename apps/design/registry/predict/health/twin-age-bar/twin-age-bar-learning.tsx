"use client"

import { TwinAgeBar } from "@workspace/ui/predict/health/twin-age-bar"

export function TwinAgeBarLearningDemo() {
  return (
    <div className="w-full max-w-[342px]">
      <TwinAgeBar fill="learning" />
    </div>
  )
}
