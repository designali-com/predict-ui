import { Lock } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Lock screen widget prompt"

// Figma 915:1440: a lock in a lavender disc, "Log from lock screen", Add widget.

export default function LockScreenWidgetPrompt() {
  return (
    <PromptPage
      top={60}
      icon={<Lock strokeWidth={1.5} />}
      title="Log from lock screen"
      text="Add a widget to log in one tap."
      primary="Add widget"
    />
  )
}
