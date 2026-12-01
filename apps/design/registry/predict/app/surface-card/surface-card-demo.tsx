"use client"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import {
  SurfaceCard,
  SurfaceCardDescription,
  SurfaceCardEyebrow,
  SurfaceCardHeader,
  SurfaceCardTitle,
} from "@workspace/ui/predict/app/surface-card"

export function SurfaceCardDemo() {
  return (
    <SurfaceCard className="w-[370px] max-w-full gap-4 font-app">
      <SurfaceCardHeader>
        <SurfaceCardEyebrow>Your next step</SurfaceCardEyebrow>
        <SurfaceCardTitle>Book your blood test</SurfaceCardTitle>
        <SurfaceCardDescription>A nurse comes to your home. It takes about 15 minutes.</SurfaceCardDescription>
      </SurfaceCardHeader>
      <PredictButton size="md" className="self-start">
        Pick a time
      </PredictButton>
    </SurfaceCard>
  )
}
