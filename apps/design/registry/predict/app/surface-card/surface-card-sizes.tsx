"use client"

import { SurfaceCard, SurfaceCardDescription, SurfaceCardTitle } from "@workspace/ui/predict/app/surface-card"

export function SurfaceCardSizes() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 font-app">
      <SurfaceCard radius="lg" padding="lg" className="gap-1">
        <SurfaceCardTitle size="sm">radius lg, padding lg</SurfaceCardTitle>
        <SurfaceCardDescription>40px corners, 24px padding.</SurfaceCardDescription>
      </SurfaceCard>
      <SurfaceCard radius="md" padding="md" className="gap-1">
        <SurfaceCardTitle size="sm">radius md, padding md</SurfaceCardTitle>
        <SurfaceCardDescription>24px corners, 20px padding.</SurfaceCardDescription>
      </SurfaceCard>
      <SurfaceCard radius="sm" padding="sm" className="gap-1">
        <SurfaceCardTitle size="sm">radius sm, padding sm</SurfaceCardTitle>
        <SurfaceCardDescription>16px corners, 16px padding.</SurfaceCardDescription>
      </SurfaceCard>
    </div>
  )
}
