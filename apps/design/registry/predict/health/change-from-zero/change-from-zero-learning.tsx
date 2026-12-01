"use client"

import { ChangeFromZero } from "@workspace/ui/predict/health/change-from-zero"

export function ChangeFromZeroLearning() {
  return (
    <div className="w-full max-w-[342px]">
      <ChangeFromZero range={7} fill="learning" />
    </div>
  )
}
