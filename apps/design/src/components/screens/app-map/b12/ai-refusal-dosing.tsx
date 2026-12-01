import { ShieldIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { StatePage } from "../b02/parts"

export const title = "AI refusal (dosing)"

// Figma 915:3183: Predict AI declines a dosing question. The lavender shield,
// "I cannot help with that", a pointer to the doctor and "Message my doctor".
export default function AiRefusalDosing() {
  return (
    <StatePage icon={<ShieldIcon />} title="I cannot help with that" text="Please ask your doctor about dosing.">
      <PredictButton block>Message my doctor</PredictButton>
    </StatePage>
  )
}
