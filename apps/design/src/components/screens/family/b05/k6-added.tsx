import { UserRound } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { StepPage } from "./parts"

export const title = "K6 Added"

// Figma 977:4169: Aarav is added. He signs in with his own number; Done, or
// Withdraw consent.
export default function Added() {
  return (
    <StepPage
      icon={<UserRound strokeWidth={2} />}
      title="Aarav is added"
      text="Aarav signs in with their own number. You can withdraw consent any time, in one tap."
    >
      <PredictButton block>Done</PredictButton>
      <PredictButton variant="accent" block className="text-[15px] leading-5">
        Withdraw consent
      </PredictButton>
    </StepPage>
  )
}
