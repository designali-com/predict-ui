"use client"

import {
  GlassSurfaceCard,
  SurfaceCardDescription,
  SurfaceCardHeader,
  SurfaceCardTitle,
} from "@workspace/ui/predict/app/surface-card"

export function SurfaceCardGlass() {
  return (
    <div className="relative isolate flex w-full max-w-md items-center justify-center overflow-hidden rounded-[40px] bg-linear-to-br from-brand via-[#8f5bd8] to-lavender p-10 font-app">
      <GlassSurfaceCard className="w-full">
        <SurfaceCardHeader>
          <SurfaceCardTitle>Your sample is at the lab</SurfaceCardTitle>
          <SurfaceCardDescription>We will tell you when the report is ready.</SurfaceCardDescription>
        </SurfaceCardHeader>
      </GlassSurfaceCard>
    </div>
  )
}
