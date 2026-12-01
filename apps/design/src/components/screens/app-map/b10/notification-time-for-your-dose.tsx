import { Pill } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Notification: time for your dose"

// Figma 915:1631: the dose reminder opened: "Time for your dose", Vitamin D
// at 8:00 pm, Open and Dismiss.

export default function NotificationTimeForYourDose() {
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
