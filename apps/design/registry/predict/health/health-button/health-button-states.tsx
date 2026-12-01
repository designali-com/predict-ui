"use client"

import { HealthButton, type HealthButtonState, type HealthButtonStyle } from "@workspace/ui/predict/health/health-button"

const variants: HealthButtonStyle[] = ["primary", "glass", "ghost"]
const states: HealthButtonState[] = ["default", "pressed", "disabled", "focus"]

export function HealthButtonStates() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-col items-start gap-4">
          {states.map((state) => (
            <HealthButton key={state} variant={variant} state={state} />
          ))}
        </div>
      ))}
    </div>
  )
}
