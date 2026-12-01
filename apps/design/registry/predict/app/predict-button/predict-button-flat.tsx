"use client"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

export function PredictButtonFlat() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 font-app">
      <PredictButton glass={false}>Primary</PredictButton>
      <PredictButton glass={false} variant="soft">Soft</PredictButton>
      <PredictButton disabled>Disabled</PredictButton>
    </div>
  )
}
