import { FileText } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { StepPage } from "./parts"

export const title = "K3 Step 2: ID photo"

// Figma 979:1410: the second step, a photo of the guardian's ID. How long it
// is kept, then Take a photo or Choose a file.
export default function IdPhoto() {
  return (
    <StepPage
      strip="1 step left"
      icon={<FileText strokeWidth={2} />}
      title="Add a photo of your ID"
      text="A person at Predict checks it. We keep it until Aarav turns 18. A refused or withdrawn photo is kept for 30 days, then deleted."
    >
      <PredictButton block>Take a photo</PredictButton>
      <PredictButton variant="accent" block className="text-[15px] leading-5">
        Choose a file
      </PredictButton>
    </StepPage>
  )
}
