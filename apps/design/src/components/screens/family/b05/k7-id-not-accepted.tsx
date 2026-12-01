import { FileText } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { StepPage } from "./parts"

export const title = "K7 ID not accepted"

// Figma 1051:4297: the ID photo was refused (too blurred). The request stops;
// Add another photo or Not now.
export default function IdNotAccepted() {
  return (
    <StepPage
      strip="1 step left"
      icon={<FileText strokeWidth={2} />}
      title="We could not accept your ID"
      text="The photo was too blurred to read, so the request stops. Nothing is shared until both steps are done. We keep this photo for 30 days, then delete it. You can try again."
    >
      <PredictButton block>Add another photo</PredictButton>
      <PredictButton variant="accent" block className="text-[15px] leading-5">
        Not now
      </PredictButton>
    </StepPage>
  )
}
