import { Check } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyScreen, FamilyTopBar } from "../b01/parts"
import { CentredConfirmation } from "./parts"

export const title = "N2 It is on (Meera’s phone)"

// Figma 977:3748: on Meera's phone, the no-reply alert is on. "Rohan will be
// told" after 3 days with no reply; Done or Switch off.
export default function ItIsOn() {
  return (
    <FamilyScreen>
      <FamilyTopBar owner="meera" strip="Rohan sees 2 things" />
      <CentredConfirmation
        icon={<Check strokeWidth={2.5} />}
        title="Rohan will be told"
        text="After 3 days with no reply. Switch it off here or in You, any time."
      >
        <PredictButton block>Done</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Switch off
        </PredictButton>
      </CentredConfirmation>
    </FamilyScreen>
  )
}
