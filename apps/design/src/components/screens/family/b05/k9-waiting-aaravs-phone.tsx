import { UserRound } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { StepPage } from "./parts"

export const title = "K9 Waiting (Aarav’s phone)"

// Figma 1255:57970: on Aarav's phone, waiting for his guardian to finish both
// steps. Nothing is shared until then; Done.
export default function WaitingAaravsPhone() {
  return (
    <StepPage
      strip="2 steps left"
      icon={<UserRound strokeWidth={2} />}
      title="Waiting for a guardian"
      text="Your guardian has two steps to finish. Nothing is shared until both steps are done."
    >
      <PredictButton block>Done</PredictButton>
    </StepPage>
  )
}
