"use client"

import { PlusIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

export function PredictButtonSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 font-app">
      <PredictButton size="lg">Large</PredictButton>
      <PredictButton size="md">Medium</PredictButton>
      <PredictButton size="sm">Small</PredictButton>
      <PredictButton size="xs" variant="soft">Connect</PredictButton>
      <PredictButton size="icon" variant="soft" aria-label="Add">
        <PlusIcon />
      </PredictButton>
      <PredictButton size="icon-lg" aria-label="Add">
        <PlusIcon />
      </PredictButton>
    </div>
  )
}
