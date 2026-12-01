"use client"

import { AppleIcon } from "@workspace/ui/predict/app/icons"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

export function PredictButtonStack() {
  return (
    <ButtonStack className="font-app">
      <PredictButton block>Send me a code</PredictButton>
      <PredictButton block variant="soft">
        <AppleIcon />
        Continue with Apple
      </PredictButton>
    </ButtonStack>
  )
}
