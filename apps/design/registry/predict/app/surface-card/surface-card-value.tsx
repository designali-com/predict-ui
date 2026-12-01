"use client"

import { AppChip } from "@workspace/ui/predict/app/indicators"
import {
  SurfaceCard,
  SurfaceCardDescription,
  SurfaceCardEyebrow,
  SurfaceCardHeader,
  SurfaceCardTitle,
  SurfaceCardValue,
} from "@workspace/ui/predict/app/surface-card"

export function SurfaceCardValueDemo() {
  return (
    <SurfaceCard tone="lavender" className="w-[370px] max-w-full gap-4 font-app">
      <SurfaceCardHeader action={<AppChip tone="outline">Example</AppChip>}>
        <SurfaceCardEyebrow>Example, not your result</SurfaceCardEyebrow>
        <SurfaceCardTitle size="lg">Fasting glucose</SurfaceCardTitle>
      </SurfaceCardHeader>
      <SurfaceCardValue value="102" unit="mg/dL" />
      <SurfaceCardDescription size="xs">A little above your lab’s range of 70 to 99.</SurfaceCardDescription>
    </SurfaceCard>
  )
}
