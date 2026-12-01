import { User } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyConfirmation, FamilyScreen, FamilyTopBar } from "../b01/parts"

export const title = "Guardian request"

// Figma 992:1634: Aarav, under 18, asks Rohan to agree as his guardian.
// Review and I am not the guardian.
export default function GuardianRequest() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <FamilyConfirmation
        icon={<User strokeWidth={2} />}
        title="Aarav asks you to agree"
        text="Aarav is under 18, so an adult agrees with them. You need your own Predict account."
      >
        <PredictButton block>Review</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          I am not the guardian
        </PredictButton>
      </FamilyConfirmation>
    </FamilyScreen>
  )
}
