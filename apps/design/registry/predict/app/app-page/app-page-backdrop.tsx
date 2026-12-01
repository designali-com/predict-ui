"use client"

import { StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"

// The backdrop is placed for a full 402 × 874 screen, shown here at half size.
export function AppPageBackdrop() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {(["glow", "fade", "both"] as const).map((variant) => (
        <div key={variant} className="flex flex-col items-center gap-2">
          <div className="h-[437px] w-[201px] overflow-hidden rounded-[24px] border border-black/6 dark:border-white/10">
            <div className="relative isolate h-[874px] w-[402px] origin-top-left scale-50 bg-background font-app">
              <VioletBackdrop variant={variant} fadeHeight={114} />
              <StatusBar />
            </div>
          </div>
          <span className="text-sm text-muted-foreground">{variant}</span>
        </div>
      ))}
    </div>
  )
}
