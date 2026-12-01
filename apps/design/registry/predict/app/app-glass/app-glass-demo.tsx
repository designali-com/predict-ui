"use client"

import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"
import { GridIcon, PredictMark } from "@workspace/ui/predict/app/icons"

export function AppGlassDemo() {
  return (
    <div
      data-slot="app-screen"
      className="relative flex h-[160px] w-[402px] max-w-full items-center justify-center gap-3 overflow-hidden rounded-[35px] bg-[linear-gradient(135deg,var(--lavender),var(--brand))] font-app text-foreground ring-1 ring-foreground/10"
    >
      <AppGlassCircle aria-label="Everything">
        <GridIcon />
      </AppGlassCircle>
      <AppGlassBar className="flex h-[60px] items-center px-6 text-base">Today · Twin</AppGlassBar>
      <AppGlassCircle tone="primary" aria-label="Ask PREDICT">
        <PredictMark className="h-[20px] w-[18px]" />
      </AppGlassCircle>
    </div>
  )
}
