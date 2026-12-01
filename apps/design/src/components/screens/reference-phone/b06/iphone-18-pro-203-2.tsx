import { CalendarDays } from "lucide-react"
import { ConfirmationHero, ConfirmationText } from "@workspace/ui/predict/app/confirmation"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TwinScene } from "./parts"

export const title = "iPhone 18 Pro - 203"

// Figma 927:1502: on Twin, the visit is booked: a calendar in a lavender disc,
// "You are booked" for Thu, 28 Nov at 10:30 am, Add to calendar and Done.

export default function IPhone18Pro203() {
  return (
    <TwinScene>
      <div className="absolute inset-x-2.5 top-[223px] flex flex-col items-center">
        <ConfirmationHero icon={<CalendarDays strokeWidth={1.5} />} title="You are booked">
          <ConfirmationText size="sm">Thu, 28 Nov at 10:30 am.</ConfirmationText>
        </ConfirmationHero>
        <div className="mt-[22px] flex w-[290px] flex-col gap-4">
          <PredictButton block>Add to calendar</PredictButton>
          <PredictButton block variant="accent" className="text-sm leading-5">
            Done
          </PredictButton>
        </div>
      </div>
    </TwinScene>
  )
}
