import { Mic } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Quick log / Hold to log"

// Figma 903:5659: the voice tip: a microphone in a lavender disc, "Hold to
// talk", press and hold then speak, Got it.
export default function QuickLogHoldToLog() {
  return (
    <PromptPage
      icon={<Mic strokeWidth={1.5} />}
      title="Hold to talk"
      text="Press and hold, then speak."
      primary="Got it"
    />
  )
}
