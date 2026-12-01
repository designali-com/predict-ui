import { Shield } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { StepPage } from "./parts"

export const title = "K8 DigiLocker failed"

// Figma 1255:57897: DigiLocker could not show the guardian is an adult. The
// request stops; Try again or Not now.
export default function DigiLockerFailed() {
  return (
    <StepPage
      strip="2 steps left"
      icon={<Shield fill="currentColor" strokeWidth={1.5} />}
      title="We could not check who you are"
      text="DigiLocker could not show that you are an adult, so the request stops. Nothing is shared until both steps are done. You can try again."
    >
      <PredictButton block>Try again</PredictButton>
      <PredictButton variant="accent" block className="text-[15px] leading-5">
        Not now
      </PredictButton>
    </StepPage>
  )
}
