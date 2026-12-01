import { Pill } from "lucide-react"

import { Actions, NoticePage } from "./parts"

export const title = "Quick log / Notification: dose"

// Figma 903:15194: a dose reminder on desktop, "Time for your dose", Vitamin D at 8:00 pm, with Open and Dismiss.
export default function QuickLogNotificationDose() {
  return (
    <NoticePage
      icon={<Pill />}
      title="Time for your dose"
      text="Vitamin D, 8:00 pm."
      actions={<Actions primary="Open" secondary="Dismiss" />}
    />
  )
}
