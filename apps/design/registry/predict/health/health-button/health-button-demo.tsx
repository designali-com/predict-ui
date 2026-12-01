"use client"

import { HealthButton } from "@workspace/ui/predict/health/health-button"

export function HealthButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <HealthButton variant="primary">Ask Predict AI</HealthButton>
      <HealthButton variant="glass">Ask Predict AI</HealthButton>
      <HealthButton variant="ghost">Ask Predict AI</HealthButton>
    </div>
  )
}
