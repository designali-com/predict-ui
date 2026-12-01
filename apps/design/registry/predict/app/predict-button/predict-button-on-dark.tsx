"use client"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

export function PredictButtonOnDark() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 rounded-[40px] bg-[rgb(51_0_102)] p-6 font-app">
      <PredictButton variant="on-dark" size="md">Add an older report</PredictButton>
      <PredictButton variant="accent" size="md">Tell me when it’s ready</PredictButton>
    </div>
  )
}
