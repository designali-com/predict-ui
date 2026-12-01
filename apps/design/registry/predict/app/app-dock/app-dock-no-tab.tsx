"use client"

import { AppDock } from "@workspace/ui/predict/app/app-dock"

export function AppDockNoTab() {
  return (
    <div
      data-slot="app-screen"
      className="relative h-[140px] w-[402px] max-w-full overflow-hidden rounded-[35px] bg-[linear-gradient(160deg,var(--lavender),var(--background)_70%)] font-app text-foreground ring-1 ring-foreground/10"
    >
      <AppDock active={null} />
    </div>
  )
}
