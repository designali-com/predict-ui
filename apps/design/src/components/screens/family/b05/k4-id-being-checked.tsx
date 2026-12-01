import { FileText } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { StepNote, StepPage } from "./parts"

export const title = "K4 ID being checked"

// Figma 979:1468: the ID is with a person at Predict. Nothing is shared until
// both steps are done; Done, or Withdraw my ID with what happens to it.
export default function IdBeingChecked() {
  return (
    <StepPage
      strip="Nothing left for you"
      icon={<FileText strokeWidth={2} />}
      title="We are checking your ID"
      text="A person at Predict checks it within 1 working day. We tell you when it is done. Nothing is shared until both steps are done."
    >
      <PredictButton block>Done</PredictButton>
      <PredictButton variant="accent" block className="text-[15px] leading-5">
        Withdraw my ID
      </PredictButton>
      <StepNote>If you withdraw it, we keep it for 30 days, then delete it.</StepNote>
    </StepPage>
  )
}
