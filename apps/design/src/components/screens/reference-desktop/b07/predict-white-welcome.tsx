import { Heart } from "lucide-react"

import { MessagePage, PrimaryAction } from "./parts"

export const title = "Predict White / Welcome"

// Figma 903:15939: desktop Predict White welcome, a heart in a lavender circle, "Welcome to Predict" and Continue.
export default function PredictWhiteWelcome() {
  return (
    <MessagePage icon={Heart} title="Welcome to Predict" lead="Your health, in plain white.">
      <PrimaryAction>Continue</PrimaryAction>
    </MessagePage>
  )
}
