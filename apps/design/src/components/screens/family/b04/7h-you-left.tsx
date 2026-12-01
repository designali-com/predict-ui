import { Check } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyScreen, FamilyTopBar } from "../b01/parts"
import { CentredConfirmation } from "./parts"

export const title = "7h You left"

// Figma 977:3287: the check on lavender, "You left the family", nobody can see
// the record and nobody was told, then Back to Today.
export default function YouLeft() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <CentredConfirmation
        icon={<Check strokeWidth={2.5} />}
        title="You left the family"
        text="Nobody can see your record here now. Nobody was told."
      >
        <PredictButton block>Back to Today</PredictButton>
      </CentredConfirmation>
    </FamilyScreen>
  )
}
