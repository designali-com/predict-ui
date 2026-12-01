"use client"

import { StageTrack } from "@workspace/ui/predict/app/indicators"

export function IndicatorsStageTrack() {
  const stages = ["Booked", "Collected", "At the lab", "Report"]
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-6 font-app">
      <StageTrack tone="default" stages={stages} current={0} />
      <StageTrack tone="default" stages={stages} current={2} />
      <StageTrack tone="default" stages={stages} current={3} />
    </div>
  )
}
