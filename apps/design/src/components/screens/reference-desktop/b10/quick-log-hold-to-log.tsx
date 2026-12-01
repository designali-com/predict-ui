import { Mic } from "lucide-react"

import { Actions, NoticePage } from "./parts"

export const title = "Quick log / Hold to log"

// Figma 903:15496: voice logging on desktop, "Hold to talk", press and hold then speak, with Got it.
export default function QuickLogHoldToLog() {
  return (
    <NoticePage
      icon={<Mic />}
      title="Hold to talk"
      text="Press and hold, then speak."
      spacer={60}
      actions={<Actions primary="Got it" />}
    />
  )
}
