"use client"

import { TwinAgeCard } from "@workspace/ui/predict/health/twin-age-card"

export function TwinAgeCardOffUnder18Demo() {
  return (
    <div className="w-full max-w-[382px]">
      <TwinAgeCard state="off-under-18" />
    </div>
  )
}
