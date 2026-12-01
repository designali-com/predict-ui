"use client"

import { AppGlassBar, AppGlassCircle, AppScaledProvider } from "@workspace/ui/predict/app/app-glass"
import { GridIcon } from "@workspace/ui/predict/app/icons"

export function AppGlassScaled() {
  return (
    <div className="overflow-hidden rounded-[21px] ring-1 ring-foreground/10" style={{ width: 402 * 0.6, height: 160 * 0.6 }}>
      <div
        data-slot="app-screen"
        style={{ zoom: 0.6 }}
        className="flex h-[160px] w-[402px] items-center justify-center gap-3 bg-[linear-gradient(135deg,var(--lavender),var(--brand))] font-app text-foreground"
      >
        <AppScaledProvider scaled>
          <AppGlassCircle aria-label="Everything">
            <GridIcon />
          </AppGlassCircle>
          <AppGlassBar className="flex h-[60px] items-center px-6 text-base">Scaled to 60%</AppGlassBar>
        </AppScaledProvider>
      </div>
    </div>
  )
}
