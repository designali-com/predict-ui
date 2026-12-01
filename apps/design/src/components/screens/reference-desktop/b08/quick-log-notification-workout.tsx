import { Activity } from "lucide-react"

import { Actions, NoticePage } from "./parts"

export const title = "Quick log / Notification: workout"

// Figma 903:15240: a detected workout on desktop, "Looks like a workout", log a 30 min walk, with Open and Dismiss.
export default function QuickLogNotificationWorkout() {
  return (
    <NoticePage
      icon={<Activity />}
      title="Looks like a workout"
      text="Log your 30 min walk?"
      actions={<Actions primary="Open" secondary="Dismiss" />}
    />
  )
}
