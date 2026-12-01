import { Activity } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Quick log / Notification: workout"

// Figma 903:5569: a detected workout. A pulse line in a lavender disc, "Looks like a workout", "Log your 30 min walk?", Open and Dismiss.
export default function QuickLogNotificationWorkout() {
  return (
    <PromptPage
      top={200}
      icon={<Activity strokeWidth={1.5} />}
      title="Looks like a workout"
      text="Log your 30 min walk?"
      primary="Open"
      secondary="Dismiss"
    />
  )
}
