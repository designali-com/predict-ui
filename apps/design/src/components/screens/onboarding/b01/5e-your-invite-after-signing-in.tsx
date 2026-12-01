import { PredictButton } from "@workspace/ui/predict/app"

import { DayCardText, DayCardTitle, FirstDayToday } from "./parts"

export const title = "5e Your invite, after signing in"

// Figma 1015:7387: Meera's first Today after signing in from Rohan's invite: a glass card to choose what to share, with a warning that Predict never asks for a code or money.
export default function YourInviteAfterSigningIn() {
  return (
    <FirstDayToday name="Meera" pillsTop={382} cardTop={508}>
      <DayCardTitle>Rohan invited you</DayCardTitle>
      <DayCardText>
        Your son, +91 98765 43210. You pick what Rohan can see. Nothing is on yet. Predict never calls or
        messages you to ask for a code or money.
      </DayCardText>
      <PredictButton variant="accent" size="md" className="w-[247px]">
        Choose what to share
      </PredictButton>
      <PredictButton variant="on-dark" size="md" className="w-[247px]">
        Not now
      </PredictButton>
    </FirstDayToday>
  )
}
