"use client"

import { ConfirmationHero, ConfirmationText } from "@workspace/ui/predict/app/confirmation"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

export function ConfirmationDemo() {
  return (
    <div className="flex w-[402px] max-w-full flex-col items-center gap-8 py-6 font-app">
      <ConfirmationHero icon="M" eyebrow="You are booked" title="Thursday at 10:30 with Dr. Mehta">
        <ConfirmationText>We will remind you the day before. You can change the time from Care.</ConfirmationText>
      </ConfirmationHero>
      <ButtonStack>
        <PredictButton>Done</PredictButton>
        <PredictButton variant="soft">Add to calendar</PredictButton>
      </ButtonStack>
    </div>
  )
}
