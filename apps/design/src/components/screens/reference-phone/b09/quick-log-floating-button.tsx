import { Plus } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Quick log / Floating button"

// Figma 903:5647: the floating button tip: a plus in a lavender disc, "Tap the
// plus", one tap opens Quick log, Got it.
export default function QuickLogFloatingButton() {
  return (
    <PromptPage
      icon={<Plus strokeWidth={1.5} />}
      title="Tap the plus"
      text="One tap opens Quick log."
      primary="Got it"
    />
  )
}
