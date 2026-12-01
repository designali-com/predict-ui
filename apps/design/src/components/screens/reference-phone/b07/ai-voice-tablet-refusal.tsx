import { Shield } from "lucide-react"

import { CentredState, PredictButton, WhitePage } from "./parts"

export const title = "AI, voice, tablet / Refusal"

// Figma 903:5047: PREDICT AI declines a dosing question. The lavender shield,
// "I cannot help with that", "Please ask your doctor about dosing." and
// Message my doctor.
export default function AiVoiceTabletRefusal() {
  return (
    <WhitePage back={false}>
      <CentredState
        icon={<Shield strokeWidth={1.5} />}
        title="I cannot help with that"
        text="Please ask your doctor about dosing."
      />
      <PredictButton block>Message my doctor</PredictButton>
    </WhitePage>
  )
}
