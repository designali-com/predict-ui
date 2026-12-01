"use client"

import { StageTrack } from "@workspace/ui/predict/app/indicators"
import {
  SurfaceCard,
  SurfaceCardHeader,
  SurfaceCardTitle,
} from "@workspace/ui/predict/app/surface-card"

export function IndicatorsDemo() {
  return (
    <SurfaceCard tone="dark" className="w-[370px] max-w-full gap-4 bg-[rgb(51_0_102)] font-app">
      <SurfaceCardHeader>
        <SurfaceCardTitle>Your sample is at the lab</SurfaceCardTitle>
      </SurfaceCardHeader>
      <StageTrack stages={["Collected", "At the lab", "Report"]} current={1} />
    </SurfaceCard>
  )
}
