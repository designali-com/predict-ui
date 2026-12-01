"use client"

import * as React from "react"
import { AppDock, type DockTab } from "@workspace/ui/predict/app/app-dock"

export function AppDockDemo() {
  const [tab, setTab] = React.useState<DockTab>("today")
  return (
    <div
      data-slot="app-screen"
      className="relative h-[180px] w-[402px] max-w-full overflow-hidden rounded-[35px] bg-[linear-gradient(160deg,var(--lavender),var(--background)_70%)] font-app text-foreground ring-1 ring-foreground/10"
    >
      <p className="p-6 text-sm text-subtle">Selected: {tab}</p>
      <AppDock active={tab} onTabChange={setTab} />
    </div>
  )
}
