"use client"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

export function PredictButtonVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 font-app">
      <PredictButton variant="primary">Primary</PredictButton>
      <PredictButton variant="soft">Soft</PredictButton>
      <PredictButton variant="accent">Accent</PredictButton>
      <PredictButton variant="outline">Outline</PredictButton>
      <PredictButton variant="ghost">Ghost</PredictButton>
      <PredictButton variant="destructive">Delete</PredictButton>
    </div>
  )
}
