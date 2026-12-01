import { Pill } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Quick log / Notification: dose"

// Figma 903:5556: the dose reminder opened. A pill in a lavender disc, "Time for your dose", Vitamin D at 8:00 pm, Open and Dismiss.
export default function QuickLogNotificationDose() {
  return (
    <PromptPage
      top={200}
      icon={<Pill strokeWidth={1.5} />}
      title="Time for your dose"
      text="Vitamin D, 8:00 pm."
      primary="Open"
      secondary="Dismiss"
    />
  )
}
