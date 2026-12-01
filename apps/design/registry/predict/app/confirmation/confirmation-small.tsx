"use client"

import { CheckIcon } from "lucide-react"
import { ConfirmationHero, ConfirmationText } from "@workspace/ui/predict/app/confirmation"

export function ConfirmationSmall() {
  return (
    <div className="flex w-[402px] max-w-full flex-col items-center py-6 font-app">
      <ConfirmationHero icon={<CheckIcon />} size="md" title="Shared with Dr. Mehta">
        <ConfirmationText size="sm">She can now see your latest report.</ConfirmationText>
        <ConfirmationText size="xs">You can stop sharing at any time.</ConfirmationText>
      </ConfirmationHero>
    </div>
  )
}
