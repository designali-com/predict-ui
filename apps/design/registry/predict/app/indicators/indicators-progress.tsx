"use client"

import { AppProgress } from "@workspace/ui/predict/app/indicators"

export function IndicatorsProgress() {
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-2 font-app">
      <span className="text-sm text-foreground">Together, 75% of the way</span>
      <AppProgress value={75} aria-label="Family goal" />
    </div>
  )
}
